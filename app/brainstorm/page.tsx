"use client"

import { useEffect, useMemo, useRef, useState } from "react"
import {
  AlertCircle,
  ArrowRight,
  ArrowUpRight,
  Bookmark,
  Check,
  ChevronDown,
  ClipboardList,
  Copy,
  FileText,
  Loader2,
  MessageSquareText,
  Plus,
  Stethoscope,
} from "lucide-react"
import { TopBar } from "@/components/shared/navigation/TopBar"
import type { BrainstormBrief, ClerkingSectionResult } from "@/app/api/brainstorm/route"
import {
  CLERKING_SECTIONS,
  CLERKING_TITLE,
  type ClerkingGroup,
  type ClerkingSectionKey,
} from "@/lib/brainstorm/clerking"

interface ChatMessage {
  role: "user" | "assistant"
  content: string
}

type Mode = "case_reasoning" | "guided_history"
type BriefTab = "clerking" | "impression"

const STATUS_LABEL: Record<ClerkingSectionResult["status"], string> = {
  covered: "Covered",
  partial: "Partial",
  missing: "Not yet asked",
  not_applicable: "Not applicable",
}

function StatusMark({ status }: { status: ClerkingSectionResult["status"] }) {
  if (status === "covered") {
    return (
      <span className="w-5 h-5 rounded-full bg-white text-black flex items-center justify-center shrink-0">
        <Check className="w-3 h-3" strokeWidth={3} />
      </span>
    )
  }
  if (status === "partial") {
    return (
      <span className="w-5 h-5 rounded-full border-2 border-red-500 flex items-center justify-center shrink-0">
        <span className="w-2 h-2 rounded-full bg-red-500" />
      </span>
    )
  }
  if (status === "not_applicable") {
    return <span className="w-5 h-5 rounded-full border border-dashed border-white/20 shrink-0" />
  }
  return <span className="w-5 h-5 rounded-full border-2 border-white/25 shrink-0" />
}

