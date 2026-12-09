"use client"

import { useEffect, useMemo, useState } from "react"
import Link from "next/link"
import {
  ArrowRight,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Copy,
  RotateCcw,
  Shuffle,
  XCircle,
} from "lucide-react"
import {
  CLINICAL_CONNECTIONS_PUZZLES,
  DAILY_CASE_ROUNDS,
  DIAGNOSIS_DICTIONARY,
} from "@/lib/data/daily-case-rounds"

function getTodayIndex(total: number): number {
  const now = new Date()
  const seed = now.getFullYear() * 10000 + (now.getMonth() + 1) * 100 + now.getDate()
  return seed % total
}

function formatTodayLabel(): string {
  return new Date().toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
  })
}

function normalizeDiagnosis(value: string): string {
  return value.trim().toLowerCase().replace(/[^a-z0-9]+/g, " ").trim()
}

export default function DailyGamesPage() {
  const [activeTab, setActiveTab] = useState<"rounds" | "connections">("rounds")

  useEffect(() => {
    const params = new URLSearchParams(window.location.search)
    if (params.get("tab") === "connections") {
      setActiveTab("connections")
    }
  }, [])

  // ── ROUNDS STATE ────────────────────────────────────────────
  const [roundIndex, setRoundIndex] = useState<number>(() =>
    getTodayIndex(DAILY_CASE_ROUNDS.length)
  )
  const [guessInput, setGuessInput] = useState("")
  const [showSuggestions, setShowSuggestions] = useState(false)
  const [highlightedIdx, setHighlightedIdx] = useState(0)
  const [guesses, setGuesses] = useState<{ text: string; correct: boolean }[]>([])
  const [revealedClues, setRevealedClues] = useState(1)
  const [howToPlayOpen, setHowToPlayOpen] = useState(false)
  const [copiedResult, setCopiedResult] = useState(false)
  const [streak, setStreak] = useState(0)
  const [solvedIds, setSolvedIds] = useState<string[]>([])

  const round = DAILY_CASE_ROUNDS[roundIndex]
  const solved = guesses.some((g) => g.correct)
  const failed = !solved && guesses.length >= 6
  const finished = solved || failed
  const guessesLeft = Math.max(0, 6 - guesses.length)

  useEffect(() => {
    try {
      const savedStreak = Number(localStorage.getItem("podguide_rounds_streak") || "0")
      const savedSolved = JSON.parse(
        localStorage.getItem("podguide_rounds_solved") || "[]"
      ) as string[]
      setStreak(Number.isFinite(savedStreak) ? savedStreak : 0)
      setSolvedIds(Array.isArray(savedSolved) ? savedSolved : [])
    } catch {
      // Ignore storage errors
    }
  }, [])

  const suggestions = useMemo(() => {
    const q = guessInput.trim().toLowerCase()
    const pool = Array.from(new Set([...DIAGNOSIS_DICTIONARY, round.diagnosis])).sort()
    if (!q) return pool.slice(0, 8)
    return pool.filter((item) => item.toLowerCase().includes(q)).slice(0, 8)
  }, [guessInput, round.diagnosis])

  const resetRound = (nextIdx: number) => {
    setRoundIndex(nextIdx)
    setGuessInput("")
    setShowSuggestions(false)
    setHighlightedIdx(0)
    setGuesses([])
    setRevealedClues(1)
    setCopiedResult(false)
  }

  const submitGuess = (candidate?: string) => {
    if (finished) return
    const raw = (candidate ?? guessInput).trim()
    if (!raw) return

    const norm = normalizeDiagnosis(raw)
    if (guesses.some((g) => normalizeDiagnosis(g.text) === norm)) return

    const accepted = [round.diagnosis, ...round.aliases].map(normalizeDiagnosis)
    const isCorrect = accepted.includes(norm)

    const nextGuesses = [...guesses, { text: raw, correct: isCorrect }]
    setGuesses(nextGuesses)
    setGuessInput("")
    setShowSuggestions(false)
    setHighlightedIdx(0)

    if (isCorrect) {
      setRevealedClues(6)
      if (!solvedIds.includes(round.id)) {
        const nextSolved = [...solvedIds, round.id]
        const nextStreak = streak + 1
        setSolvedIds(nextSolved)
        setStreak(nextStreak)
        try {
          localStorage.setItem("podguide_rounds_streak", String(nextStreak))
          localStorage.setItem("podguide_rounds_solved", JSON.stringify(nextSolved))
        } catch {
          // Ignore storage errors
        }
      }
    } else {
      if (nextGuesses.length >= 6) {
        setRevealedClues(6)
        setStreak(0)
        try {
          localStorage.setItem("podguide_rounds_streak", "0")
        } catch {
          // Ignore storage errors
        }
      } else {
        setRevealedClues((prev) => Math.min(6, Math.max(prev + 1, nextGuesses.length + 1)))
      }
    }
  }

  const handleCopyResult = async () => {
    const score = solved ? `${guesses.length}/6` : "X/6"
    const summary = `PodGuide Rounds - Case ${round.caseNumber} (${round.specialty}) - ${score}`
    try {
      await navigator.clipboard.writeText(summary)
      setCopiedResult(true)
      setTimeout(() => setCopiedResult(false), 2000)
    } catch {
      // Ignore clipboard errors
    }
  }

  // ── CONNECTIONS STATE ───────────────────────────────────────
  const [connIndex, setConnIndex] = useState(0)
  const puzzle = CLINICAL_CONNECTIONS_PUZZLES[connIndex]
  const [tiles, setTiles] = useState<string[]>([])
  const [selectedTiles, setSelectedTiles] = useState<string[]>([])
  const [solvedGroups, setSolvedGroups] = useState<number[]>([])
  const [mistakesLeft, setMistakesLeft] = useState(4)
  const [connMessage, setConnMessage] = useState("")

  useEffect(() => {
    const allItems = puzzle.groups.flatMap((g) => g.items)
    const shuffled = [...allItems].sort(() => Math.random() - 0.5)
    setTiles(shuffled)
    setSelectedTiles([])
    setSolvedGroups([])
    setMistakesLeft(4)
    setConnMessage("")
  }, [puzzle])

  const toggleTile = (item: string) => {
    if (mistakesLeft === 0 || solvedGroups.length === 4) return
    setConnMessage("")
    if (selectedTiles.includes(item)) {
      setSelectedTiles(selectedTiles.filter((t) => t !== item))
    } else if (selectedTiles.length < 4) {
      setSelectedTiles([...selectedTiles, item])
    }
  }

  const submitConnection = () => {
    if (selectedTiles.length !== 4 || mistakesLeft === 0) return

    const match = puzzle.groups.find(
      (g) =>
        !solvedGroups.includes(g.level) &&
        g.items.every((item) => selectedTiles.includes(item))
    )

    if (match) {
      setSolvedGroups([...solvedGroups, match.level])
      setTiles(tiles.filter((t) => !match.items.includes(t)))
      setSelectedTiles([])
      setConnMessage(`Matched: ${match.category}`)
    } else {
      const oneAway = puzzle.groups.some(
        (g) =>
          !solvedGroups.includes(g.level) &&
          g.items.filter((item) => selectedTiles.includes(item)).length === 3
      )
      const nextMistakes = mistakesLeft - 1
      setMistakesLeft(nextMistakes)
      setConnMessage(
        nextMistakes === 0
          ? "Out of attempts. Review the groups below or reset."
          : oneAway
            ? "One away. 3 of 4 terms belong together."
            : "Not a matching group."
      )
      if (nextMistakes === 0) {
        setSolvedGroups([1, 2, 3, 4])
        setTiles([])
        setSelectedTiles([])
      }
    }
  }

  return (
    <div className="w-full space-y-8 pb-16">
      {/* Top Mode Switcher */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/[0.08] pb-4">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setActiveTab("rounds")}
            className={`px-4 py-2 rounded-full text-[13px] font-medium transition-colors min-h-[40px] ${
              activeTab === "rounds"
                ? "bg-white text-black"
                : "border border-white/[0.08] bg-[#0C0C0D] text-neutral-400 hover:text-white"
            }`}
          >
            rounds
          </button>
          <button
            type="button"
            onClick={() => setActiveTab("connections")}
            className={`px-4 py-2 rounded-full text-[13px] font-medium transition-colors min-h-[40px] ${
              activeTab === "connections"
                ? "bg-white text-black"
                : "border border-white/[0.08] bg-[#0C0C0D] text-neutral-400 hover:text-white"
            }`}
          >
            connections
          </button>
          <Link
            href="/practise/quiz-arena"
            className="px-4 py-2 rounded-full text-[13px] font-medium border border-white/[0.08] bg-[#0C0C0D] text-neutral-400 hover:text-white transition-colors min-h-[40px] inline-flex items-center"
          >
            quiz arena
          </Link>
        </div>

        <div className="flex items-center gap-2.5 text-[12px]">
          <span className="px-3 py-1.5 rounded-full border border-white/[0.08] bg-[#0C0C0D] text-neutral-300">
            Streak: <strong className="text-white font-semibold">{streak}</strong>
          </span>
          <span className="px-3 py-1.5 rounded-full border border-white/[0.08] bg-[#0C0C0D] text-neutral-300">
            Solved: <strong className="text-white font-semibold">{solvedIds.length}</strong>
          </span>
        </div>
      </div>

      {/* ── ROUNDS GAME ─────────────────────────────────────────── */}
      {activeTab === "rounds" && (
        <div className="max-w-3xl mx-auto space-y-6 pt-2">
          {/* iatroX Rounds Header */}
          <div className="flex items-start justify-between gap-4">
            <div className="space-y-2.5">
              <h1 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-white">
                rounds
              </h1>
              <p className="text-[13px] text-neutral-400">
                {formatTodayLabel()} · Case {round.caseNumber}
              </p>
              <div className="flex flex-wrap items-center gap-2 pt-0.5">
                <span className="px-3 py-1 rounded-full border border-white/[0.1] bg-[#0C0C0D] text-[12px] text-neutral-300">
                  {round.specialty}
                </span>
                <span className="px-3 py-1 rounded-full border border-white/[0.1] bg-[#0C0C0D] text-[12px] text-neutral-300">
                  {round.difficulty}
                </span>
              </div>
            </div>

            <div className="flex items-center gap-1.5 pt-1">
              <button
                type="button"
                onClick={() =>
                  resetRound(
                    (roundIndex - 1 + DAILY_CASE_ROUNDS.length) % DAILY_CASE_ROUNDS.length
                  )
                }
                className="w-10 h-10 rounded-full border border-white/[0.1] bg-[#0C0C0D] flex items-center justify-center text-neutral-400 hover:text-white hover:border-white/[0.25] transition-colors"
                aria-label="Previous case"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => resetRound((roundIndex + 1) % DAILY_CASE_ROUNDS.length)}
                className="w-10 h-10 rounded-full border border-white/[0.1] bg-[#0C0C0D] flex items-center justify-center text-neutral-400 hover:text-white hover:border-white/[0.25] transition-colors"
                aria-label="Next case"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Clue Counter & Guesses Left */}
          <div className="space-y-2.5 pt-2">
            <div className="flex items-center justify-between text-[13px]">
              <span className="font-semibold text-white">
                Clue {Math.min(revealedClues, 6)} of 6
              </span>
              <span className="text-neutral-400 tabular-nums">
                {guessesLeft} {guessesLeft === 1 ? "guess" : "guesses"} left
              </span>
            </div>

            <div className="grid grid-cols-6 gap-1.5">
              {[0, 1, 2, 3, 4, 5].map((slot) => {
                const g = guesses[slot]
                let barColor = "bg-white/[0.08]"
                if (g?.correct) barColor = "bg-emerald-500"
                else if (g) barColor = "bg-red-600"
                else if (slot < revealedClues) barColor = "bg-white/40"
                return <div key={slot} className={`h-1 rounded-full ${barColor}`} />
              })}
            </div>
          </div>

          {/* Progressive Clues Feed */}
          <div className="space-y-3">
            {round.clues.slice(0, revealedClues).map((clue, idx) => (
              <div
                key={clue}
                className="p-4 sm:p-5 rounded-xl border border-white/[0.08] bg-[#0C0C0D] space-y-1.5"
              >
                <p className="text-[11px] uppercase tracking-widest text-neutral-500 font-semibold">
                  Clue {idx + 1}
                </p>
                <p className="text-[15px] sm:text-[16px] text-neutral-100 leading-relaxed">
                  {clue}
                </p>
              </div>
            ))}

            {!finished && revealedClues < 6 && (
              <button
                type="button"
                onClick={() => setRevealedClues((c) => Math.min(6, c + 1))}
                className="text-[12px] text-neutral-400 hover:text-white underline underline-offset-4 transition-colors"
              >
                Reveal next clue without guessing ({6 - revealedClues} remaining)
              </button>
            )}
          </div>

          {/* Searchable Diagnosis Input */}
          {!finished && (
            <div className="space-y-2 pt-1">
              <label
                htmlFor="diagnosis-search"
                className="block text-[13px] font-medium text-neutral-300"
              >
                Your diagnosis
              </label>

              <div className="relative flex items-center gap-2.5">
                <div className="relative flex-1">
                  <input
                    id="diagnosis-search"
                    type="text"
                    value={guessInput}
                    onFocus={() => setShowSuggestions(true)}
                    onBlur={() => setTimeout(() => setShowSuggestions(false), 150)}
                    onChange={(e) => {
                      setGuessInput(e.target.value)
                      setShowSuggestions(true)
                      setHighlightedIdx(0)
                    }}
                    onKeyDown={(e) => {
                      if (e.key === "ArrowDown") {
                        e.preventDefault()
                        setHighlightedIdx((i) => Math.min(suggestions.length - 1, i + 1))
                      } else if (e.key === "ArrowUp") {
                        e.preventDefault()
                        setHighlightedIdx((i) => Math.max(0, i - 1))
                      } else if (e.key === "Enter") {
                        e.preventDefault()
                        if (showSuggestions && suggestions[highlightedIdx]) {
                          submitGuess(suggestions[highlightedIdx])
                        } else {
                          submitGuess()
                        }
                      }
                    }}
                    placeholder="Search diagnoses"
                    autoComplete="off"
                    className="w-full h-12 px-4 rounded-xl bg-black border border-white/[0.22] focus:border-white text-[15px] text-white placeholder:text-neutral-500 outline-none transition-colors"
                  />

                  {showSuggestions && suggestions.length > 0 && (
                    <div className="absolute left-0 right-0 top-[54px] rounded-xl border border-white/[0.12] bg-[#0C0C0D] p-1.5 z-40 max-h-64 overflow-y-auto shadow-2xl shadow-black">
                      {suggestions.map((item, idx) => (
                        <button
                          key={item}
                          type="button"
                          onMouseDown={(e) => {
                            e.preventDefault()
                            submitGuess(item)
                          }}
                          className={`w-full text-left px-3 py-2.5 rounded-lg text-[13px] transition-colors ${
                            idx === highlightedIdx
                              ? "bg-white/[0.1] text-white font-medium"
                              : "text-neutral-300 hover:bg-white/[0.06] hover:text-white"
                          }`}
                        >
                          {item}
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                <button
                  type="button"
                  onClick={() => submitGuess()}
                  disabled={!guessInput.trim()}
                  className="h-12 px-6 rounded-xl bg-white text-black hover:bg-neutral-200 disabled:bg-[#141416] disabled:text-neutral-500 text-[14px] font-semibold transition-colors shrink-0"
                >
                  Guess
                </button>
              </div>
            </div>
          )}

          {/* Previous Guesses */}
          {guesses.length > 0 && (
            <div className="space-y-2">
              {guesses.map((g, idx) => (
                <div
                  key={`${g.text}-${idx}`}
                  className={`px-4 py-3 rounded-xl border flex items-center justify-between text-[13px] ${
                    g.correct
                      ? "border-emerald-500/50 bg-emerald-500/10 text-white"
                      : "border-white/[0.08] bg-[#0C0C0D] text-neutral-300"
                  }`}
                >
                  <span>
                    <span className="text-neutral-500 mr-2">{idx + 1}.</span>
                    {g.text}
                  </span>
                  {g.correct ? (
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  ) : (
                    <XCircle className="w-4 h-4 text-red-500 shrink-0" />
                  )}
                </div>
              ))}
            </div>
          )}

          {/* End-of-Round Clinical & EDLIZ Debrief */}
          {finished && (
            <div className="p-6 rounded-xl border border-white/[0.12] bg-[#0C0C0D] space-y-5">
              <div className="flex flex-wrap items-start justify-between gap-3 border-b border-white/[0.08] pb-4">
                <div>
                  <p
                    className={`text-[11px] uppercase tracking-widest font-semibold ${
                      solved ? "text-emerald-400" : "text-red-500"
                    }`}
                  >
                    {solved
                      ? `Solved in ${guesses.length} of 6`
                      : "Case Complete"}
                  </p>
                  <h2 className="font-display text-2xl font-semibold text-white mt-1">
                    {round.diagnosis}
                  </h2>
                </div>

                <button
                  type="button"
                  onClick={handleCopyResult}
                  className="px-4 py-2 rounded-full border border-white/[0.14] bg-[#141416] hover:border-white/[0.3] text-[12px] font-medium text-white inline-flex items-center gap-1.5 transition-colors"
                >
                  {copiedResult ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-400" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      Share result
                    </>
                  )}
                </button>
              </div>

              <div className="space-y-1.5">
                <p className="text-[11px] uppercase tracking-widest text-neutral-500 font-semibold">
                  Zimbabwe EDLIZ First-Line Management
                </p>
                <p className="text-[14px] text-neutral-200 leading-relaxed">
                  {round.edlizManagement}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <Link
                  href="/medicines"
                  className="px-4 py-2.5 rounded-full bg-[#141416] border border-white/[0.12] text-[12px] font-medium text-white hover:border-white/[0.28] transition-colors inline-flex items-center gap-1.5"
                >
                  {round.edlizLinkLabel}
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
                <button
                  type="button"
                  onClick={() => resetRound((roundIndex + 1) % DAILY_CASE_ROUNDS.length)}
                  className="px-5 py-2.5 rounded-full bg-red-600 hover:bg-red-700 text-[12px] font-semibold text-white transition-colors inline-flex items-center gap-1.5"
                >
                  Next case
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => resetRound(roundIndex)}
                  className="px-3.5 py-2.5 rounded-full border border-white/[0.08] text-[12px] text-neutral-400 hover:text-white inline-flex items-center gap-1.5"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  Replay
                </button>
              </div>
            </div>
          )}

          {/* Collapsible How to play */}
          <div className="border-t border-white/[0.08] pt-3">
            <button
              type="button"
              onClick={() => setHowToPlayOpen((o) => !o)}
              className="w-full py-2.5 flex items-center justify-between text-[13px] text-neutral-400 hover:text-white transition-colors"
            >
              <span>How to play</span>
              <ChevronDown
                className={`w-4 h-4 transition-transform ${howToPlayOpen ? "rotate-180" : ""}`}
              />
            </button>

            {howToPlayOpen && (
              <div className="pb-4 pt-1 space-y-2 text-[13px] text-neutral-400 leading-relaxed">
                <p>
                  1. Read Clue 1 carefully and type your working diagnosis in the search box.
                </p>
                <p>
                  2. You have 6 guesses. Each incorrect guess reveals the next clinical clue
                  (history, examination, bedside labs, and confirmatory findings).
                </p>
                <p>
                  3. Once solved, review the Zimbabwe EDLIZ first-line management protocol and
                  jump directly into Medliz for dosing.
                </p>
              </div>
            )}
          </div>
        </div>
      )}

      {/* ── CLINICAL CONNECTIONS GAME ───────────────────────────── */}
      {activeTab === "connections" && (
        <div className="max-w-3xl mx-auto space-y-6 pt-2">
          <div className="flex items-start justify-between gap-4">
            <div className="space-y-1.5">
              <h1 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-white">
                connections
              </h1>
              <p className="text-[13px] text-neutral-400">
                Puzzle {puzzle.puzzleNumber} · Group 4 related clinical concepts into 4
                categories.
              </p>
            </div>

            <button
              type="button"
              onClick={() =>
                setConnIndex((i) => (i + 1) % CLINICAL_CONNECTIONS_PUZZLES.length)
              }
              className="px-4 py-2 rounded-full border border-white/[0.1] bg-[#0C0C0D] text-[12px] text-neutral-300 hover:text-white hover:border-white/[0.25] transition-colors"
            >
              Switch puzzle
            </button>
          </div>

          {/* Solved Category Rows */}
          <div className="space-y-2">
            {puzzle.groups
              .filter((g) => solvedGroups.includes(g.level))
              .map((g) => (
                <div
                  key={g.category}
                  className="p-4 rounded-xl border border-emerald-500/40 bg-emerald-500/10 text-center space-y-1"
                >
                  <p className="text-[12px] uppercase tracking-wider font-semibold text-emerald-400">
                    {g.category}
                  </p>
                  <p className="text-[13px] text-white font-medium">
                    {g.items.join("  ·  ")}
                  </p>
                </div>
              ))}
          </div>

          {/* 4x4 Tile Grid */}
          {tiles.length > 0 && (
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
              {tiles.map((item) => {
                const isSelected = selectedTiles.includes(item)
                return (
                  <button
                    key={item}
                    type="button"
                    onClick={() => toggleTile(item)}
                    className={`min-h-[68px] p-3 rounded-xl border text-[13px] font-medium text-center transition-colors ${
                      isSelected
                        ? "bg-white text-black border-white"
                        : "bg-[#0C0C0D] text-neutral-200 border-white/[0.08] hover:border-white/[0.25]"
                    }`}
                  >
                    {item}
                  </button>
                )
              })}
            </div>
          )}

          {connMessage && (
            <p className="text-[13px] text-center text-neutral-300">{connMessage}</p>
          )}

          <div className="flex flex-wrap items-center justify-between gap-4 pt-2 border-t border-white/[0.08]">
            <div className="flex items-center gap-2 text-[13px] text-neutral-400">
              <span>Mistakes left:</span>
              <div className="flex items-center gap-1.5">
                {[0, 1, 2, 3].map((dot) => (
                  <span
                    key={dot}
                    className={`w-2.5 h-2.5 rounded-full ${
                      dot < mistakesLeft ? "bg-red-600" : "bg-white/[0.1]"
                    }`}
                  />
                ))}
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setTiles((prev) => [...prev].sort(() => Math.random() - 0.5))}
                disabled={tiles.length === 0}
                className="px-4 py-2 rounded-full border border-white/[0.1] bg-[#0C0C0D] text-[12px] text-neutral-300 hover:text-white disabled:opacity-40 inline-flex items-center gap-1.5 min-h-[40px]"
              >
                <Shuffle className="w-3.5 h-3.5" />
                Shuffle
              </button>
              <button
                type="button"
                onClick={() => setSelectedTiles([])}
                disabled={selectedTiles.length === 0}
                className="px-4 py-2 rounded-full border border-white/[0.1] bg-[#0C0C0D] text-[12px] text-neutral-300 hover:text-white disabled:opacity-40 min-h-[40px]"
              >
                Deselect
              </button>
              <button
                type="button"
                onClick={submitConnection}
                disabled={selectedTiles.length !== 4 || mistakesLeft === 0}
                className="px-5 py-2 rounded-full bg-white text-black hover:bg-neutral-200 disabled:bg-[#141416] disabled:text-neutral-500 text-[12px] font-semibold transition-colors min-h-[40px]"
              >
                Submit
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
