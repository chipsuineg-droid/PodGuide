"use client"
import { useEffect, useState } from "react"
import { createClient } from "@/lib/supabase/client"
import Link from "next/link"
import { QUESTION_STATS } from "@/lib/data/question-stats.generated"
import {
  Brain, Layers, Stethoscope, Trophy, ChevronRight,
  Loader2, Target, TrendingUp, CheckCircle, History, ArrowUpRight
} from "lucide-react"

export default function PractisePage() {
  const supabase = createClient()
  const [stats, setStats] = useState({
    flashcardDecks: 0,
    totalSessions: 0,
    totalQuestionsAnswered: 0,
    totalCorrect: 0,
  })
  const [recentSessions, setRecentSessions] = useState<any[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const load = async () => {
      const { data: { user } } = await supabase.auth.getUser()
      if (!user) { setLoading(false); return }

      const [deckResult, sessionResult] = await Promise.all([
        supabase.from("flashcard_decks").select("id", { count: "exact", head: true }).eq("user_id", user.id),
        supabase
          .from("quiz_sessions")
          .select("id, course_name, section, score, question_count, completed_at, course_id")
          .eq("user_id", user.id)
          .eq("is_completed", true)
          .order("completed_at", { ascending: false })
          .limit(10),
      ])

      const sessions = sessionResult.data || []
      const totalQuestionsAnswered = sessions.reduce((s, r) => s + (Number(r.question_count) || 0), 0)
      const totalCorrect = sessions.reduce((s, r) => s + (Number(r.score) || 0), 0)

      setStats({
        flashcardDecks: deckResult.count || 0,
        totalSessions: sessions.length,
        totalQuestionsAnswered,
        totalCorrect,
      })
      setRecentSessions(sessions.slice(0, 5))
      setLoading(false)
    }
    load()
  }, [])

  const accuracy = stats.totalQuestionsAnswered > 0
    ? Math.round((stats.totalCorrect / stats.totalQuestionsAnswered) * 100)
    : 0

  const sections = [
    {
      name: "Question Bank",
      icon: Brain,
      href: "/practise/questions",
      desc: "Exam-style single best answer questions across 13 subjects, filtered by section and difficulty.",
      meta: `${QUESTION_STATS.total.toLocaleString()} questions`,
    },
    {
      name: "Flashcards",
      icon: Layers,
      href: "/practise/flashcards",
      desc: "Active recall cards for rapid review between rotations and lectures.",
      meta: stats.flashcardDecks > 0 ? `${stats.flashcardDecks} decks` : "Starter deck",
    },
    {
      name: "Med OSCE",
      icon: Stethoscope,
      href: "/practise/cases",
      desc: "Structured clinical vignettes, physical examination checklists, and history-taking stations.",
      meta: "Stations active",
    },
    {
      name: "Quiz Arena",
      icon: Trophy,
      href: "/practise/quiz-arena",
      desc: "Timed clinical sprints across core disciplines with campus rankings.",
      meta: "Timed mode",
    },
    {
      name: "Today's Case Round",
      icon: Target,
      href: "/practise/games",
      desc: "Daily rapid diagnostic vignette paired with Zimbabwe EDLIZ management decisions.",
      meta: "Daily game",
    },
  ]

  return (
    <div className="max-w-5xl mx-auto space-y-10 pb-16">
      {/* Header */}
      <header className="space-y-1.5 pt-2">
        <h1 className="text-3xl sm:text-4xl font-display font-semibold tracking-tight text-white">
          Practise
        </h1>
        <p className="text-sm text-zinc-400 max-w-xl">
          Test clinical recall, track accuracy by section, and focus on what needs review.
        </p>
      </header>

      {/* Metrics Strip */}
      {loading ? (
        <div className="flex items-center gap-2.5 text-zinc-500 text-sm py-4">
          <Loader2 size={16} className="animate-spin text-brand" />
          <span>Loading your progress…</span>
        </div>
      ) : (
        <section className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {[
            { label: "Questions Available", value: QUESTION_STATS.total.toLocaleString(), icon: Brain, accent: false },
            { label: "Sessions Completed", value: stats.totalSessions.toLocaleString(), icon: Target, accent: false },
            { label: "Questions Answered", value: stats.totalQuestionsAnswered.toLocaleString(), icon: CheckCircle, accent: false },
            {
              label: "Overall Accuracy",
              value: stats.totalQuestionsAnswered > 0 ? `${accuracy}%` : "—",
              icon: TrendingUp,
              accent: true,
            },
          ].map((m) => (
            <div
              key={m.label}
              className="bg-[#0C0C0D] border border-white/[0.08] rounded-2xl p-5 space-y-3"
            >
              <m.icon
                size={16}
                strokeWidth={1.75}
                className={m.accent ? "text-brand" : "text-zinc-500"}
              />
              <div>
                <p className="text-2xl sm:text-3xl font-display font-semibold text-white tabular-nums tracking-tight">
                  {m.value}
                </p>
                <p className="text-xs text-zinc-500 mt-1">{m.label}</p>
              </div>
            </div>
          ))}
        </section>
      )}

      {/* Primary Action Banner */}
      <section className="bg-[#0C0C0D] border border-white/[0.08] rounded-2xl p-6 sm:p-7 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
        <div className="space-y-1.5">
          <p className="text-xs font-semibold uppercase tracking-widest text-brand">
            Daily Practice
          </p>
          <h2 className="text-lg sm:text-xl font-display font-semibold text-white tracking-tight">
            A short session keeps you in rhythm
          </h2>
          <p className="text-sm text-zinc-400">
            Twenty questions is enough. Pick up where you left off.
          </p>
        </div>
        <Link
          href="/practise/questions"
          className="inline-flex items-center justify-center gap-2 bg-brand hover:bg-red-700 text-white text-sm font-semibold px-5 py-3 rounded-xl transition-colors flex-shrink-0"
        >
          <span>Start Session</span>
          <ChevronRight size={16} strokeWidth={2} />
        </Link>
      </section>

      {/* Practice Modes */}
      <section className="space-y-4">
        <h2 className="text-xs font-semibold uppercase tracking-widest text-zinc-500">
          Modes
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          {sections.map((s) => {
            const Icon = s.icon
            return (
              <Link
                key={s.name}
                href={s.href}
                className="bg-[#0C0C0D] border border-white/[0.08] hover:border-white/[0.2] hover:bg-[#111113] rounded-2xl p-6 flex flex-col justify-between gap-5 transition-all group"
              >
                <div className="flex items-start justify-between">
                  <div className="w-10 h-10 rounded-xl bg-white/[0.04] border border-white/[0.08] group-hover:border-brand/40 group-hover:bg-brand/10 flex items-center justify-center text-zinc-300 group-hover:text-brand transition-colors">
                    <Icon size={19} strokeWidth={1.75} />
                  </div>
                  <span className="text-xs text-zinc-500 tabular-nums">{s.meta}</span>
                </div>

                <div className="space-y-1.5">
                  <h3 className="text-base font-display font-semibold text-white group-hover:text-white flex items-center justify-between">
                    <span>{s.name}</span>
                    <ArrowUpRight
                      size={16}
                      strokeWidth={1.75}
                      className="text-zinc-600 group-hover:text-brand transition-colors"
                    />
                  </h3>
                  <p className="text-sm text-zinc-400 leading-relaxed">{s.desc}</p>
                </div>
              </Link>
            )
          })}
        </div>
      </section>

      {/* Recent Activity */}
      {!loading && recentSessions.length > 0 && (
        <section className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-xs font-semibold uppercase tracking-widest text-zinc-500 flex items-center gap-2">
              <History size={14} strokeWidth={1.75} />
              <span>Recent Sessions</span>
            </h2>
            <Link
              href="/practise/questions"
              className="text-xs font-medium text-zinc-400 hover:text-white transition-colors"
            >
              Open Question Bank →
            </Link>
          </div>

          <div className="bg-[#0C0C0D] border border-white/[0.08] rounded-2xl overflow-hidden divide-y divide-white/[0.06]">
            {recentSessions.map((sess: any) => {
              const pct = sess.question_count > 0
                ? Math.round((sess.score / sess.question_count) * 100)
                : 0
              const strong = pct >= 70
              return (
                <div key={sess.id} className="flex items-center justify-between gap-4 px-5 py-4">
                  <div className="min-w-0">
                    <p className="text-sm font-medium text-white truncate">{sess.course_name}</p>
                    <p className="text-xs text-zinc-500 truncate mt-0.5">
                      {sess.section
                        ? sess.section.replace(/-/g, " ").replace(/\b\w/g, (l: string) => l.toUpperCase())
                        : "All Sections"}
                      {" · "}{sess.question_count} questions
                    </p>
                  </div>
                  <div className="text-right flex-shrink-0 tabular-nums">
                    <span className={`text-sm font-semibold ${strong ? "text-white" : "text-brand"}`}>
                      {pct}%
                    </span>
                    <p className="text-xs text-zinc-500 mt-0.5">
                      {sess.score} / {sess.question_count}
                    </p>
                  </div>
                </div>
              )
            })}
          </div>
        </section>
      )}
    </div>
  )
}
