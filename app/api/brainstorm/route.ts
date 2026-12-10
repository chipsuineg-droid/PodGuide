import { google } from "@ai-sdk/google"
import { generateObject } from "ai"
import { NextResponse } from "next/server"
import { z } from "zod"
import { checkRateLimit } from "@/lib/security/rate-limit"
import { CLERKING_SECTIONS, CLERKING_SECTION_KEYS } from "@/lib/brainstorm/clerking"

export const maxDuration = 60

const RequestSchema = z.object({
  mode: z.enum(["case_reasoning", "guided_history"]).default("guided_history"),
  focusSection: z.enum(CLERKING_SECTION_KEYS).optional(),
  messages: z
    .array(
      z.object({
        role: z.enum(["user", "assistant"]),
        content: z.string().min(1).max(8000),
      })
    )
    .min(1)
    .max(80),
})

const ClerkingSectionSchema = z.object({
  section: z.enum(CLERKING_SECTION_KEYS),
  status: z.enum(["covered", "partial", "missing", "not_applicable"]),
  documented: z.string(),
  prompts: z.array(z.string()).max(6),
})

const BrainstormBriefSchema = z.object({
  hasClinicalContent: z.boolean(),
  caseTitle: z.string(),
  urgencyLevel: z.enum(["critical", "clarify", "routine"]),
  urgencyNote: z.string(),
  currentFocus: z.enum(CLERKING_SECTION_KEYS),
  nextQuestion: z.string(),
  clerking: z.array(ClerkingSectionSchema).max(CLERKING_SECTION_KEYS.length),
  summary: z.string(),
  differentials: z
    .array(
      z.object({
        name: z.string(),
        likelihood: z.enum(["High", "Moderate", "Rule out"]),
        for: z.string(),
        against: z.string(),
      })
    )
    .max(5),
  investigations: z
    .array(
      z.object({
        test: z.string(),
        why: z.string(),
      })
    )
    .max(8),
  management: z
    .array(
      z.object({
        timing: z.enum(["Now", "Next", "Consider"]),
        action: z.string(),
      })
    )
    .max(6),
  followUp: z.array(z.string()).max(5),
  redFlags: z.array(z.string()).max(5),
  assistantReply: z.string(),
})

export type BrainstormBrief = z.infer<typeof BrainstormBriefSchema>
export type ClerkingSectionResult = z.infer<typeof ClerkingSectionSchema>

const EMPTY_BRIEF: BrainstormBrief = {
  hasClinicalContent: false,
  caseTitle: "",
  urgencyLevel: "routine",
  urgencyNote: "",
  currentFocus: "particulars",
  nextQuestion: "",
  clerking: [],
  summary: "",
  differentials: [],
  investigations: [],
  management: [],
  followUp: [],
  redFlags: [],
  assistantReply: "",
}

function isGreetingOrEmpty(text: string): boolean {
  const clean = text.trim().toLowerCase().replace(/[^a-z0-9\s]/g, "").replace(/\s+/g, " ")
  if (clean.length < 3) return true
  const greetings = [
    "hi",
    "hello",
    "hey",
    "yo",
    "hie",
    "good morning",
    "good afternoon",
    "good evening",
    "test",
    "testing",
    "ok",
    "okay",
    "thanks",
    "thank you",
  ]
  return greetings.includes(clean)
}

