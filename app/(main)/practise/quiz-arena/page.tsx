"use client"
import { useState, useEffect, useRef } from "react"
import {
  Trophy, Clock, Users, Swords, ChevronRight, ArrowLeft,
  CheckCircle, XCircle, RotateCcw, Award, Check, Loader2, Sparkles
} from "lucide-react"
import Link from "next/link"
import { getQuestionsByFilter, MCQQuestion } from "@/lib/data/mcq-bank"
import { createClient } from "@/lib/supabase/client"
import { toast } from "sonner"

interface ArenaChallenge {
  id: string
  title: string
  subject: string
  courseId: string
  timeLimit: number
  questionCount: number
  rewardPoints: number
  description: string
}

interface RealScholar {
  user_id: string
  full_name: string | null
  level: string | null
  programme: string | null
  xp: number
}

const ARENA_CHALLENGES: ArenaChallenge[] = [
  {
    id: "daily-challenge",
    title: "Internal Medicine & Surgery Sprint",
    subject: "Internal Medicine",
    courseId: "internal-medicine",
    timeLimit: 120,
    questionCount: 5,
    rewardPoints: 100,
    description: "5 high-yield clinical scenarios in 2 minutes."
  },
  {
    id: "battle-pharma",
    title: "Pharmacology & Therapeutics Sprint",
    subject: "Pharmacology",
    courseId: "pharmacology",
    timeLimit: 180,
    questionCount: 6,
    rewardPoints: 150,
    description: "Antimicrobials, cardiovascular agents, and autonomic pharmacology."
  },
  {
    id: "league-anatomy",
    title: "Anatomy & Embryology Sprint",
    subject: "Anatomy & Embryology",
    courseId: "anatomy",
    timeLimit: 240,
    questionCount: 8,
    rewardPoints: 250,
    description: "Upper limb, head and neck, and cardiac embryology."
  },
  {
    id: "battle-paeds",
    title: "Paediatrics & Neonatology Sprint",
    subject: "Paediatrics",
    courseId: "paediatrics",
    timeLimit: 150,
    questionCount: 5,
    rewardPoints: 120,
    description: "Neonatal distress, nutrition, and acute paediatric emergencies."
  }
]

