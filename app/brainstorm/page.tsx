"use client"

import { useState } from "react"
import Link from "next/link"
import { ArrowLeft, ArrowUp, BookOpen, ChevronRight, Stethoscope, ClipboardList, Brain } from "lucide-react"

interface CaseSummary {
  title: string
  presentation: string
  differentials: { name: string; clue: string }[]
  investigations: string[]
  redFlags: string[]
  reference: string
}

const PRESET_CASES: CaseSummary[] = [
  {
    title: "Acute Chest Pain & Dyspnoea",
    presentation: "54-year-old male with sudden tearing chest pain radiating to the back, unequal radial pulses, and blood pressure 190/110 mmHg.",
    differentials: [
      { name: "Acute Aortic Dissection", clue: "Tearing pain radiating to interscapular area with pulse deficit" },
      { name: "Acute Myocardial Infarction", clue: "Crushing substernal pain with ECG ST-segment changes" },
      { name: "Pulmonary Embolism", clue: "Pleuritic chest pain, tachycardia, and acute hypoxia" },
      { name: "Tension Pneumothorax", clue: "Absent unilateral breath sounds and tracheal deviation" },
    ],
    investigations: [
      "12-lead ECG immediately to exclude STEMI",
      "Portable chest radiograph (widened mediastinum)",
      "CT angiogram of the thorax and abdomen if haemodynamically stable",
      "Crossmatch, FBC, U&E, troponin, and D-dimer",
    ],
    redFlags: [
      "Systolic blood pressure difference > 20 mmHg between arms",
      "New early diastolic murmur of aortic regurgitation",
      "Hypotension or signs of cardiac tamponade",
    ],
    reference: "Bailey & Love's Short Practice of Surgery / Macleod's Clinical Examination",
  },
  {
    title: "Post-Partum Haemorrhage",
    presentation: "28-year-old multiparous woman with heavy vaginal bleeding 20 minutes after vaginal delivery, boggy uterus above the umbilicus.",
    differentials: [
      { name: "Uterine Atony", clue: "Most common cause; soft, boggy, poorly contracted uterus" },
      { name: "Genital Tract Trauma", clue: "Firm uterus with persistent bright red bleeding" },
      { name: "Retained Placental Tissue", clue: "Incomplete placenta on inspection with continued oozing" },
      { name: "Coagulopathy", clue: "Failure of blood to clot alongside abruption or sepsis" },
    ],
    investigations: [
      "Group and crossmatch 4 units packed red blood cells",
      "Full blood count, coagulation screen (PT, APTT, fibrinogen)",
      "Inspect placenta and membranes for completeness",
      "Speculum examination for cervical or vaginal tears",
    ],
    redFlags: [
      "Estimated blood loss > 1000 mL or ongoing active bleeding",
      "Tachycardia > 110 bpm with narrowing pulse pressure",
      "Altered mental status or oliguria",
    ],
    reference: "WHO Postpartum Haemorrhage Guidelines / Williams Obstetrics",
  },
  {
    title: "Paediatric Febrile Seizure & Rash",
    presentation: "3-year-old child with high fever, lethargy, photophobia, and a non-blanching purpuric rash over the lower limbs.",
    differentials: [
      { name: "Meningococcal Septicaemia", clue: "Fever with rapid non-blanching petechial/purpuric rash" },
      { name: "Bacterial Meningitis", clue: "Neck stiffness, photophobia, and altered consciousness" },
      { name: "Viral Meningitis / Encephalitis", clue: "Fever with headache and less toxic appearance" },
      { name: "Henoch-Schonlein Purpura", clue: "Palpable purpura with arthralgia and abdominal pain, afebrile" },
    ],
    investigations: [
      "Blood cultures and meningococcal PCR before antibiotics if no delay",
      "Venous blood gas, lactate, glucose, FBC, and clotting profile",
      "Lumbar puncture ONLY once stable and contraindications excluded",
    ],
    redFlags: [
      "Non-blanching rash (glass test positive)",
      "Prolonged capillary refill time > 3 seconds",
      "Reduced GCS, bulging fontanelle, or focal neurology",
    ],
    reference: "Coovadia's Paediatrics and Child Health / NICE Fever Guidelines",
  },
]

