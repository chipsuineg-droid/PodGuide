"use client"
import { useEffect, useState } from "react"
import { createClient } from "@/lib/supabase/client"
import { Rocket, Target, Trophy, TrendingUp, CheckCircle, ExternalLink, Loader2, Flame, BookOpen, Brain } from "lucide-react"
import Link from "next/link"

type CompletedSession = { score: number | null; question_count: number | null; completed_at: string | null }

const opportunities = [
  {
    title: "Elton John AIDS Foundation: Student Research Grant",
    org: "EJAF Global",
    type: "Research",
    description: "Open to medical students researching HIV/AIDS, sexual health, or infectious disease in sub-Saharan Africa.",
    deadline: "31 Oct 2026",
    url: "https://www.ejaf.com",
    tags: ["HIV", "Research", "Africa"],
  },
  {
    title: "WHO AFRO Internship Programme",
    org: "World Health Organization",
    type: "Internship",
    description: "6-month global health internship with the WHO Africa Regional Office. Open to penultimate and final year health science students.",
    deadline: "15 Nov 2026",
    url: "https://www.who.int/careers/internships",
    tags: ["Global Health", "Policy"],
  },
  {
    title: "MSF Field Medicine Online Course",
    org: "Médecins Sans Frontières",
    type: "Course",
    description: "Free online course on humanitarian medicine, field surgery, and emergency response. Certificate upon completion.",
    deadline: "Open enrollment",
    url: "https://www.msf.org/resources/elearning",
    tags: ["Humanitarian", "Emergency", "Free"],
  },
  {
    title: "Commonwealth Medical Fellowship",
    org: "Commonwealth Scholarship Commission",
    type: "Fellowship",
    description: "Funded fellowship for final-year and postgraduate students to train at a Commonwealth institution for 6–12 months.",
    deadline: "28 Feb 2027",
    url: "https://www.hcuk.ac.uk/csc",
    tags: ["Fellowship", "Funded", "Training"],
  },
  {
    title: "Google.org Health Innovation Award",
    org: "Google.org",
    type: "Award",
    description: "For student-led health tech projects addressing healthcare access gaps in low- and middle-income countries.",
    deadline: "1 Dec 2026",
    url: "https://www.google.org",
    tags: ["HealthTech", "Innovation", "Award"],
  },
]

/** Hide listings whose deadline has passed. Non-date deadlines ("Open enrollment") stay. */
const isStillOpen = (deadline: string) => {
  const t = Date.parse(deadline)
  return Number.isNaN(t) || t >= Date.now() - 24 * 60 * 60 * 1000
}

const typeColors: Record<string, string> = {
  Research:   "bg-[#1a1a1a] text-gray-300 border-[#2a2a2a]",
  Internship: "bg-[#1a1a1a] text-gray-300 border-[#2a2a2a]",
  Conference: "bg-[#1a1a1a] text-gray-300 border-[#2a2a2a]",
  Course:     "bg-[#1a1a1a] text-gray-300 border-[#2a2a2a]",
  Fellowship: "bg-brand/10 text-brand border-brand/20",
  Award:      "bg-brand/10 text-brand border-brand/20",
}