export default function BrainstormPage() {
  const [view, setView] = useState<"intro" | "workspace">("intro")
  const [mode, setMode] = useState<Mode>("guided_history")
  const [messages, setMessages] = useState<ChatMessage[]>([])
  const [input, setInput] = useState("")
  const [loading, setLoading] = useState(false)
  const [brief, setBrief] = useState<BrainstormBrief | null>(null)
  const [tab, setTab] = useState<BriefTab>("clerking")
  const [expanded, setExpanded] = useState<ClerkingSectionKey | null>(null)
  const [savedToast, setSavedToast] = useState(false)
  const [copiedBrief, setCopiedBrief] = useState(false)
  const [errorMsg, setErrorMsg] = useState("")
  const inputRef = useRef<HTMLTextAreaElement>(null)
  const feedRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (view === "workspace") {
      setTimeout(() => inputRef.current?.focus(), 80)
    }
  }, [view])

  useEffect(() => {
    const el = feedRef.current
    if (el) el.scrollTo({ top: el.scrollHeight, behavior: "smooth" })
  }, [messages, loading])

  // Auto-resize composer textarea as the user types
  useEffect(() => {
    const el = inputRef.current
    if (!el) return
    el.style.height = "auto"
    el.style.height = `${Math.min(el.scrollHeight, 180)}px`
  }, [input])

  const progress = useMemo(() => {
    const result: Record<ClerkingGroup, { done: number; total: number }> = {
      History: { done: 0, total: 0 },
      Examination: { done: 0, total: 0 },
    }
    if (!brief) return result
    for (const meta of CLERKING_SECTIONS) {
      const s = brief.clerking.find((c) => c.section === meta.key)
      if (!s || s.status === "not_applicable") continue
      result[meta.group].total += 1
      if (s.status === "covered") result[meta.group].done += 1
    }
    return result
  }, [brief])

  const submitToBrainstorm = async (textOverride?: string, focusSection?: ClerkingSectionKey) => {
    const content = (textOverride ?? input).trim()
    if (!content || loading) return

    setErrorMsg("")
    const nextMessages: ChatMessage[] = [...messages, { role: "user", content }]
    setMessages(nextMessages)
    if (textOverride === undefined) setInput("")
    setLoading(true)

    try {
      const res = await fetch("/api/brainstorm", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          mode,
          focusSection,
          messages: nextMessages.slice(-80),
        }),
      })

      const data = await res.json().catch(() => null)
      if (!res.ok || !data?.brief) {
        setErrorMsg(data?.error || "Unable to analyse right now. Please try again.")
        setMessages(messages)
        if (textOverride === undefined) setInput(content)
        return
      }

      const nextBrief = data.brief as BrainstormBrief
      if (nextBrief.hasClinicalContent) {
        setBrief(nextBrief)
        setExpanded(nextBrief.currentFocus)
      }
      setMessages((prev) => [...prev, { role: "assistant", content: nextBrief.assistantReply }])
    } catch {
      setErrorMsg("Connection issue while updating the case. Please try again.")
      setMessages(messages)
      if (textOverride === undefined) setInput(content)
    } finally {
      setLoading(false)
      setTimeout(() => inputRef.current?.focus(), 60)
    }
  }

  // Put a question into the composer so the student can record the patient's answer
  const recordAnswerFor = (question: string) => {
    setInput((prev) => `${prev.trim() ? `${prev.trim()}\n` : ""}${question}\nAnswer: `)
    setTimeout(() => {
      const el = inputRef.current
      if (!el) return
      el.focus()
      el.setSelectionRange(el.value.length, el.value.length)
    }, 30)
  }

  const guideSection = (key: ClerkingSectionKey) => {
    submitToBrainstorm(`Guide me through the ${CLERKING_TITLE[key].toLowerCase()} for this patient.`, key)
  }

  const handleNewCase = () => {
    setMessages([])
    setBrief(null)
    setInput("")
    setErrorMsg("")
    setExpanded(null)
    setTab("clerking")
    setSavedToast(false)
    setCopiedBrief(false)
    setTimeout(() => inputRef.current?.focus(), 50)
  }

  const handleSaveCase = () => {
    if (!brief) return
    try {
      const existing = JSON.parse(localStorage.getItem("podguide_saved_cases") || "[]") as unknown[]
      existing.unshift({ savedAt: new Date().toISOString(), messages, brief })
      localStorage.setItem("podguide_saved_cases", JSON.stringify(existing.slice(0, 20)))
      setSavedToast(true)
      setTimeout(() => setSavedToast(false), 2500)
    } catch {
      // Ignore storage errors
    }
  }

  const handleCopyNotes = async () => {
    if (!brief) return
    const lines: string[] = [brief.caseTitle, ""]
    let lastGroup: ClerkingGroup | null = null
    for (const meta of CLERKING_SECTIONS) {
      const s = brief.clerking.find((c) => c.section === meta.key)
      if (!s || s.status === "not_applicable") continue
      if (meta.group !== lastGroup) {
        lines.push(meta.group.toUpperCase(), "")
        lastGroup = meta.group
      }
      lines.push(`${meta.title}:`, s.documented || "Not yet documented.", "")
    }
    if (brief.summary) lines.push("SUMMARY", brief.summary, "")
    if (brief.differentials.length) {
      lines.push("DIFFERENTIAL DIAGNOSIS")
      brief.differentials.forEach((d, i) => lines.push(`${i + 1}. ${d.name} (${d.likelihood})`))
      lines.push("")
    }
    if (brief.investigations.length) {
      lines.push("INVESTIGATIONS")
      brief.investigations.forEach((t) => lines.push(`- ${t.test}: ${t.why}`))
      lines.push("")
    }
    if (brief.management.length) {
      lines.push("MANAGEMENT PLAN")
      brief.management.forEach((m) => lines.push(`- [${m.timing}] ${m.action}`))
      lines.push("")
    }
    if (brief.followUp.length) {
      lines.push("FOLLOW UP")
      brief.followUp.forEach((f) => lines.push(`- ${f}`))
    }
    try {
      await navigator.clipboard.writeText(lines.join("\n").trim())
      setCopiedBrief(true)
      setTimeout(() => setCopiedBrief(false), 2000)
    } catch {
      // Ignore clipboard errors
    }
  }

  const renderSection = (meta: (typeof CLERKING_SECTIONS)[number], index: number) => {
    const s = brief?.clerking.find((c) => c.section === meta.key)
    const status = s?.status ?? "missing"
    const isOpen = expanded === meta.key
    const isFocus = brief?.currentFocus === meta.key
    const muted = status === "not_applicable"

    return (
      <li
        key={meta.key}
        className={`rounded-xl border transition-colors ${
          isFocus ? "border-red-600/50 bg-black" : "border-white/[0.06] bg-black"
        }`}
      >
        <button
          type="button"
          onClick={() => setExpanded(isOpen ? null : meta.key)}
          aria-expanded={isOpen}
          className="w-full flex items-center gap-3 px-3.5 py-3 text-left rounded-xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-red-500"
        >
          <StatusMark status={status} />
          <span className="text-[11px] tabular-nums text-neutral-600 w-5 shrink-0">
            {String(index + 1).padStart(2, "0")}
          </span>
          <span className="flex-1 min-w-0">
            <span className={`block text-[13.5px] font-medium ${muted ? "text-neutral-600" : "text-white"}`}>
              {meta.title}
            </span>
            {!isOpen && s?.documented && (
              <span className="block text-[12px] text-neutral-500 truncate">{s.documented}</span>
            )}
          </span>
          {isFocus && (
            <span className="hidden sm:inline px-2 py-0.5 rounded text-[10px] font-semibold uppercase tracking-wide bg-red-600 text-white shrink-0">
              Ask next
            </span>
          )}
          <span className="hidden sm:inline text-[11px] text-neutral-500 shrink-0">{STATUS_LABEL[status]}</span>
          <ChevronDown
            className={`w-4 h-4 text-neutral-500 shrink-0 transition-transform ${isOpen ? "rotate-180" : ""}`}
          />
        </button>

        {isOpen && (
          <div className="px-3.5 pb-4 pl-[3.25rem] space-y-3.5">
            <p className="text-[11.5px] text-neutral-500 leading-relaxed">{meta.covers}</p>

            <div className="space-y-1">
              <p className="text-[10.5px] uppercase tracking-wider text-neutral-500 font-semibold">Documented</p>
              <p className={`text-[13px] leading-relaxed ${s?.documented ? "text-neutral-200" : "text-neutral-600"}`}>
                {s?.documented || "Nothing documented yet."}
              </p>
            </div>

            {s && s.prompts.length > 0 && (
              <div className="space-y-1.5">
                <p className="text-[10.5px] uppercase tracking-wider text-red-400 font-semibold">
                  {meta.group === "History" ? "Ask the patient" : "Look for"}
                </p>
                <ul className="space-y-1.5">
                  {s.prompts.map((p) => (
                    <li key={p}>
                      <button
                        type="button"
                        onClick={() => recordAnswerFor(p)}
                        title="Add to composer and record the answer"
                        className="w-full text-left flex items-start gap-2.5 px-3 py-2 rounded-lg border border-white/[0.06] bg-[#0C0C0D] hover:border-white/[0.2] text-[13px] text-neutral-200 leading-relaxed transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-red-500"
                      >
                        <span className="mt-[7px] w-1.5 h-1.5 rounded-full bg-red-500 shrink-0" />
                        <span className="flex-1">{p}</span>
                        <span className="text-[10.5px] text-neutral-600 shrink-0 mt-0.5">record</span>
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {!muted && (
              <button
                type="button"
                onClick={() => guideSection(meta.key)}
                disabled={loading || !brief}
                className="px-3 py-1.5 rounded-lg border border-white/[0.12] bg-[#141416] hover:border-white/[0.3] disabled:opacity-40 text-[12px] font-medium text-white inline-flex items-center gap-1.5 transition-colors"
              >
                <MessageSquareText className="w-3.5 h-3.5" />
                Guide me through this section
              </button>
            )}
          </div>
        )}
      </li>
    )
  }

  return (
    <div className="min-h-screen bg-black text-white flex flex-col">
      <TopBar />

      {view === "intro" ? (
        <main className="flex-1 w-full px-4 sm:px-6 lg:px-10 py-12 sm:py-16 flex flex-col justify-between gap-14">
          <section className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center pt-2 sm:pt-6">
            <div className="lg:col-span-6 space-y-6">
              <h1 className="font-display text-[38px] sm:text-[50px] leading-[1.1] tracking-[-0.04em] font-light text-neutral-300">
                brainstorm with
                <br />
                <strong className="font-semibold text-white">podguide</strong>
              </h1>

              <p className="text-[15px] text-neutral-400 leading-[1.75] max-w-md">
                Clerk your patient section by section. Know what to ask next, what to look for on
                examination, and finish with a rounded impression and plan.
              </p>

              <div className="pt-1">
                <button
                  type="button"
                  onClick={() => setView("workspace")}
                  className="px-6 py-3 rounded-full bg-[#141416] border border-white/[0.16] hover:border-white/[0.35] text-[13px] font-medium text-white inline-flex items-center gap-2 transition-colors min-h-[44px] focus-visible:outline focus-visible:outline-2 focus-visible:outline-red-500"
                >
                  <span>start clerking</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="lg:col-span-6 flex justify-center lg:justify-end">
              <div className="relative w-full max-w-[460px] pt-8 pb-4">
                <div className="absolute top-0 left-4 right-12 h-44 rounded-2xl border border-white/[0.08] bg-[#0C0C0D] -rotate-3 p-4 flex items-start justify-between">
                  <div className="flex items-center gap-2 text-[11px] text-neutral-500">
                    <FileText className="w-3.5 h-3.5 text-red-500" />
                    <span>the history</span>
                  </div>
                </div>

                <div className="absolute top-6 left-2 right-16 h-40 rounded-2xl border border-white/[0.08] bg-[#101012] -rotate-1 p-4">
                  <span className="text-[11px] text-neutral-500">the examination</span>
                </div>

                <div className="relative ml-6 rounded-2xl border border-white/[0.14] bg-[#0C0C0D] p-6 sm:p-7 space-y-5 rotate-1">
                  <div className="flex items-center justify-between">
                    <div className="w-9 h-9 rounded-xl border border-white/[0.1] bg-black flex items-center justify-center">
                      <Stethoscope className="w-4 h-4 text-red-500" />
                    </div>
                    <span className="text-[11px] text-neutral-500">clerking sheet</span>
                  </div>

                  <div>
                    <p className="font-display text-xl sm:text-2xl font-semibold text-white leading-snug">
                      Every section.
                    </p>
                    <p className="font-display text-xl sm:text-2xl font-semibold text-neutral-400 leading-snug">
                      Nothing missed.
                    </p>
                  </div>

                  <div className="space-y-2.5 pt-1 text-[12px] text-neutral-400">
                    <div className="flex items-center justify-between border-b border-white/[0.06] pb-2">
                      <span>presenting complaints</span>
                      <span className="w-4 h-0.5 rounded bg-red-600" />
                    </div>
                    <div className="flex items-center justify-between border-b border-white/[0.06] pb-2">
                      <span>history and examination</span>
                      <span className="w-4 h-0.5 rounded bg-white/30" />
                    </div>
                    <div className="flex items-center justify-between">
                      <span>impression and follow up</span>
                      <span className="w-4 h-0.5 rounded bg-white/30" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <section className="grid grid-cols-1 md:grid-cols-3 gap-4 items-stretch">
            {[
              {
                step: "01",
                title: "Present",
                desc: "Start with the particulars and presenting complaints, or the whole case.",
                Icon: FileText,
              },
              {
                step: "02",
                title: "Clerk",
                desc: "Get the exact questions to ask and signs to look for, section by section.",
                Icon: ClipboardList,
              },
              {
                step: "03",
                title: "Reason",
                desc: "Close with a summary, differentials, investigations, plan and follow up.",
                Icon: Stethoscope,
              },
            ].map((card) => (
              <button
                key={card.step}
                type="button"
                onClick={() => setView("workspace")}
                className="text-left rounded-2xl border border-white/[0.08] bg-[#0C0C0D] hover:border-white/[0.2] p-6 space-y-5 transition-colors group focus-visible:outline focus-visible:outline-2 focus-visible:outline-red-500"
              >
                <div className="flex items-start justify-between">
                  <span className="px-2.5 py-1 rounded-md border border-white/[0.08] bg-black text-[11px] font-medium text-neutral-400 tabular-nums">
                    {card.step}
                  </span>
                  <div className="w-10 h-10 rounded-xl border border-white/[0.08] bg-black flex items-center justify-center text-neutral-400 group-hover:text-red-500 transition-colors">
                    <card.Icon className="w-4 h-4" />
                  </div>
                </div>
                <div className="space-y-1.5">
                  <h2 className="text-[16px] font-semibold text-white">{card.title}</h2>
                  <p className="text-[13px] text-neutral-400 leading-relaxed">{card.desc}</p>
                </div>
              </button>
            ))}
          </section>

          <p className="text-[11px] text-neutral-500 text-center max-w-2xl mx-auto">
            For clinical reasoning and training. Verify every finding at the bedside and use professional
            judgement. Do not enter identifiable patient information.
          </p>
        </main>
      ) : (
        <main className="flex-1 w-full px-4 sm:px-6 lg:px-10 py-6 space-y-5 flex flex-col">
          {/* Workspace Header */}
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/[0.08] pb-4">
            <div>
              <h1 className="font-display text-2xl font-semibold tracking-tight text-white">brainstorm</h1>
              <p className="text-[13px] text-neutral-400">
                Clerk the patient, from particulars to follow up.
              </p>
            </div>

            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={handleSaveCase}
                disabled={!brief}
                className="px-4 py-2 rounded-xl border border-white/[0.1] bg-[#0C0C0D] hover:border-white/[0.25] disabled:opacity-40 text-[12.5px] font-medium text-white inline-flex items-center gap-1.5 transition-colors min-h-[40px]"
              >
                {savedToast ? (
                  <>
                    <Check className="w-3.5 h-3.5" />
                    Saved
                  </>
                ) : (
                  <>
                    <Bookmark className="w-3.5 h-3.5" />
                    Save case
                  </>
                )}
              </button>
              <button
                type="button"
                onClick={handleNewCase}
                className="px-4 py-2 rounded-xl border border-white/[0.14] bg-[#141416] hover:border-white/[0.3] text-[12.5px] font-medium text-white inline-flex items-center gap-1.5 transition-colors min-h-[40px]"
              >
                <Plus className="w-3.5 h-3.5" />
                New case
              </button>
            </div>
          </div>

          {/* Contextual acuity note */}
          {brief && brief.urgencyNote && (
            <div
              role={brief.urgencyLevel === "critical" ? "alert" : undefined}
              className={`rounded-xl border px-4 py-3.5 flex items-start gap-3 ${
                brief.urgencyLevel === "critical"
                  ? "border-red-600/60 bg-red-600/10"
                  : brief.urgencyLevel === "clarify"
                    ? "border-red-600/35 bg-[#0C0C0D]"
                    : "border-white/[0.1] bg-[#0C0C0D]"
              }`}
            >
              <AlertCircle
                className={`w-4 h-4 shrink-0 mt-0.5 ${
                  brief.urgencyLevel === "routine" ? "text-neutral-400" : "text-red-500"
                }`}
              />
              <p className="text-[13px] text-neutral-200 leading-relaxed">{brief.urgencyNote}</p>
            </div>
          )}

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start flex-1">
            {/* Left: bedside conversation */}
            <div className="lg:col-span-5 lg:sticky lg:top-24 flex flex-col rounded-2xl border border-white/[0.08] bg-[#0C0C0D] p-5 gap-4 h-[620px] lg:h-[calc(100vh-11rem)] min-h-[520px]">
              <div className="grid grid-cols-2 p-1 rounded-xl bg-black border border-white/[0.08] shrink-0">
                {(
                  [
                    ["guided_history", "Guided clerking"],
                    ["case_reasoning", "Case reasoning"],
                  ] as const
                ).map(([value, label]) => (
                  <button
                    key={value}
                    type="button"
                    onClick={() => setMode(value)}
                    aria-pressed={mode === value}
                    className={`py-2 rounded-lg text-[12.5px] font-medium transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-red-500 ${
                      mode === value
                        ? "bg-[#141416] text-white border border-white/[0.1]"
                        : "text-neutral-400 hover:text-white"
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>

              <div ref={feedRef} className="flex-1 overflow-y-auto space-y-3 pr-1 min-h-0" aria-live="polite">
                {messages.length === 0 ? (
                  <div className="space-y-3 pt-4">
                    <h2 className="font-display text-2xl font-semibold text-white">Who is the patient?</h2>
                    <p className="text-[13.5px] text-neutral-400 leading-relaxed">
                      {mode === "guided_history"
                        ? "Start with the age, sex and what brought them in. I will walk you through the clerking one section at a time and tell you exactly what to ask and what to look for."
                        : "Present the case as you would on a ward round. I will check every clerking section, point out the gaps, and reason with you to an impression and plan."}
                    </p>
                  </div>
                ) : (
                  <>
                    {messages.map((m, idx) => (
                      <div
                        key={idx}
                        className={`rounded-2xl px-4 py-3 text-[13.5px] leading-relaxed ${
                          m.role === "user"
                            ? "bg-[#141416] border border-white/[0.1] text-white ml-6"
                            : "bg-black border border-white/[0.07] text-neutral-200 mr-4"
                        }`}
                      >
                        <p className="whitespace-pre-wrap">{m.content}</p>
                      </div>
                    ))}

                    {loading && (
                      <div className="rounded-2xl px-4 py-3 bg-black border border-white/[0.07] text-neutral-400 text-[13px] inline-flex items-center gap-2 mr-4">
                        <Loader2 className="w-3.5 h-3.5 animate-spin text-red-500" />
                        <span>Reviewing the clerking...</span>
                      </div>
                    )}
                  </>
                )}
              </div>

              {brief?.nextQuestion && !loading && (
                <button
                  type="button"
                  onClick={() => recordAnswerFor(brief.nextQuestion)}
                  className="shrink-0 text-left rounded-xl border-l-2 border-red-600 bg-black px-3.5 py-2.5 hover:bg-[#141416] transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-red-500"
                >
                  <span className="block text-[10.5px] uppercase tracking-wider text-red-400 font-semibold">
                    Ask next
                  </span>
                  <span className="block text-[13px] text-white leading-relaxed">{brief.nextQuestion}</span>
                </button>
              )}

              {errorMsg && (
                <p className="shrink-0 text-[12px] text-red-400 bg-red-600/10 border border-red-600/30 rounded-lg px-3 py-2">
                  {errorMsg}
                </p>
              )}

              <form
                onSubmit={(e) => {
                  e.preventDefault()
                  submitToBrainstorm()
                }}
                className="rounded-xl border border-white/[0.16] focus-within:border-white/[0.35] bg-black p-3 space-y-2.5 transition-colors shrink-0"
              >
                <label htmlFor="case-details-input" className="sr-only">
                  Case details
                </label>
                <textarea
                  id="case-details-input"
                  ref={inputRef}
                  rows={2}
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" && !e.shiftKey) {
                      e.preventDefault()
                      submitToBrainstorm()
                    }
                  }}
                  placeholder={
                    messages.length === 0
                      ? "e.g. 45 year old woman, 2 weeks of cough..."
                      : "Add what the patient told you or what you found..."
                  }
                  className="w-full bg-transparent text-[13.5px] text-white placeholder:text-neutral-500 outline-none resize-none leading-relaxed"
                />

                <div className="flex items-center justify-between gap-2 pt-1">
                  <span className="text-[11px] text-neutral-600 hidden sm:inline">
                    Enter to send, Shift + Enter for a new line
                  </span>

                  <div className="flex items-center gap-2 ml-auto">
                    {brief && (
                      <button
                        type="button"
                        onClick={() =>
                          submitToBrainstorm(
                            "Summarise the case so far and give me the full impression: differentials, investigations, management and follow up."
                          ).then(() => setTab("impression"))
                        }
                        disabled={loading}
                        className="px-3 py-1.5 rounded-lg border border-white/[0.1] bg-[#0C0C0D] text-[12px] text-neutral-300 hover:text-white disabled:opacity-40 transition-colors"
                      >
                        Summarise
                      </button>
                    )}

                    <button
                      type="submit"
                      disabled={!input.trim() || loading}
                      className="px-4 py-1.5 rounded-lg bg-red-600 hover:bg-red-700 disabled:bg-[#141416] disabled:text-neutral-500 text-[12.5px] font-semibold text-white inline-flex items-center gap-1.5 transition-colors min-h-[36px] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-500"
                    >
                      <span>Send</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </form>
            </div>

            {/* Right: clerking sheet and impression */}
            <div className="lg:col-span-7 rounded-2xl border border-white/[0.08] bg-[#0C0C0D] p-5 sm:p-6 min-h-[520px]">
              {!brief ? (
                <div className="space-y-5">
                  <div className="space-y-1.5 border-b border-white/[0.08] pb-4">
                    <p className="text-[11px] uppercase tracking-wider text-neutral-500 font-medium">
                      Clerking sheet
                    </p>
                    <h2 className="font-display text-lg font-semibold text-white">
                      {messages.length > 0 ? "Waiting for clinical details" : "Nothing clerked yet"}
                    </h2>
                    <p className="text-[13px] text-neutral-400 leading-relaxed max-w-lg">
                      As you share the patient, each section below fills with what you documented and the
                      exact questions still to ask for this case.
                    </p>
                  </div>
                  <ol className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2.5">
                    {CLERKING_SECTIONS.map((s, i) => (
                      <li key={s.key} className="flex items-center gap-3 text-[13px] text-neutral-500">
                        <span className="w-4 h-4 rounded-full border border-white/20 shrink-0" />
                        <span className="text-[11px] tabular-nums text-neutral-700 w-5">
                          {String(i + 1).padStart(2, "0")}
                        </span>
                        <span>{s.title}</span>
                      </li>
                    ))}
                    {["Summary", "Differential diagnosis", "Investigations", "Management and follow up"].map(
                      (t, i) => (
                        <li key={t} className="flex items-center gap-3 text-[13px] text-neutral-500">
                          <span className="w-4 h-4 rounded-full border border-white/20 shrink-0" />
                          <span className="text-[11px] tabular-nums text-neutral-700 w-5">
                            {String(CLERKING_SECTIONS.length + i + 1).padStart(2, "0")}
                          </span>
                          <span>{t}</span>
                        </li>
                      )
                    )}
                  </ol>
                </div>
              ) : (
                <div className="space-y-5">
                  {/* Header */}
                  <div className="flex items-start justify-between gap-4">
                    <div className="min-w-0">
                      <p className="text-[11px] uppercase tracking-wider text-neutral-500 font-medium">
                        Clerking sheet
                      </p>
                      <h2 className="font-display text-xl font-semibold text-white mt-0.5">{brief.caseTitle}</h2>
                    </div>
                    <button
                      type="button"
                      onClick={handleCopyNotes}
                      className="px-3.5 py-1.5 rounded-lg border border-white/[0.1] bg-black hover:border-white/[0.25] text-[12px] text-neutral-300 hover:text-white inline-flex items-center gap-1.5 transition-colors shrink-0"
                    >
                      {copiedBrief ? (
                        <>
                          <Check className="w-3.5 h-3.5" />
                          Copied
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" />
                          Copy notes
                        </>
                      )}
                    </button>
                  </div>

                  {/* Progress */}
                  <div className="grid grid-cols-2 gap-3">
                    {(["History", "Examination"] as const).map((g) => {
                      const p = progress[g]
                      const pct = p.total ? Math.round((p.done / p.total) * 100) : 0
                      return (
                        <div key={g} className="rounded-xl border border-white/[0.06] bg-black px-3.5 py-3 space-y-2">
                          <div className="flex items-center justify-between text-[12px]">
                            <span className="text-neutral-300 font-medium">{g}</span>
                            <span className="text-neutral-500 tabular-nums">
                              {p.done}/{p.total}
                            </span>
                          </div>
                          <div className="h-1 rounded-full bg-white/[0.08] overflow-hidden">
                            <div className="h-full bg-red-600 transition-all" style={{ width: `${pct}%` }} />
                          </div>
                        </div>
                      )
                    })}
                  </div>

                  {/* Tabs */}
                  <div className="flex gap-1 border-b border-white/[0.08]" role="tablist">
                    {(
                      [
                        ["clerking", "History and examination"],
                        ["impression", "Impression and plan"],
                      ] as const
                    ).map(([value, label]) => (
                      <button
                        key={value}
                        type="button"
                        role="tab"
                        aria-selected={tab === value}
                        onClick={() => setTab(value)}
                        className={`px-3 py-2 -mb-px text-[12.5px] font-medium border-b-2 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-red-500 ${
                          tab === value
                            ? "border-red-600 text-white"
                            : "border-transparent text-neutral-500 hover:text-white"
                        }`}
                      >
                        {label}
                      </button>
                    ))}
                  </div>

                  {tab === "clerking" ? (
                    <div className="space-y-5">
                      {(["History", "Examination"] as const).map((group) => (
                        <section key={group} className="space-y-2">
                          <h3 className="text-[11px] font-semibold uppercase tracking-wider text-neutral-500">
                            {group}
                          </h3>
                          <ul className="space-y-1.5">
                            {CLERKING_SECTIONS.map((meta, i) =>
                              meta.group === group ? renderSection(meta, i) : null
                            )}
                          </ul>
                        </section>
                      ))}

                      {brief.redFlags.length > 0 && (
                        <section className="rounded-xl border border-red-600/35 bg-black p-4 space-y-2">
                          <h3 className="text-[11px] font-semibold uppercase tracking-wider text-red-400">
                            Red flags to screen for
                          </h3>
                          <ul className="space-y-1.5 text-[13px] text-neutral-200">
                            {brief.redFlags.map((flag) => (
                              <li key={flag} className="flex items-start gap-2">
                                <span className="mt-2 w-1 h-1 rounded-full bg-red-500 shrink-0" />
                                <span>{flag}</span>
                              </li>
                            ))}
                          </ul>
                        </section>
                      )}
                    </div>
                  ) : (
                    <div className="space-y-6">
                      <section className="space-y-2">
                        <h3 className="text-[11px] font-semibold uppercase tracking-wider text-neutral-500">Summary</h3>
                        <p className="text-[14px] text-neutral-100 leading-relaxed">
                          {brief.summary || "Not enough has been clerked yet for a summary. Keep going with the history."}
                        </p>
                      </section>

                      {brief.differentials.length > 0 && (
                        <section className="space-y-2.5 pt-4 border-t border-white/[0.08]">
                          <h3 className="text-[11px] font-semibold uppercase tracking-wider text-neutral-500">
                            Differential diagnosis
                          </h3>
                          <ol className="space-y-2">
                            {brief.differentials.map((d, i) => (
                              <li key={d.name} className="p-3.5 rounded-xl border border-white/[0.06] bg-black space-y-1.5">
                                <div className="flex items-center justify-between gap-2">
                                  <p className="text-[13.5px] font-semibold text-white">
                                    <span className="text-neutral-600 tabular-nums mr-2">{i + 1}</span>
                                    {d.name}
                                  </p>
                                  <span
                                    className={`px-2 py-0.5 rounded text-[10px] font-medium border shrink-0 ${
                                      d.likelihood === "Rule out"
                                        ? "border-red-600/50 text-red-400"
                                        : "border-white/[0.12] text-neutral-300"
                                    }`}
                                  >
                                    {d.likelihood}
                                  </span>
                                </div>
                                {d.for && (
                                  <p className="text-[12.5px] text-neutral-300 leading-relaxed">
                                    <span className="text-neutral-500">For: </span>
                                    {d.for}
                                  </p>
                                )}
                                {d.against && (
                                  <p className="text-[12.5px] text-neutral-300 leading-relaxed">
                                    <span className="text-neutral-500">Against: </span>
                                    {d.against}
                                  </p>
                                )}
                              </li>
                            ))}
                          </ol>
                        </section>
                      )}

                      {brief.investigations.length > 0 && (
                        <section className="space-y-2.5 pt-4 border-t border-white/[0.08]">
                          <h3 className="text-[11px] font-semibold uppercase tracking-wider text-neutral-500">
                            Investigations
                          </h3>
                          <ul className="space-y-1.5">
                            {brief.investigations.map((t) => (
                              <li key={t.test} className="text-[13px] leading-relaxed">
                                <span className="text-white font-medium">{t.test}</span>
                                <span className="text-neutral-400">: {t.why}</span>
                              </li>
                            ))}
                          </ul>
                        </section>
                      )}

                      {brief.management.length > 0 && (
                        <section className="space-y-2.5 pt-4 border-t border-white/[0.08]">
                          <h3 className="text-[11px] font-semibold uppercase tracking-wider text-neutral-500">
                            Management plan
                          </h3>
                          <div className="space-y-2">
                            {brief.management.map((step, i) => (
                              <div key={i} className="flex items-start gap-3 p-3 rounded-xl border border-white/[0.06] bg-black">
                                <span
                                  className={`px-2 py-0.5 rounded text-[10px] font-semibold uppercase shrink-0 mt-0.5 ${
                                    step.timing === "Now"
                                      ? "bg-red-600/20 text-red-400 border border-red-600/40"
                                      : "bg-white/[0.06] text-neutral-300 border border-white/[0.08]"
                                  }`}
                                >
                                  {step.timing}
                                </span>
                                <p className="text-[13px] text-neutral-200 leading-relaxed">{step.action}</p>
                              </div>
                            ))}
                          </div>
                        </section>
                      )}

                      {brief.followUp.length > 0 && (
                        <section className="space-y-2.5 pt-4 border-t border-white/[0.08]">
                          <h3 className="text-[11px] font-semibold uppercase tracking-wider text-neutral-500">
                            Follow up
                          </h3>
                          <ul className="space-y-1.5 text-[13px] text-neutral-300">
                            {brief.followUp.map((f) => (
                              <li key={f} className="flex items-start gap-2">
                                <span className="mt-2 w-1 h-1 rounded-full bg-white/50 shrink-0" />
                                <span>{f}</span>
                              </li>
                            ))}
                          </ul>
                        </section>
                      )}

                      {brief.redFlags.length > 0 && (
                        <section className="space-y-2.5 pt-4 border-t border-white/[0.08]">
                          <h3 className="text-[11px] font-semibold uppercase tracking-wider text-red-400">
                            Red flags
                          </h3>
                          <ul className="space-y-1.5 text-[13px] text-neutral-300">
                            {brief.redFlags.map((flag) => (
                              <li key={flag} className="flex items-start gap-2">
                                <span className="mt-2 w-1 h-1 rounded-full bg-red-500 shrink-0" />
                                <span>{flag}</span>
                              </li>
                            ))}
                          </ul>
                        </section>
                      )}
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        </main>
      )}
    </div>
  )
}
