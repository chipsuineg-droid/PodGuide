"use client"

import { useState, useMemo, Suspense } from "react"
import { useSearchParams } from "next/navigation"
import { Search, Brain, BookOpen, ChevronRight, Pill } from "lucide-react"
import Link from "next/link"
import { QUESTION_STATS } from "@/lib/data/question-stats.generated"
import { MCQ_QUESTION_BANK } from "@/lib/data/mcq-bank"
import { COURSES_CATALOG } from "@/lib/courses-data"
import { EDLIZ_MEDICINES } from "@/lib/data/edliz-medicines"

function SearchContent() {
  const searchParams = useSearchParams()
  const initialQuery = searchParams.get("q") || ""
  const [query, setQuery] = useState(initialQuery)

  const trimmed = query.trim().toLowerCase()

  const sectionMatches = useMemo(() => {
    if (!trimmed) return []
    const out: { courseId: string; courseName: string; sectionId: string; sectionName: string; count: number }[] = []
    for (const [courseId, stat] of Object.entries(QUESTION_STATS.byCourse)) {
      const courseTitle = courseId.replace(/-/g, " ").replace(/\b\w/g, (l) => l.toUpperCase())
      for (const [sectionId, sec] of Object.entries(stat.sections)) {
        if (
          sec.name.toLowerCase().includes(trimmed) ||
          courseTitle.toLowerCase().includes(trimmed)
        ) {
          out.push({
            courseId,
            courseName: courseTitle,
            sectionId,
            sectionName: sec.name,
            count: sec.count,
          })
        }
      }
    }
    return out.slice(0, 8)
  }, [trimmed])

  const questionMatches = useMemo(() => {
    if (!trimmed || trimmed.length < 2) return []
    return MCQ_QUESTION_BANK.filter(
      (q) =>
        q.stem.toLowerCase().includes(trimmed) ||
        q.section.toLowerCase().includes(trimmed) ||
        q.subject.toLowerCase().includes(trimmed)
    ).slice(0, 8)
  }, [trimmed])

  const courseMatches = useMemo(() => {
    if (!trimmed) return []
    return COURSES_CATALOG.filter(
      (c) =>
        c.title.toLowerCase().includes(trimmed) ||
        c.description.toLowerCase().includes(trimmed)
    ).slice(0, 6)
  }, [trimmed])

  const medicineMatches = useMemo(() => {
    if (!trimmed) return []
    return EDLIZ_MEDICINES.filter(
      (m) =>
        m.name.toLowerCase().includes(trimmed) ||
        m.edlizSection.toLowerCase().includes(trimmed) ||
        m.indications.some((ind) => ind.toLowerCase().includes(trimmed))
    ).slice(0, 6)
  }, [trimmed])

  const totalHits =
    sectionMatches.length +
    questionMatches.length +
    courseMatches.length +
    medicineMatches.length

  return (
    <div className="max-w-3xl mx-auto space-y-8 pb-16 pt-2">
      <header className="space-y-1.5">
        <h1 className="text-3xl sm:text-4xl font-display font-semibold tracking-tight text-white">
          Search
        </h1>
        <p className="text-sm text-zinc-400">
          Search across question bank sections, clinical vignettes, and courses.
        </p>
      </header>

      {/* Bottom-ruled search input matching iatroX */}
      <div className="flex items-center gap-3 border-b-[1.5px] border-white/20 focus-within:border-brand pb-3 transition-colors">
        <Search className="text-zinc-500 flex-shrink-0" size={18} strokeWidth={1.75} />
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          autoFocus
          placeholder="Search a clinical topic, anatomy region, or drug..."
          className="flex-1 bg-transparent text-white text-base placeholder:text-zinc-500 outline-none"
        />
      </div>

      {trimmed && (
        <div className="space-y-8">
          {totalHits === 0 && (
            <div className="bg-[#0C0C0D] border border-white/[0.08] rounded-[20px] p-10 text-center space-y-2">
              <p className="text-sm font-medium text-white">No matches for &ldquo;{query}&rdquo;</p>
              <p className="text-xs text-zinc-500">
                Try a broader clinical term or browse the Question Bank directly.
              </p>
            </div>
          )}

          {medicineMatches.length > 0 && (
            <section className="space-y-3">
              <h2 className="text-xs font-semibold uppercase tracking-widest text-zinc-500 flex items-center gap-2">
                <Pill size={13} className="text-brand" />
                <span>Medliz (Zimbabwe EDLIZ)</span>
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {medicineMatches.map((m) => (
                  <Link
                    key={m.id}
                    href="/medicines"
                    className="bg-[#0C0C0D] border border-white/[0.08] hover:border-white/[0.2] rounded-[14px] p-4 flex items-center justify-between gap-3 transition-colors group"
                  >
                    <div className="min-w-0">
                      <p className="text-sm font-medium text-white truncate">{m.name}</p>
                      <p className="text-xs text-zinc-500 mt-0.5 truncate">
                        {m.category} · VEN {m.ven} · Level {m.level}
                      </p>
                    </div>
                    <ChevronRight size={15} className="text-zinc-600 group-hover:text-brand flex-shrink-0" />
                  </Link>
                ))}
              </div>
            </section>
          )}

          {sectionMatches.length > 0 && (
            <section className="space-y-3">
              <h2 className="text-xs font-semibold uppercase tracking-widest text-zinc-500">
                Question Bank Sections
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {sectionMatches.map((m) => (
                  <Link
                    key={`${m.courseId}-${m.sectionId}`}
                    href={`/practise/questions?course=${encodeURIComponent(m.courseId)}&section=${encodeURIComponent(m.sectionId)}`}
                    className="bg-[#0C0C0D] border border-white/[0.08] hover:border-white/[0.2] rounded-[14px] p-4 flex items-center justify-between gap-3 transition-colors group"
                  >
                    <div className="min-w-0">
                      <p className="text-sm font-medium text-white truncate">{m.sectionName}</p>
                      <p className="text-xs text-zinc-500 mt-0.5 tabular-nums">
                        {m.courseName} · {m.count} questions
                      </p>
                    </div>
                    <ChevronRight size={15} className="text-zinc-600 group-hover:text-brand flex-shrink-0" />
                  </Link>
                ))}
              </div>
            </section>
          )}

          {questionMatches.length > 0 && (
            <section className="space-y-3">
              <h2 className="text-xs font-semibold uppercase tracking-widest text-zinc-500 flex items-center gap-2">
                <Brain size={13} className="text-brand" />
                <span>Matching Questions</span>
              </h2>
              <div className="bg-[#0C0C0D] border border-white/[0.08] rounded-[20px] divide-y divide-white/[0.06] overflow-hidden">
                {questionMatches.map((q) => (
                  <Link
                    key={q.id}
                    href={`/practise/questions?course=${encodeURIComponent(q.subject.toLowerCase().replace(/ & /g, "-").replace(/\s+/g, "-"))}`}
                    className="block px-5 py-4 hover:bg-white/[0.03] transition-colors"
                  >
                    <p className="text-xs font-medium text-brand mb-1">
                      {q.subject} · {q.section}
                    </p>
                    <p className="text-sm text-zinc-200 line-clamp-2 leading-relaxed">{q.stem}</p>
                  </Link>
                ))}
              </div>
            </section>
          )}

          {courseMatches.length > 0 && (
            <section className="space-y-3">
              <h2 className="text-xs font-semibold uppercase tracking-widest text-zinc-500 flex items-center gap-2">
                <BookOpen size={13} />
                <span>Curriculum Courses</span>
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {courseMatches.map((c) => (
                  <Link
                    key={c.id}
                    href={`/library?subject=${encodeURIComponent(c.slug)}`}
                    className="bg-[#0C0C0D] border border-white/[0.08] hover:border-white/[0.2] rounded-[14px] p-4 flex items-center justify-between gap-3 transition-colors group"
                  >
                    <div className="min-w-0">
                      <p className="text-sm font-medium text-white truncate">{c.title}</p>
                      <p className="text-xs text-zinc-500 mt-0.5 truncate">{c.description}</p>
                    </div>
                    <ChevronRight size={15} className="text-zinc-600 group-hover:text-brand flex-shrink-0" />
                  </Link>
                ))}
              </div>
            </section>
          )}
        </div>
      )}
    </div>
  )
}

export default function SearchPage() {
  return (
    <Suspense fallback={<div className="max-w-3xl mx-auto py-12 text-sm text-zinc-500">Loading search...</div>}>
      <SearchContent />
    </Suspense>
  )
}