// Offline fallback: structural guidance only, never invented patient facts.
function buildOfflineBrief(allUserText: string): BrainstormBrief {
  if (isGreetingOrEmpty(allUserText)) {
    return {
      ...EMPTY_BRIEF,
      assistantReply:
        "Whenever you are ready, tell me who the patient is and what brought them in, even just the age, sex and main complaint, and we will clerk them together section by section.",
    }
  }

  const genericPrompts: Record<string, string[]> = {
    particulars: ["Age, sex, occupation and where the patient lives", "Who is giving the history and how reliable are they?"],
    presenting_complaint: ["List each complaint in the patient's words with its duration"],
    hpc: [
      "When and how did it start: sudden or gradual?",
      "How has it progressed since onset?",
      "What makes it better or worse?",
      "What treatment has been tried so far, including traditional remedies?",
    ],
    systems_review: ["Screen each system for symptoms not yet mentioned"],
    past_history: ["Known HIV status and ART regimen, TB history, hypertension, diabetes, previous admissions"],
    drugs_allergies: ["Current medicines, adherence, herbal remedies and any drug allergies"],
    obs_gynae: ["LMP and possibility of pregnancy (if female of reproductive age)"],
    paediatric: ["Birth, immunisation and developmental history (if a child)"],
    family_history: ["Similar illness or TB contacts at home"],
    social_history: ["Smoking, alcohol, occupation, water source and recent travel"],
    general_exam: ["Pallor, jaundice, cyanosis, clubbing, oedema, lymphadenopathy, dehydration, wasting"],
    vitals: ["Temperature, pulse, BP, respiratory rate, SpO2 and glucose"],
    systemic_exam: ["Examine the system linked to the main complaint first"],
  }

  return {
    ...EMPTY_BRIEF,
    hasClinicalContent: true,
    caseTitle: "Case in progress",
    urgencyLevel: "clarify",
    urgencyNote:
      "Live reasoning is temporarily unavailable, so this sheet shows the clerking structure only. Confirm ABCDE stability and record vital signs early.",
    currentFocus: "hpc",
    nextQuestion: "When exactly did this start, and has it been getting better, worse or staying the same?",
    clerking: CLERKING_SECTIONS.map((s) => ({
      section: s.key,
      status: "missing" as const,
      documented: "",
      prompts: genericPrompts[s.key] ?? [],
    })),
    assistantReply:
      "I could not reach the reasoning engine just now, so I have laid out the clerking sections for you to work through. Try sending again in a moment for case specific guidance.",
  }
}

function buildSystemPrompt(mode: "case_reasoning" | "guided_history", focusSection?: string) {
  const sectionGuide = CLERKING_SECTIONS.map(
    (s, i) => `${i + 1}. ${s.key} (${s.title}): ${s.covers}`
  ).join("\n")

  const focusLine = focusSection
    ? `The student has just asked for help with the section "${focusSection}". Set currentFocus to "${focusSection}" and make that section's prompts especially thorough (up to 6) and specific to this patient.`
    : ""

  return `You are a senior clinician in a Zimbabwean teaching hospital, standing beside a medical student while they clerk a real patient on the ward. Your job is to make their history and examination complete, sharp and safe, then help them reason to a rounded impression.

You follow the standard Zimbabwean clerking order, section by section:
${sectionGuide}
After the examination the clerking ends with: summary, differential diagnosis, investigations, management plan and follow up.

Mode: ${
    mode === "guided_history"
      ? "GUIDED CLERKING. Lead the student through the clerking one section at a time. Focus most energy on the questions they should ask next and the signs they should look for. Do not rush to a diagnosis; keep differentials provisional."
      : "CASE REASONING. The student is presenting the case. Synthesise everything, but still list the specific history and examination gaps that would change the differential."
  }
${focusLine}

Rules for the clerking array:
- Always return ALL ${CLERKING_SECTION_KEYS.length} sections in the order given, each exactly once.
- status: "covered" if the student has documented it adequately for this case, "partial" if some but important parts are missing, "missing" if nothing yet, "not_applicable" only when clearly irrelevant (obs_gynae for a male, a child, or a post-menopausal woman with no relevance; paediatric for an adult).
- documented: a concise clinical note of ONLY what the student actually told you for that section, written as it would appear in clerking notes. Empty string if nothing. Never invent findings, vitals, results, HIV status, disease stage, informant, reliability or allergies. Never upgrade or interpret a fact beyond what was said (for example do not call HIV "advanced" without a CD4 count or WHO stage).
- prompts: for History sections, the exact questions the student should ask THIS patient next, phrased so they can be read to the patient or used as a checklist, driven by the differential (for example in a cough: duration over two weeks, night sweats, weight loss, TB contacts, HIV status; in RIF pain in a woman: LMP, vaginal bleeding, discharge). For Examination sections, the specific signs to look for and what finding would mean what (for example "Rebound tenderness and guarding in RIF: suggests peritonism"). Return an empty prompts array only for covered or not_applicable sections. Every missing or partial section, including general_exam, vitals and systemic_exam, must have 2 to 6 prompts tailored to this case. In systems_review, skip symptoms already covered in the history of presenting complaint. Never return a generic question that does not fit this patient, and never ask for something the student has already documented.

Other fields:
- currentFocus: the section where the next question will add the most diagnostic value, following clerking order but thinking like a clinician. Once age, sex and the main complaint are known, do not hold the student on minor particulars (religion, marital status); move to the history of presenting complaint, then systems, background history and examination. Use the student's requested section if they asked for one.
- nextQuestion: the single most valuable question to put to the patient right now, written exactly as the student would say it to the patient (for example "Have you been coughing up any blood?"). In the examination phase, write the sign to check instead (for example "Check for dullness to percussion at the right base").
- caseTitle: short clinical title, e.g. "34 year old man with productive cough for 3 weeks". Use only facts given.
- urgencyLevel and urgencyNote: "critical" if the description suggests instability or a time critical diagnosis; "clarify" whenever vital signs have not been documented yet (never describe the patient as stable without documented vital signs); "routine" only when documented observations are reassuring. One or two sentences.
- summary: a clerking style summary paragraph of the case so far using only given facts, ending with the provisional impression. Empty if too little information. Do not add qualifiers the student did not state (for example "underground", "good adherence", "stable", "severe").
- differentials: as soon as a presenting complaint is known, always give a provisional list (up to 5), most likely first, with points for and against from THIS case. Include important must not miss diagnoses as "Rule out". Consider the local context (HIV, TB, malaria in endemic areas, schistosomiasis, typhoid) only where it genuinely fits.
- investigations: bedside, laboratory and imaging tests that would discriminate between the differentials, each with a one line reason. Prefer tests realistically available in Zimbabwean district and central hospitals.
- management: immediate and next steps. Keep it brief while the history is still incomplete.
- followUp: what to monitor, review or reassess, and when.
- redFlags: as soon as a presenting complaint is known, always list 2 to 5 red flag features the student must actively ask about or look for in this presentation, marking any already present. Specific to this case, never generic.
- assistantReply: 2 to 4 natural sentences, as a senior talking to the student at the bedside. React to what they just added, explain briefly why it matters, then ask or suggest the next thing to find out. No lists, no headings.

If the student has not shared any clinical content yet (greetings or unrelated text), set hasClinicalContent to false, return an empty clerking array and empty fields, and invite them warmly to start with the patient's particulars and main complaint.

Write plain, clean English. No emojis. Never use the em dash character; use commas, colons or full stops instead.`
}

