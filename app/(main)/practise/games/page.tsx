"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { ArrowRight, CheckCircle2, ChevronLeft, ChevronRight, Eye, RotateCcw, XCircle } from "lucide-react"
import { DAILY_CASE_ROUNDS } from "@/lib/data/daily-case-rounds"

function getTodayRoundIndex(): number {
  const now = new Date()
  const daySeed =
    now.getFullYear() * 10000 + (now.getMonth() + 1) * 100 + now.getDate()
  return daySeed % DAILY_CASE_ROUNDS.length
}

export default function DailyGamesPage() {
  const [roundIndex, setRoundIndex] = useState<number>(getTodayRoundIndex)
  const [showClue, setShowClue] = useState(false)
  const [selectedDiagnosis, setSelectedDiagnosis] = useState<number | null>(null)
  const [selectedManagement, setSelectedManagement] = useState<number | null>(null)
  const [streak, setStreak] = useState(0)
  const [completedIds, setCompletedIds] = useState<string[]>([])

  const round = DAILY_CASE_ROUNDS[roundIndex]

  useEffect(() => {
    try {
      const savedStreak = Number(localStorage.getItem("podguide_case_round_streak") || "0")
      const savedDone = JSON.parse(
        localStorage.getItem("podguide_case_round_done") || "[]"
      ) as string[]
      setStreak(Number.isFinite(savedStreak) ? savedStreak : 0)
      setCompletedIds(Array.isArray(savedDone) ? savedDone : [])
    } catch {
      // Ignore storage errors
    }
  }, [])

  const resetRoundState = () => {
    setShowClue(false)
    setSelectedDiagnosis(null)
    setSelectedManagement(null)
  }

  const handleSelectDiagnosis = (idx: number) => {
    if (selectedDiagnosis !== null) return
    setSelectedDiagnosis(idx)
  }

  const handleSelectManagement = (idx: number) => {
    if (selectedManagement !== null) return
    setSelectedManagement(idx)

    const diagCorrect = selectedDiagnosis === round.correctDiagnosisIndex
    const mgmtCorrect = idx === round.correctManagementIndex

    if (!completedIds.includes(round.id)) {
      const nextDone = [...completedIds, round.id]
      const nextStreak = diagCorrect && mgmtCorrect ? streak + 1 : 0
      setCompletedIds(nextDone)
      setStreak(nextStreak)
      try {
        localStorage.setItem("podguide_case_round_streak", String(nextStreak))
        localStorage.setItem("podguide_case_round_done", JSON.stringify(nextDone))
      } catch {
        // Ignore storage errors
      }
    }
  }

  const switchRound = (nextIndex: number) => {
    setRoundIndex(nextIndex)
    resetRoundState()
  }

  const isRoundFinished = selectedDiagnosis !== null && selectedManagement !== null

  return (
    <div className="space-y-8 max-w-4xl mx-auto">
      <div className="border-b border-white/[0.08] pb-6 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-[11px] uppercase tracking-widest text-neutral-500 font-medium mb-2">
            <span>Daily Games</span>
            <span>/</span>
            <span className="text-red-500">{round.specialty}</span>
          </div>
          <h1 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-white">
            today&apos;s case round
          </h1>
          <p className="text-[14px] text-neutral-400 mt-1.5">
            Rapid diagnostic vignette paired with Zimbabwe EDLIZ management decision making.
          </p>
        </div>

        <div className="flex items-center gap-2.5 text-[12px]">
          <div className="px-3 py-1.5 rounded-md border border-white/[0.08] bg-[#0C0C0D] text-neutral-300">
            Streak: <span className="text-white font-semibold">{streak}</span>
          </div>
          <div className="px-3 py-1.5 rounded-md border border-white/[0.08] bg-[#0C0C0D] text-neutral-300">
            Round {roundIndex + 1} of {DAILY_CASE_ROUNDS.length}
          </div>
        </div>
      </div>

      <div className="rounded-xl border border-white/[0.08] bg-[#0C0C0D] p-6 sm:p-8 space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/[0.08] pb-4">
          <div>
            <p className="text-[12px] text-neutral-400">{round.patient}</p>
            <h2 className="font-display text-xl font-semibold text-white mt-0.5">
              {round.title}
            </h2>
          </div>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() =>
                switchRound(
                  (roundIndex - 1 + DAILY_CASE_ROUNDS.length) % DAILY_CASE_ROUNDS.length
                )
              }
              className="w-9 h-9 rounded-lg border border-white/[0.08] bg-black flex items-center justify-center text-neutral-400 hover:text-white hover:border-white/[0.2]"
              aria-label="Previous case round"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => switchRound((roundIndex + 1) % DAILY_CASE_ROUNDS.length)}
              className="w-9 h-9 rounded-lg border border-white/[0.08] bg-black flex items-center justify-center text-neutral-400 hover:text-white hover:border-white/[0.2]"
              aria-label="Next case round"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="p-4 rounded-lg border border-white/[0.08] bg-black space-y-2">
          <p className="text-[11px] uppercase tracking-widest text-neutral-500 font-semibold">
            Observations
          </p>
          <p className="text-[13px] text-neutral-200 font-mono">{round.vitals}</p>
        </div>

        <p className="text-[15px] text-neutral-200 leading-relaxed">{round.vignette}</p>

        <div>
          {!showClue ? (
            <button
              type="button"
              onClick={() => setShowClue(true)}
              className="px-3.5 py-2 rounded-lg border border-white/[0.12] bg-[#141416] text-[13px] text-neutral-200 hover:border-white/[0.25] transition-colors inline-flex items-center gap-2"
            >
              <Eye className="w-4 h-4 text-neutral-400" />
              Reveal bedside investigation clue
            </button>
          ) : (
            <div className="p-4 rounded-lg border border-white/[0.1] bg-[#141416]">
              <p className="text-[11px] uppercase tracking-widest text-neutral-500 font-semibold mb-1">
                Bedside Clue
              </p>
              <p className="text-[13px] text-white">{round.clue}</p>
            </div>
          )}
        </div>

        <div className="space-y-3 pt-2 border-t border-white/[0.08]">
          <p className="text-[13px] font-semibold text-white">
            Step 1. Select the most likely diagnosis
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {round.diagnosisOptions.map((option, idx) => {
              const isChosen = selectedDiagnosis === idx
              const isCorrect = idx === round.correctDiagnosisIndex
              let style =
                "border-white/[0.08] bg-black text-neutral-200 hover:border-white/[0.24]"
              if (selectedDiagnosis !== null) {
                if (isCorrect) {
                  style = "border-emerald-500/60 bg-emerald-500/10 text-white"
                } else if (isChosen) {
                  style = "border-red-600/70 bg-red-600/10 text-red-200"
                } else {
                  style = "border-white/[0.05] bg-black text-neutral-500"
                }
              }

              return (
                <button
                  key={option}
                  type="button"
                  onClick={() => handleSelectDiagnosis(idx)}
                  disabled={selectedDiagnosis !== null}
                  className={`p-3.5 rounded-lg border text-left text-[13px] font-medium transition-colors flex items-start justify-between gap-2 min-h-[44px] ${style}`}
                >
                  <span>{option}</span>
                  {selectedDiagnosis !== null && isCorrect && (
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  )}
                  {selectedDiagnosis !== null && isChosen && !isCorrect && (
                    <XCircle className="w-4 h-4 text-red-400 shrink-0 mt-0.5" />
                  )}
                </button>
              )
            })}
          </div>
        </div>

        {selectedDiagnosis !== null && (
          <div className="space-y-3 pt-4 border-t border-white/[0.08]">
            <p className="text-[13px] font-semibold text-white">
              Step 2. {round.managementQuestion}
            </p>
            <div className="grid grid-cols-1 gap-2.5">
              {round.managementOptions.map((option, idx) => {
                const isChosen = selectedManagement === idx
                const isCorrect = idx === round.correctManagementIndex
                let style =
                  "border-white/[0.08] bg-black text-neutral-200 hover:border-white/[0.24]"
                if (selectedManagement !== null) {
                  if (isCorrect) {
                    style = "border-emerald-500/60 bg-emerald-500/10 text-white"
                  } else if (isChosen) {
                    style = "border-red-600/70 bg-red-600/10 text-red-200"
                  } else {
                    style = "border-white/[0.05] bg-black text-neutral-500"
                  }
                }

                return (
                  <button
                    key={option}
                    type="button"
                    onClick={() => handleSelectManagement(idx)}
                    disabled={selectedManagement !== null}
                    className={`p-3.5 rounded-lg border text-left text-[13px] font-medium transition-colors flex items-start justify-between gap-2 min-h-[44px] ${style}`}
                  >
                    <span>{option}</span>
                    {selectedManagement !== null && isCorrect && (
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    )}
                    {selectedManagement !== null && isChosen && !isCorrect && (
                      <XCircle className="w-4 h-4 text-red-400 shrink-0 mt-0.5" />
                    )}
                  </button>
                )
              })}
            </div>
          </div>
        )}

        {isRoundFinished && (
          <div className="p-5 rounded-xl border border-white/[0.1] bg-black space-y-4">
            <div>
              <p className="text-[11px] uppercase tracking-widest text-red-500 font-semibold mb-1.5">
                Clinical Debrief
              </p>
              <p className="text-[14px] text-neutral-200 leading-relaxed">
                {round.explanation}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <Link
                href="/medicines"
                className="px-4 py-2 rounded-lg bg-[#141416] border border-white/[0.12] text-[13px] text-white hover:border-white/[0.28] transition-colors inline-flex items-center gap-1.5"
              >
                {round.edlizLinkLabel}
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
              <button
                type="button"
                onClick={() => switchRound((roundIndex + 1) % DAILY_CASE_ROUNDS.length)}
                className="px-4 py-2 rounded-lg bg-red-600 hover:bg-red-700 text-[13px] font-medium text-white transition-colors inline-flex items-center gap-1.5"
              >
                Next Case Round
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={resetRoundState}
                className="px-3 py-2 rounded-lg border border-white/[0.08] text-[13px] text-neutral-400 hover:text-white inline-flex items-center gap-1.5"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                Retry
              </button>
            </div>
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <Link
          href="/practise/quiz-arena"
          className="p-5 rounded-xl border border-white/[0.08] bg-[#0C0C0D] hover:border-white/[0.2] transition-colors"
        >
          <h3 className="text-[15px] font-semibold text-white">Quiz Arena</h3>
          <p className="text-[13px] text-neutral-400 mt-1">
            Timed rapid-fire clinical MCQs with instant scoring.
          </p>
        </Link>
        <Link
          href="/practise/cases"
          className="p-5 rounded-xl border border-white/[0.08] bg-[#0C0C0D] hover:border-white/[0.2] transition-colors"
        >
          <h3 className="text-[15px] font-semibold text-white">OSCE Simulations</h3>
          <p className="text-[13px] text-neutral-400 mt-1">
            Structured history, examination, and management stations.
          </p>
        </Link>
        <Link
          href="/medicines"
          className="p-5 rounded-xl border border-white/[0.08] bg-[#0C0C0D] hover:border-white/[0.2] transition-colors"
        >
          <h3 className="text-[15px] font-semibold text-white">Medliz (EDLIZ)</h3>
          <p className="text-[13px] text-neutral-400 mt-1">
            Zimbabwe Essential Medicines List and Standard Treatment Guidelines.
          </p>
        </Link>
      </div>
    </div>
  )
}