export default function QuizArenaPage() {
  const [activeChallenge, setActiveChallenge] = useState<ArenaChallenge | null>(null)
  const [isPlaying, setIsPlaying] = useState(false)
  const [questions, setQuestions] = useState<MCQQuestion[]>([])
  const [currentIndex, setCurrentIndex] = useState(0)
  const [selectedOption, setSelectedOption] = useState<string | null>(null)
  const [revealed, setRevealed] = useState(false)
  const [arenaAnswers, setArenaAnswers] = useState<{ questionId: string; selectedOptionId: string | null }[]>([])
  const [score, setScore] = useState(0)
  const [timeLeft, setTimeLeft] = useState(120)
  const [isFinished, setIsFinished] = useState(false)
  const timerRef = useRef<NodeJS.Timeout | null>(null)

  // Real Database Leaderboard & User State
  const [scholars, setScholars] = useState<RealScholar[]>([])
  const [currentRank, setCurrentRank] = useState<number | null>(null)
  const [currentUserXP, setCurrentUserXP] = useState<number>(0)
  const [currentUserId, setCurrentUserId] = useState<string | null>(null)
  const [loadingLeaderboard, setLoadingLeaderboard] = useState(true)

  // Fetch real students and rankings from Supabase
  useEffect(() => {
    async function loadLeaderboardData() {
      try {
        const supabase = createClient()
        const { data: authData } = await supabase.auth.getUser()
        const user = authData?.user
        if (user) {
          setCurrentUserId(user.id)
        }

        const { data, error } = await supabase
          .from("student_profiles")
          .select("user_id, full_name, level, programme, xp")
          .order("xp", { ascending: false })
          .limit(25)

        if (!error && data) {
          const activeScholars = data.filter(s => (s.xp || 0) > 0)
          setScholars(activeScholars)

          if (user) {
            const userIdx = data.findIndex(s => s.user_id === user.id)
            if (userIdx !== -1) {
              setCurrentRank(userIdx + 1)
              setCurrentUserXP(data[userIdx].xp || 0)
            } else {
              const { data: myProfile } = await supabase
                .from("student_profiles")
                .select("xp")
                .eq("user_id", user.id)
                .maybeSingle()
              if (myProfile) {
                setCurrentUserXP(myProfile.xp || 0)
              }
            }
          }
        }
      } catch (err) {
        console.error("Failed to load real leaderboard:", err)
      } finally {
        setLoadingLeaderboard(false)
      }
    }

    loadLeaderboardData()
  }, [])

  const startChallenge = (challenge: ArenaChallenge) => {
    setActiveChallenge(challenge)
    const fetched = getQuestionsByFilter({
      courseId: challenge.courseId,
      count: challenge.questionCount,
      difficulty: "mixed"
    })
    setQuestions(fetched)
    setCurrentIndex(0)
    setSelectedOption(null)
    setRevealed(false)
    setScore(0)
    setArenaAnswers([])
    setTimeLeft(challenge.timeLimit)
    setIsFinished(false)
    setIsPlaying(true)
  }

  // Timer
  useEffect(() => {
    if (!isPlaying || isFinished) return
    timerRef.current = setInterval(() => {
      setTimeLeft(prev => {
        if (prev <= 1) {
          clearInterval(timerRef.current!)
          handleFinishBattle(score)
          return 0
        }
        return prev - 1
      })
    }, 1000)
    return () => {
      if (timerRef.current) clearInterval(timerRef.current)
    }
  }, [isPlaying, isFinished, score])

  const formatTime = (secs: number) => {
    const m = Math.floor(secs / 60)
    const s = secs % 60
    return `${m}:${s.toString().padStart(2, "0")}`
  }

  const handleSelect = (optId: string) => {
    if (revealed) return
    setSelectedOption(optId)
    setRevealed(true)
    const q = questions[currentIndex]
    if (q) {
      setArenaAnswers(prev => [...prev, { questionId: q.id, selectedOptionId: optId }])
    }
    const opt = q?.options.find(o => o.id === optId)
    if (opt?.is_correct) {
      setScore(s => s + 1)
    }
  }

  const handleNext = () => {
    if (currentIndex + 1 < questions.length) {
      setCurrentIndex(i => i + 1)
      setSelectedOption(null)
      setRevealed(false)
    } else {
      handleFinishBattle(score)
    }
  }

  const handleFinishBattle = async (_finalScore: number) => {
    setIsFinished(true)
    if (timerRef.current) clearInterval(timerRef.current)

    if (activeChallenge && currentUserId && arenaAnswers.length > 0) {
      try {
        const res = await fetch("/api/quiz/complete", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            mode: "arena",
            courseId: activeChallenge.courseId,
            courseName: activeChallenge.title,
            answers: arenaAnswers,
          }),
        })
        const data = await res.json().catch(() => null)
        if (res.ok && data) {
          if (typeof data.totalXp === "number") setCurrentUserXP(data.totalXp)
          if (data.earnedXp > 0) {
            toast.success(`Battle completed! +${data.earnedXp} XP awarded.`)
          }
        }
      } catch {
        // Non-fatal: battle UI remains visible
      }
    }
  }

  // ═══════════════════════════════════════════════════════════
  // ACTIVE BATTLE / FINISHED VIEW
  // ═══════════════════════════════════════════════════════════
  if (isPlaying && activeChallenge) {
    const currentQ = questions[currentIndex]
    const progress = ((currentIndex + 1) / questions.length) * 100
    const earnedPoints = Math.round((score / questions.length) * activeChallenge.rewardPoints)

    return (
      <div className="max-w-2xl mx-auto space-y-6 pb-24">
        {/* Battle Header */}
        <div className="flex items-center justify-between">
          <button
            onClick={() => {
              if (timerRef.current) clearInterval(timerRef.current)
              setIsPlaying(false)
            }}
            className="flex items-center gap-1.5 text-xs text-gray-400 hover:text-white transition-colors bg-[#111] border border-[#222] px-3 py-1.5 rounded-lg"
          >
            <ArrowLeft size={13} /> Leave Battle
          </button>

          <div className="flex items-center gap-2">
            <span className="text-xs font-bold text-gray-400">
              Q{currentIndex + 1}/{questions.length}
            </span>
            <div className={`flex items-center gap-1 text-xs font-bold px-2.5 py-1 rounded-md border ${
              timeLeft < 30 ? "bg-red-950/40 text-brand border-red-900/50" : "bg-[#141414] text-white border-[#242424]"
            }`}>
              <Clock size={12} className={timeLeft < 30 ? "animate-pulse" : ""} />
              {formatTime(timeLeft)}
            </div>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="w-full h-1 bg-[#161616] rounded-full overflow-hidden">
          <div
            className="h-full bg-brand transition-all duration-300"
            style={{ width: `${progress}%` }}
          />
        </div>

        {/* Battle Over Card */}
        {isFinished ? (
          <div className="bg-[#0e0e0e] border border-[#1f1f1f] rounded-2xl p-8 sm:p-10 text-center space-y-6 shadow-2xl">
            <div className="w-16 h-16 rounded-2xl bg-brand/10 border border-brand/20 flex items-center justify-center text-brand mx-auto">
              <Trophy size={32} />
            </div>

            <div className="space-y-2">
              <h2 className="text-2xl font-bold text-white tracking-tight">Challenge Complete</h2>
              <p className="text-xs text-gray-400 max-w-sm mx-auto">
                {activeChallenge.title} · {activeChallenge.subject}
              </p>
            </div>

            <div className="grid grid-cols-3 gap-3 max-w-md mx-auto">
              <div className="bg-[#141414] border border-[#222] rounded-xl p-3.5">
                <span className="text-[10px] text-gray-500 uppercase font-bold block">Score</span>
                <span className="text-lg font-bold text-white">{score} / {questions.length}</span>
              </div>
              <div className="bg-[#141414] border border-[#222] rounded-xl p-3.5">
                <span className="text-[10px] text-gray-500 uppercase font-bold block">Accuracy</span>
                <span className="text-lg font-bold text-brand">
                  {Math.round((score / questions.length) * 100)}%
                </span>
              </div>
              <div className="bg-[#141414] border border-[#222] rounded-xl p-3.5">
                <span className="text-[10px] text-gray-500 uppercase font-bold block">Earned</span>
                <span className="text-lg font-bold text-white">+{earnedPoints} XP</span>
              </div>
            </div>

            <div className="flex gap-3 max-w-sm mx-auto pt-2">
              <button
                onClick={() => startChallenge(activeChallenge)}
                className="flex-1 bg-brand hover:bg-red-700 text-white font-bold py-3 rounded-xl text-xs transition-all flex items-center justify-center gap-2"
              >
                <RotateCcw size={14} /> Play Again
              </button>
              <button
                onClick={() => setIsPlaying(false)}
                className="flex-1 bg-[#141414] border border-[#242424] hover:bg-[#1a1a1a] text-white font-bold py-3 rounded-xl text-xs transition-colors"
              >
                Back to Arena
              </button>
            </div>
          </div>
        ) : (
          /* Active Question Card */
          <div className="bg-[#0e0e0e] border border-[#1f1f1f] rounded-2xl p-6 sm:p-7 space-y-6 shadow-xl">
            <div className="space-y-2">
              <span className="text-[10px] uppercase font-bold tracking-wider text-brand">
                {currentQ.section || activeChallenge.subject}
              </span>
              <h2 className="text-sm sm:text-base font-semibold text-white leading-relaxed">
                {currentQ.stem}
              </h2>
            </div>

            {/* Options List */}
            <div className="space-y-2.5">
              {currentQ.options.map((opt, i) => {
                const isSelected = selectedOption === opt.id
                let stateClass = "bg-[#141414] border-[#222] text-gray-300 hover:border-[#333]"

                if (revealed) {
                  if (opt.is_correct) {
                    stateClass = "bg-brand/10 border-brand text-white font-medium"
                  } else if (isSelected && !opt.is_correct) {
                    stateClass = "bg-red-950/30 border-red-800 text-gray-400"
                  } else {
                    stateClass = "bg-[#111] border-[#1a1a1a] text-gray-600 opacity-50 cursor-default"
                  }
                } else if (isSelected) {
                  stateClass = "bg-[#1a1a1a] border-brand/60 text-white"
                }

                return (
                  <button
                    key={opt.id}
                    onClick={() => handleSelect(opt.id)}
                    disabled={revealed}
                    className={`w-full text-left p-3.5 sm:p-4 rounded-xl border transition-all flex items-start gap-3 disabled:cursor-default ${stateClass}`}
                  >
                    <span className={`w-6 h-6 rounded-lg flex items-center justify-center font-bold text-xs flex-shrink-0 mt-0.5 ${
                      revealed && opt.is_correct
                        ? "bg-brand text-white"
                        : revealed && isSelected && !opt.is_correct
                        ? "bg-red-800 text-white"
                        : "bg-[#1c1c1c] text-gray-400"
                    }`}>
                      {String.fromCharCode(65 + i)}
                    </span>
                    <span className="text-xs sm:text-sm flex-1 leading-normal pt-0.5">
                      {opt.text}
                    </span>
                    {revealed && opt.is_correct && (
                      <CheckCircle size={15} className="text-brand flex-shrink-0 mt-0.5" />
                    )}
                    {revealed && isSelected && !opt.is_correct && (
                      <XCircle size={15} className="text-red-500 flex-shrink-0 mt-0.5" />
                    )}
                  </button>
                )
              })}
            </div>

            {/* Explanation */}
            {revealed && (
              <div className="bg-[#121212] border border-[#222] rounded-xl p-4 space-y-2 animate-in fade-in duration-200">
                <span className="text-[10px] font-bold uppercase tracking-wider text-brand block">
                  Reference & Rationale
                </span>
                <p className="text-xs text-gray-300 leading-relaxed">
                  {currentQ.explanation}
                </p>
                {currentQ.reference && (
                  <p className="text-[10px] text-gray-500 pt-1">
                    {currentQ.reference}
                  </p>
                )}
              </div>
            )}

            {/* Next Button */}
            {revealed && (
              <button
                onClick={handleNext}
                className="w-full bg-brand hover:bg-red-700 text-white font-bold py-3.5 rounded-xl text-xs sm:text-sm transition-all flex items-center justify-center gap-2"
              >
                {currentIndex + 1 >= questions.length ? "View Battle Results" : "Next Question"}
                <ChevronRight size={15} />
              </button>
            )}
          </div>
        )}
      </div>
    )
  }

  // ═══════════════════════════════════════════════════════════
  // ARENA HUB VIEW (Solid dark theme, real leaderboard)
  // ═══════════════════════════════════════════════════════════
  return (
    <div className="w-full space-y-12 pb-24">
      {/* Centered Hero */}
      <section className="pt-8 sm:pt-12 pb-10 border-b border-white/[0.08] text-center space-y-6">
        <h1 className="font-display text-4xl sm:text-5xl lg:text-[56px] font-semibold tracking-[-0.04em] leading-[1.08] text-white">
          Quiz Arena.
        </h1>
        <div className="w-10 h-px bg-white/30 mx-auto" />
        <p className="text-[14px] sm:text-[15px] text-neutral-400 max-w-xl mx-auto leading-relaxed">
          Timed clinical recall sprints across core disciplines, ranked on the live campus XP
          leaderboard.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
          <div className="px-4 py-2 rounded-full border border-white/[0.1] bg-[#0C0C0D] text-[12px] text-neutral-300">
            Rank:{" "}
            <strong className="text-white font-semibold">
              {currentRank ? `#${currentRank}` : currentUserXP > 0 ? "Active" : "Unranked"}
            </strong>
          </div>
          <div className="px-4 py-2 rounded-full border border-white/[0.1] bg-[#0C0C0D] text-[12px] text-neutral-300">
            Campus XP: <strong className="text-red-500 font-semibold">{currentUserXP} XP</strong>
          </div>
          {!currentUserId && (
            <Link
              href="/login?redirect=/practise/quiz-arena"
              className="px-4 py-2 rounded-full bg-white text-black hover:bg-neutral-200 text-[12px] font-semibold transition-colors"
            >
              Sign in to save XP
            </Link>
          )}
        </div>
      </section>

      {/* Timed Recall Sprints */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-xs font-semibold uppercase tracking-widest text-neutral-500">
            Timed Recall Sprints
          </h2>
          <span className="text-xs text-neutral-500">
            Select a subject to start a timed run
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {ARENA_CHALLENGES.map((challenge) => (
            <div
              key={challenge.id}
              className="bg-[#0C0C0D] border border-white/[0.08] hover:border-white/[0.2] rounded-xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 transition-colors"
            >
              <div className="space-y-1.5 flex-1">
                <div className="flex items-center gap-2 text-[11px] text-neutral-500">
                  <span className="px-2.5 py-0.5 rounded-full bg-white/[0.05] border border-white/[0.08] text-neutral-300 font-medium">
                    {challenge.subject}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <Clock size={11} />
                    {challenge.questionCount} Qs · {Math.round(challenge.timeLimit / 60)} min
                  </span>
                </div>

                <h3 className="font-semibold text-white text-[15px]">{challenge.title}</h3>
                <p className="text-[12.5px] text-neutral-400 leading-relaxed">
                  {challenge.description}
                </p>
              </div>

              <button
                type="button"
                onClick={() => startChallenge(challenge)}
                className="px-5 py-2.5 rounded-full bg-red-600 hover:bg-red-700 text-white text-xs font-semibold transition-colors inline-flex items-center justify-center gap-1.5 shrink-0 min-h-[40px]"
              >
                Start Sprint
                <ChevronRight size={14} />
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* Live Campus Leaderboard */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-xs font-semibold uppercase tracking-widest text-neutral-500 flex items-center gap-2">
            <Trophy size={14} className="text-red-500" />
            Campus Leaderboard
          </h2>
          <span className="text-xs text-neutral-500">
            Live student XP rankings
          </span>
        </div>

        <div className="bg-[#0C0C0D] border border-white/[0.08] rounded-xl overflow-hidden">
          {loadingLeaderboard ? (
            <div className="py-12 flex flex-col items-center justify-center space-y-2">
              <Loader2 size={20} className="animate-spin text-red-500" />
              <span className="text-xs text-neutral-500">Loading campus leaderboard...</span>
            </div>
          ) : scholars.length > 0 ? (
            <div className="divide-y divide-white/[0.06]">
              <div className="grid grid-cols-12 px-5 py-3 text-[11px] uppercase tracking-wider text-neutral-500 font-semibold">
                <div className="col-span-2 sm:col-span-1">Rank</div>
                <div className="col-span-7 sm:col-span-6">Scholar</div>
                <div className="hidden sm:block sm:col-span-3">Programme</div>
                <div className="col-span-3 sm:col-span-2 text-right">XP</div>
              </div>

              {scholars.map((scholar, idx) => {
                const isSelf = scholar.user_id === currentUserId
                return (
                  <div
                    key={scholar.user_id}
                    className={`grid grid-cols-12 items-center px-5 py-3.5 text-sm transition-colors ${
                      isSelf ? "bg-white/[0.04]" : "hover:bg-white/[0.02]"
                    }`}
                  >
                    <div
                      className={`col-span-2 sm:col-span-1 font-semibold tabular-nums ${
                        idx === 0
                          ? "text-red-500"
                          : idx < 3
                            ? "text-white"
                            : "text-neutral-500"
                      }`}
                    >
                      #{idx + 1}
                    </div>

                    <div className="col-span-7 sm:col-span-6 flex items-center gap-3 min-w-0">
                      <div className="w-8 h-8 rounded-full bg-[#141416] border border-white/[0.08] flex items-center justify-center text-xs font-semibold text-neutral-200 shrink-0">
                        {(scholar.full_name || "S").charAt(0).toUpperCase()}
                      </div>
                      <div className="min-w-0">
                        <p className="text-[13px] font-medium text-white truncate">
                          {scholar.full_name || "Medical Scholar"}
                          {isSelf && (
                            <span className="ml-2 text-[10px] px-2 py-0.5 rounded-full bg-red-600/15 text-red-400 border border-red-600/30 font-semibold">
                              You
                            </span>
                          )}
                        </p>
                        <p className="text-[11px] text-neutral-500 sm:hidden truncate">
                          {scholar.level || "Student"} · {scholar.programme || "Health Sciences"}
                        </p>
                      </div>
                    </div>

                    <div className="hidden sm:block sm:col-span-3 text-[12px] text-neutral-400 truncate">
                      {scholar.level || "Student"} · {scholar.programme || "Health Sciences"}
                    </div>

                    <div className="col-span-3 sm:col-span-2 text-right text-[13px] font-semibold text-white tabular-nums">
                      {(scholar.xp || 0).toLocaleString()} XP
                    </div>
                  </div>
                )
              })}
            </div>
          ) : (
            <div className="p-8 text-center space-y-2">
              <p className="text-sm font-medium text-white">No ranked scholars yet</p>
              <p className="text-xs text-neutral-500 max-w-md mx-auto leading-relaxed">
                Complete a timed sprint or Q-Bank session while signed in to appear on the live
                campus leaderboard.
              </p>
            </div>
          )}
        </div>
      </section>
    </div>
  )
}