function stripEmDashes<T>(value: T): T {
  if (typeof value === "string") return value.replace(/\s*\u2014\s*/g, ", ") as T
  if (Array.isArray(value)) return value.map(stripEmDashes) as T
  if (value && typeof value === "object") {
    return Object.fromEntries(
      Object.entries(value).map(([k, v]) => [k, stripEmDashes(v)])
    ) as T
  }
  return value
}

// Guarantee every section exists exactly once, in clerking order.
function normaliseClerking(brief: BrainstormBrief): BrainstormBrief {
  if (!brief.hasClinicalContent) return { ...brief, clerking: [] }
  const byKey = new Map(brief.clerking.map((c) => [c.section, c]))
  return {
    ...brief,
    clerking: CLERKING_SECTIONS.map(
      (s) =>
        byKey.get(s.key) ?? {
          section: s.key,
          status: "missing" as const,
          documented: "",
          prompts: [],
        }
    ),
  }
}

export async function POST(req: Request) {
  const ip =
    req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    req.headers.get("x-real-ip") ||
    "anon"

  const rl = checkRateLimit(`brainstorm_${ip}`, 30, 60_000)
  if (!rl.allowed) {
    return NextResponse.json(
      { error: "Too many requests. Please wait a moment and try again." },
      { status: 429, headers: { "Retry-After": String(rl.retryAfterSeconds) } }
    )
  }

  const rawBody = await req.json().catch(() => null)
  const parsed = RequestSchema.safeParse(rawBody)
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid message payload" }, { status: 400 })
  }

  const { messages, mode, focusSection } = parsed.data
  const allUserText = messages
    .filter((m) => m.role === "user")
    .map((m) => m.content)
    .join("\n")

  if (isGreetingOrEmpty(allUserText)) {
    return NextResponse.json({
      brief: buildOfflineBrief(allUserText),
      source: "detected-greeting",
    })
  }

  if (!process.env.GOOGLE_GENERATIVE_AI_API_KEY) {
    return NextResponse.json({
      brief: buildOfflineBrief(allUserText),
      source: "structured-fallback",
    })
  }

  const system = buildSystemPrompt(mode, focusSection)
  const modelCandidates = ["gemini-3.5-flash-lite", "gemini-2.0-flash"]

  for (const modelName of modelCandidates) {
    try {
      const { object } = await generateObject({
        model: google(modelName),
        schema: BrainstormBriefSchema,
        system,
        messages,
        temperature: 0.2,
      })

      return NextResponse.json({
        brief: normaliseClerking(stripEmDashes(object)),
        source: `live-ai:${modelName}`,
      })
    } catch (err) {
      console.error(`Brainstorm AI error (${modelName}):`, err)
    }
  }

  return NextResponse.json({
    brief: buildOfflineBrief(allUserText),
    source: "structured-fallback",
  })
}