export default function GrowPage() {
  const supabase = createClient()
  const [stats, setStats] = useState({ streak: 0, totalQ: 0, correct: 0, sessions: 0 })
  const [loading, setLoading] = useState(true)
  const [filter, setFilter] = useState("All")

  useEffect(() => {
    const load = async () => {
      const { data: { user } } = await supabase.auth.getUser()
      if (!user) { setLoading(false); return }

      // Progress comes from completed Question Bank sessions, the single source of truth.
      const { data } = await supabase
        .from("quiz_sessions")
        .select("score, question_count, completed_at")
        .eq("user_id", user.id)
        .eq("is_completed", true)

      const sessions: CompletedSession[] = data || []
      const totalQ = sessions.reduce((s, r) => s + (Number(r.question_count) || 0), 0)
      const correct = sessions.reduce((s, r) => s + (Number(r.score) || 0), 0)

      // Calculate streak
      const today = new Date()
      let streak = 0
      const dates = new Set(
        sessions.filter(r => r.completed_at).map(r => new Date(r.completed_at as string).toDateString())
      )
      for (let i = 0; i < 30; i++) {
        const d = new Date(today)
        d.setDate(d.getDate() - i)
        if (dates.has(d.toDateString())) streak++
        else if (i > 0) break
      }

      setStats({ streak, totalQ, correct, sessions: sessions.length })
      setLoading(false)
    }
    load()
  }, [])

  const accuracy = stats.totalQ > 0 ? Math.round((stats.correct / stats.totalQ) * 100) : 0
  const openOpportunities = opportunities.filter(o => isStillOpen(o.deadline))
  const types = ["All", ...Array.from(new Set(openOpportunities.map(o => o.type)))]
  const filtered = filter === "All" ? openOpportunities : openOpportunities.filter(o => o.type === filter)

  return (
    <div className="max-w-6xl mx-auto space-y-10 pb-12">
      <header className="space-y-1.5 pt-2">
        <h1 className="text-3xl sm:text-4xl font-display font-semibold tracking-tight text-white">Grow</h1>
        <p className="text-sm text-zinc-400">Track your study progress and explore fellowships, grants, and courses.</p>
      </header>

      {/* Progress Stats */}
      <div>
        <h2 className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-3">Your Progress</h2>
        {loading ? (
          <div className="flex items-center gap-2 text-gray-500 text-sm"><Loader2 size={16} className="animate-spin" /> Loading...</div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {[
              { label: "Study Streak", value: `${stats.streak} days`, icon: Flame, color: "text-brand" },
              { label: "Questions Attempted", value: stats.totalQ, icon: Brain, color: "text-gray-400" },
              { label: "Accuracy", value: `${accuracy}%`, icon: Target, color: "text-gray-400" },
              { label: "Sessions Completed", value: stats.sessions, icon: BookOpen, color: "text-gray-400" },
            ].map(s => (
              <div key={s.label} className="bg-[#0C0C0D] border border-white/[0.08] rounded-2xl p-5 space-y-3">
                <s.icon size={16} strokeWidth={1.75} className={s.color === "text-brand" ? "text-brand" : "text-zinc-500"} />
                <div>
                  <p className="text-2xl sm:text-3xl font-display font-semibold text-white tabular-nums tracking-tight">{s.value}</p>
                  <p className="text-xs text-zinc-500 mt-1">{s.label}</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Achievements */}
      <div>
        <h2 className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-3">Achievements</h2>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {[
            { name: "First Question", Icon: Target, earned: stats.totalQ >= 1, desc: "Answer your first question" },
            { name: "10 Questions", Icon: Brain, earned: stats.totalQ >= 10, desc: "Answer 10 questions" },
            { name: "First Session", Icon: BookOpen, earned: stats.sessions >= 1, desc: "Complete a practice session" },
            { name: "3-Day Streak", Icon: Flame, earned: stats.streak >= 3, desc: "Study 3 days in a row" },
            { name: "50% Accuracy", Icon: TrendingUp, earned: accuracy >= 50 && stats.totalQ >= 5, desc: "Reach 50% accuracy" },
            { name: "Scholar", Icon: Trophy, earned: stats.totalQ >= 100, desc: "Answer 100 questions" },
            { name: "Week Streak", Icon: Rocket, earned: stats.streak >= 7, desc: "Study 7 days in a row" },
            { name: "Top Performer", Icon: CheckCircle, earned: accuracy >= 80 && stats.totalQ >= 20, desc: "80% accuracy over 20 questions" },
          ].map(a => (
            <div key={a.name}
              className={`rounded-2xl p-4 text-center border transition-all ${a.earned ? "bg-[#0C0C0D] border-brand/30" : "bg-[#080809] border-white/[0.05] opacity-45"}`}>
              <div className={`w-10 h-10 mx-auto mb-3 rounded-xl border flex items-center justify-center ${a.earned ? "border-brand/30 bg-brand/10 text-brand" : "border-white/[0.08] bg-white/[0.03] text-zinc-600"}`}>
                <a.Icon size={17} strokeWidth={1.75} />
              </div>
              <p className={`text-xs font-semibold ${a.earned ? "text-white" : "text-zinc-500"}`}>{a.name}</p>
              <p className="text-xs text-zinc-500 mt-0.5 leading-snug">{a.desc}</p>
              {a.earned && <CheckCircle size={12} className="text-brand mx-auto mt-2" />}
            </div>
          ))}
        </div>
      </div>

      {/* Opportunities Board */}
      <div>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
          <h2 className="text-xs font-bold text-gray-500 uppercase tracking-widest flex items-center gap-2">
            <Rocket size={14} className="text-brand" /> Opportunities Board
          </h2>
          <div className="flex gap-2 flex-wrap">
            {types.map(t => (
              <button key={t} onClick={() => setFilter(t)}
                className={`text-xs font-semibold px-3 py-1.5 rounded-full border transition-colors ${filter === t ? "bg-brand text-white border-brand" : "bg-[#111] text-gray-400 border-[#333] hover:text-white"}`}>
                {t}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filtered.map(opp => (
            <div key={opp.title} className="bg-[#0C0C0D] border border-white/[0.08] hover:border-white/[0.18] rounded-2xl p-5 flex flex-col transition-all">
              <div className="flex items-start justify-between mb-3 gap-2">
                <span className={`text-xs uppercase tracking-wider font-semibold px-2.5 py-0.5 rounded-full border ${typeColors[opp.type] || "bg-white/[0.04] text-zinc-400 border-white/[0.08]"}`}>
                  {opp.type}
                </span>
                <div className="flex gap-1.5 flex-wrap justify-end">
                  {opp.tags.map(t => (
                    <span key={t} className="text-xs bg-white/[0.04] text-zinc-400 px-2 py-0.5 rounded-md border border-white/[0.06]">{t}</span>
                  ))}
                </div>
              </div>
              <h3 className="font-display font-semibold text-white text-base leading-snug mb-1">{opp.title}</h3>
              <p className="text-xs text-brand font-medium mb-2">{opp.org}</p>
              <p className="text-xs text-zinc-400 leading-relaxed mb-4 flex-1">{opp.description}</p>
              <div className="flex items-center justify-between pt-3 border-t border-white/[0.06]">
                <p className="text-xs text-zinc-500 tabular-nums">Deadline: <span className="text-zinc-300 font-medium">{opp.deadline}</span></p>
                <a href={opp.url} target="_blank" rel="noopener noreferrer"
                  className="flex items-center gap-1 text-xs font-semibold text-white hover:text-brand transition-colors">
                  Apply <ExternalLink size={12} />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>

    </div>
  )
}