export default function BrainstormPage() {
  const [input, setInput] = useState("")
  const [activeCase, setActiveCase] = useState<CaseSummary>(PRESET_CASES[0])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const q = input.trim().toLowerCase()
    if (!q) return
    if (q.includes("bleed") || q.includes("post") || q.includes("uter") || q.includes("preg")) {
      setActiveCase(PRESET_CASES[1])
    } else if (q.includes("child") || q.includes("rash") || q.includes("fever") || q.includes("mening")) {
      setActiveCase(PRESET_CASES[2])
    } else if (q.includes("chest") || q.includes("pain") || q.includes("aort") || q.includes("dyspn")) {
      setActiveCase(PRESET_CASES[0])
    } else {
      setActiveCase({
        title: input.trim(),
        presentation: input.trim(),
        differentials: [
          { name: "Primary Acute Cause", clue: "Evaluate onset, progression, and localising clinical signs" },
          { name: "Infective / Inflammatory Cause", clue: "Check fever, white cell count, and inflammatory markers" },
          { name: "Vascular / Ischaemic Cause", clue: "Assess risk factors, pulses, and perfusion status" },
          { name: "Metabolic / Drug-Induced Cause", clue: "Review medication history, electrolytes, and renal function" },
        ],
        investigations: [
          "Focused bedside observations (BP, HR, SpO2, temperature, GCS)",
          "Targeted bloods: FBC, U&E, LFTs, CRP, and blood gas",
          "First-line imaging guided by anatomical region",
        ],
        redFlags: [
          "Haemodynamic instability (hypotension or persistent tachycardia)",
          "Airway compromise or acute hypoxia",
          "New focal neurological deficit or falling consciousness",
        ],
        reference: "Macleod's Clinical Examination (14th Ed.) / Kumar & Clark's Clinical Medicine",
      })
    }
  }

  return (
    <div className="min-h-screen bg-black text-white">
      {/* Top Bar */}
      <header className="border-b border-white/[0.08] bg-black/90 backdrop-blur-md sticky top-0 z-30">
        <div className="max-w-[1120px] mx-auto h-[68px] px-5 sm:px-8 flex items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <Link
              href="/"
              className="min-w-[44px] min-h-[44px] rounded-[14px] bg-[#0C0C0D] border border-white/[0.08] hover:border-white/[0.2] flex items-center justify-center text-zinc-400 hover:text-white transition-colors"
              aria-label="Back to home"
            >
              <ArrowLeft size={16} />
            </Link>
            <Link href="/" className="flex items-center gap-2 text-lg tracking-tight">
              <span className="w-2.5 h-2.5 rounded-full bg-brand inline-block" />
              <span className="font-normal text-zinc-300">
                pod<strong className="font-semibold text-white">guide</strong>
              </span>
            </Link>
          </div>

          <div className="flex items-center gap-3">
            <Link
              href="/practise/questions"
              className="text-xs font-medium text-zinc-400 hover:text-white transition-colors hidden sm:inline-flex items-center min-h-[44px]"
            >
              Question Bank
            </Link>
            <Link
              href="/login?redirect=/learn"
              className="bg-brand hover:bg-red-700 text-white text-xs font-semibold px-4 min-h-[40px] rounded-full inline-flex items-center transition-colors"
            >
              Save to Notebook
            </Link>
          </div>
        </div>
      </header>

      <main className="max-w-[1120px] mx-auto px-5 sm:px-8 py-12 sm:py-16 space-y-16">
        {/* Hero Split */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-wider text-zinc-400">
              <span className="w-1.5 h-1.5 rounded-full bg-brand" />
              <span>brainstorm · clinical reasoning</span>
            </div>

            <h1 className="text-[32px] sm:text-[43px] leading-[1.16] tracking-[-0.04em] font-light text-zinc-300">
              Move faster without <strong className="font-semibold text-white">sacrificing rigour.</strong>
            </h1>

            <p className="text-sm text-zinc-400 leading-[1.8] max-w-lg">
              Enter a clinical presentation to structure differentials, red flags, and first-line investigations before your ward round or OSCE station.
            </p>

            {/* Bottom-ruled Prompt Input */}
            <form onSubmit={handleSubmit} className="space-y-4 pt-2">
              <div className="flex items-center gap-3 border-b-[1.5px] border-white/25 focus-within:border-brand pb-3 transition-colors">
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Describe a clinical presentation (e.g. acute chest pain)..."
                  className="flex-1 bg-transparent text-white text-sm sm:text-base placeholder:text-zinc-500 outline-none"
                />
                <button
                  type="submit"
                  disabled={!input.trim()}
                  aria-label="Structure case"
                  className="w-11 h-11 rounded-full bg-brand hover:bg-red-700 disabled:bg-white/[0.08] disabled:text-zinc-600 text-white flex items-center justify-center transition-colors flex-shrink-0"
                >
                  <ArrowUp size={18} strokeWidth={2} />
                </button>
              </div>

              <div className="flex flex-wrap gap-2">
                {PRESET_CASES.map((c) => (
                  <button
                    key={c.title}
                    type="button"
                    onClick={() => {
                      setInput(c.presentation)
                      setActiveCase(c)
                    }}
                    className={`text-xs px-3 py-1.5 rounded-full border transition-colors ${
                      activeCase.title === c.title
                        ? "bg-brand/10 border-brand/40 text-white"
                        : "bg-[#0C0C0D] border-white/[0.08] text-zinc-400 hover:text-white"
                    }`}
                  >
                    {c.title}
                  </button>
                ))}
              </div>
            </form>
          </div>

          {/* Right Live Case Summary Card */}
          <div className="lg:col-span-6">
            <div className="bg-[#0C0C0D] border border-white/[0.09] rounded-[20px] p-6 sm:p-7 space-y-6">
              <div className="flex items-start justify-between gap-4 border-b border-white/[0.08] pb-4">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-brand">case summary</p>
                  <h2 className="text-base font-semibold text-white mt-0.5">{activeCase.title}</h2>
                </div>
                <span className="text-xs text-zinc-500">The details. The bigger picture.</span>
              </div>

              <p className="text-xs text-zinc-300 leading-relaxed bg-black border border-white/[0.06] rounded-[14px] p-4">
                {activeCase.presentation}
              </p>

              <div className="space-y-2.5">
                <p className="text-xs font-semibold uppercase tracking-wider text-zinc-400">
                  Key Differentials
                </p>
                <div className="space-y-2">
                  {activeCase.differentials.map((d) => (
                    <div
                      key={d.name}
                      className="bg-[#141416] border border-white/[0.06] rounded-[12px] p-3"
                    >
                      <p className="text-xs font-semibold text-white">{d.name}</p>
                      <p className="text-xs text-zinc-400 mt-0.5">{d.clue}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <p className="text-xs font-semibold uppercase tracking-wider text-zinc-400">
                    Initial Workup
                  </p>
                  <ul className="space-y-1.5">
                    {activeCase.investigations.map((inv) => (
                      <li key={inv} className="text-xs text-zinc-300 leading-relaxed flex items-start gap-2">
                        <span className="w-1 h-1 rounded-full bg-white/50 mt-2 flex-shrink-0" />
                        <span>{inv}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="space-y-2">
                  <p className="text-xs font-semibold uppercase tracking-wider text-brand">
                    Red Flags
                  </p>
                  <ul className="space-y-1.5">
                    {activeCase.redFlags.map((rf) => (
                      <li key={rf} className="text-xs text-zinc-300 leading-relaxed flex items-start gap-2">
                        <span className="w-1 h-1 rounded-full bg-brand mt-2 flex-shrink-0" />
                        <span>{rf}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="pt-3 border-t border-white/[0.08] flex items-center justify-between gap-3 flex-wrap">
                <p className="text-xs text-zinc-500 flex items-center gap-1.5">
                  <BookOpen size={13} className="text-brand flex-shrink-0" />
                  <span>{activeCase.reference}</span>
                </p>
                <Link
                  href="/login?redirect=/learn"
                  className="text-xs font-semibold text-white hover:text-brand inline-flex items-center gap-1 transition-colors"
                >
                  <span>Open full AI Notebook</span>
                  <ChevronRight size={13} />
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* 3-Step Process Cards */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-4 border-t border-white/[0.08] pt-12">
          {[
            {
              num: "01",
              title: "Structure the history",
              desc: "Turn unstructured ward notes into a clear differential list before presenting to your consultant.",
              Icon: ClipboardList,
              href: "/practise/cases",
              cta: "Open Med OSCE",
            },
            {
              num: "02",
              title: "Test your recall",
              desc: "Jump directly from a clinical presentation into section-filtered exam questions.",
              Icon: Brain,
              href: "/practise/questions",
              cta: "Open Question Bank",
            },
            {
              num: "03",
              title: "Keep it for finals",
              desc: "Sign in later to save structured summaries and uploaded slides inside your private Notebooks.",
              Icon: Stethoscope,
              href: "/login?redirect=/learn",
              cta: "Sign in to save",
            },
          ].map((item) => (
            <Link
              key={item.num}
              href={item.href}
              className="bg-[#0C0C0D] border border-white/[0.08] hover:border-white/[0.2] rounded-[20px] p-6 flex flex-col justify-between gap-6 transition-colors group"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-zinc-500 tabular-nums">{item.num}</span>
                <item.Icon size={17} strokeWidth={1.75} className="text-zinc-400 group-hover:text-brand transition-colors" />
              </div>
              <div className="space-y-1.5">
                <h3 className="text-base font-semibold text-white">{item.title}</h3>
                <p className="text-xs text-zinc-400 leading-relaxed">{item.desc}</p>
              </div>
              <span className="text-xs font-medium text-brand inline-flex items-center gap-1">
                <span>{item.cta}</span>
                <ChevronRight size={13} />
              </span>
            </Link>
          ))}
        </section>
      </main>
    </div>
  )
}
