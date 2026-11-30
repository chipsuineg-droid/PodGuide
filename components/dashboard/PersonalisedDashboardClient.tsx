"use client"

import { useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import {
  Course,
  getCourseBySlug,
} from "@/lib/courses-data"
import { CourseSelectionModal } from "@/components/courses/CourseSelectionModal"
import {
  BookOpen,
  Brain,
  Users,
  TrendingUp,
  ShoppingBag,
  Plus,
  Trash2,
  ArrowRight,
  Flame,
  Folder,
  Library,
} from "lucide-react"
import { toast } from "sonner"

interface UserCourseItem {
  id?: string
  course_slug: string
  status: "enrolled" | "in_progress" | "completed" | "archived"
  progress_percentage: number
  completed_modules: number
  last_accessed_at: string
}

interface PersonalisedDashboardClientProps {
  userName: string
  userEmail: string
  userLevel: string
  userProgramme: string
  initialEnrolledSlugs: string[]
  initialUserCourses: UserCourseItem[]
  stats: {
    questionCount: number
    deckCount: number
    accuracy: number
    streak: number
    materialCount: number
  }
}

type EnrolledCourse = Course & {
  progress: number
  completedModules: number
  status: string
}

const pillars = [
  { name: "Learn", icon: BookOpen, href: "/learn", desc: "Notebooks and guides" },
  { name: "Practise", icon: Brain, href: "/practise", desc: "Questions and OSCE" },
  { name: "Library", icon: Library, href: "/library", desc: "Curated study shelves" },
  { name: "Network", icon: Users, href: "/campus", desc: "Campus community" },
  { name: "MedStore", icon: ShoppingBag, href: "/medstore", desc: "Equipment and coats" },
  { name: "Grow", icon: TrendingUp, href: "/grow", desc: "Stats and awards" },
]

function getGreeting(): string {
  const hour = new Date().getHours()
  if (hour < 12) return "Good morning"
  if (hour < 17) return "Good afternoon"
  return "Good evening"
}

export function PersonalisedDashboardClient({
  userName,
  initialEnrolledSlugs = [],
  initialUserCourses = [],
  stats,
}: PersonalisedDashboardClientProps) {
  const router = useRouter()
  const [enrolledSlugs, setEnrolledSlugs] = useState<string[]>(initialEnrolledSlugs)
  const [userCourses, setUserCourses] = useState<UserCourseItem[]>(initialUserCourses)
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [removingSlug, setRemovingSlug] = useState<string | null>(null)
  const [confirmRemoveSlug, setConfirmRemoveSlug] = useState<string | null>(null)

  const enrolledCourses = enrolledSlugs
    .map((slug) => {
      const course = getCourseBySlug(slug)
      if (!course) return null
      const userMeta = userCourses.find((uc) => uc.course_slug === slug)
      return {
        ...course,
        progress: userMeta?.progress_percentage ?? 0,
        completedModules: userMeta?.completed_modules ?? 0,
        status: userMeta?.status ?? "in_progress",
      }
    })
    .filter(Boolean) as EnrolledCourse[]

  const academicCourses = enrolledCourses.filter((c) => c.category === "Academic")
  const selfDevCourses = enrolledCourses.filter((c) => c.category === "Self-Development")

  const handleModalSuccess = (newSlugs: string[]) => {
    setEnrolledSlugs(newSlugs)
    const updatedUserCourses = newSlugs.map((slug) => {
      const existing = userCourses.find((uc) => uc.course_slug === slug)
      return (
        existing || {
          course_slug: slug,
          status: "in_progress" as const,
          progress_percentage: 0,
          completed_modules: 0,
          last_accessed_at: new Date().toISOString(),
        }
      )
    })
    setUserCourses(updatedUserCourses)
    router.refresh()
  }

  const handleRemoveCourse = async (slug: string) => {
    setConfirmRemoveSlug(null)
    setRemovingSlug(slug)
    setEnrolledSlugs((prev) => prev.filter((s) => s !== slug))
    setUserCourses((prev) => prev.filter((uc) => uc.course_slug !== slug))

    try {
      await fetch("/api/courses/remove", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ courseSlug: slug }),
      })
      toast.success("Course removed from dashboard")
      router.refresh()
    } catch {
      toast.error("Could not remove course")
    } finally {
      setRemovingSlug(null)
    }
  }

  const hasCourses = enrolledCourses.length > 0

  const renderCourseCard = (course: EnrolledCourse, showQuickLinks: boolean) => {
    const confirming = confirmRemoveSlug === course.slug
    return (
      <div
        key={course.id}
        className="group bg-[#0C0C0D] hover:bg-[#111113] border border-white/[0.08] hover:border-white/[0.18] rounded-2xl p-4 sm:p-5 flex flex-col justify-between transition-all"
      >
        <div>
          <div className="flex items-center justify-between gap-2 mb-3">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-lg bg-white/[0.04] border border-white/[0.08] flex items-center justify-center text-brand">
                <Folder size={13} strokeWidth={1.75} />
              </div>
              <span className="text-xs text-zinc-500 tabular-nums">
                {course.totalModules} modules
              </span>
            </div>

            {confirming ? (
              <div className="flex items-center gap-1.5">
                <button
                  onClick={() => handleRemoveCourse(course.slug)}
                  disabled={removingSlug === course.slug}
                  className="text-xs font-semibold text-brand hover:text-red-400 px-1.5 py-0.5 rounded bg-brand/10"
                >
                  Remove
                </button>
                <button
                  onClick={() => setConfirmRemoveSlug(null)}
                  className="text-xs text-zinc-500 hover:text-white px-1 py-0.5"
                >
                  Cancel
                </button>
              </div>
            ) : (
              <button
                onClick={() => setConfirmRemoveSlug(course.slug)}
                disabled={removingSlug === course.slug}
                title="Remove from dashboard"
                className="text-zinc-600 hover:text-brand p-1 transition-colors"
              >
                <Trash2 size={13} strokeWidth={1.75} />
              </button>
            )}
          </div>

          <h3 className="text-sm sm:text-base font-display font-semibold text-white line-clamp-1 leading-snug">
            {course.title}
          </h3>
          <p className="text-xs text-zinc-400 mt-1 line-clamp-2 leading-relaxed">
            {course.description}
          </p>
        </div>

        <div className="pt-4 mt-4 border-t border-white/[0.06] space-y-3">
          <div>
            <div className="flex items-center justify-between text-xs text-zinc-500 mb-1.5">
              <span>Progress</span>
              <span className="font-semibold text-white tabular-nums">{course.progress}%</span>
            </div>
            <div className="w-full h-1 bg-white/[0.06] rounded-full overflow-hidden">
              <div
                className="h-full bg-brand rounded-full transition-all duration-300"
                style={{ width: `${course.progress}%` }}
              />
            </div>
          </div>

          {showQuickLinks && (
            <div className="grid grid-cols-2 gap-2">
              <Link
                href={`/practise/questions?course=${encodeURIComponent(course.slug)}`}
                className="py-1.5 px-2.5 bg-white/[0.04] hover:bg-white/[0.08] border border-white/[0.08] text-zinc-300 hover:text-white rounded-lg text-xs font-medium flex items-center justify-center gap-1.5 transition-colors"
                title="Practise MCQs for this course"
              >
                <Brain size={12} strokeWidth={1.75} className="text-brand" />
                <span>MCQs</span>
              </Link>
              <Link
                href={`/library?subject=${encodeURIComponent(course.slug)}`}
                className="py-1.5 px-2.5 bg-white/[0.04] hover:bg-white/[0.08] border border-white/[0.08] text-zinc-300 hover:text-white rounded-lg text-xs font-medium flex items-center justify-center gap-1.5 transition-colors"
                title="Open Library shelf for this course"
              >
                <BookOpen size={12} strokeWidth={1.75} className="text-brand" />
                <span>Library</span>
              </Link>
            </div>
          )}

          <Link
            href={`/module/${course.slug}`}
            className="w-full flex items-center justify-center gap-1.5 py-2 px-3 bg-white/[0.06] hover:bg-brand text-white rounded-xl text-xs font-semibold transition-colors"
          >
            <span>Open Folder</span>
            <ArrowRight size={12} strokeWidth={1.75} />
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="max-w-7xl mx-auto space-y-10 pb-16">
      {/* Header */}
      <header className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-white/[0.08] pb-6 pt-2">
        <div className="space-y-1">
          <p className="text-xs text-zinc-500 font-semibold uppercase tracking-widest">
            {getGreeting()}
          </p>
          <h1 className="text-3xl sm:text-4xl font-display font-semibold text-white tracking-tight break-words">
            {userName}.
          </h1>
          <p className="text-sm text-zinc-400 tabular-nums">
            {hasCourses
              ? `${enrolledCourses.length} ${enrolledCourses.length === 1 ? "course" : "courses"} active (${academicCourses.length} Academic, ${selfDevCourses.length} Self-Development)`
              : "Manage and track your enrolled courses."}
          </p>
        </div>

        <div className="flex items-center gap-3 flex-wrap">
          {stats.streak > 0 && (
            <div className="flex items-center gap-2 bg-[#0C0C0D] border border-white/[0.08] px-3.5 py-2 rounded-xl">
              <Flame size={14} strokeWidth={1.75} className="text-brand" />
              <span className="font-semibold text-white text-xs tabular-nums">
                {stats.streak} day streak
              </span>
            </div>
          )}

          <button
            onClick={() => setIsModalOpen(true)}
            className="flex items-center gap-2 bg-brand hover:bg-red-700 text-white font-semibold text-xs px-4 py-2.5 rounded-xl transition-colors"
          >
            <Plus size={14} strokeWidth={2} />
            <span>{hasCourses ? "Add Courses" : "Select Courses"}</span>
          </button>
        </div>
      </header>

      {/* Empty State or Courses */}
      {!hasCourses ? (
        <div className="bg-[#0C0C0D] border border-white/[0.08] rounded-2xl p-10 sm:p-14 text-center max-w-2xl mx-auto space-y-4">
          <div className="w-12 h-12 rounded-2xl bg-white/[0.04] border border-white/[0.08] flex items-center justify-center mx-auto text-white">
            <BookOpen size={20} strokeWidth={1.75} />
          </div>
          <div className="space-y-1.5">
            <h2 className="text-lg font-display font-semibold text-white">No courses selected</h2>
            <p className="text-sm text-zinc-400 max-w-md mx-auto leading-relaxed">
              Choose the academic subjects and self-development skills you want to track on your dashboard.
            </p>
          </div>
          <div className="pt-2">
            <button
              onClick={() => setIsModalOpen(true)}
              className="px-5 py-2.5 bg-brand hover:bg-red-700 text-white font-semibold text-xs rounded-xl transition-colors inline-flex items-center gap-2"
            >
              <Plus size={15} /> Select Courses
            </button>
          </div>
        </div>
      ) : (
        <div className="space-y-10">
          {/* Academic Courses */}
          <section className="space-y-4">
            <div className="flex items-center justify-between border-b border-white/[0.06] pb-3">
              <div>
                <h2 className="text-base font-display font-semibold text-white">
                  Academic Courses
                </h2>
                <p className="text-xs text-zinc-500 mt-0.5">
                  Core medical and health sciences subjects on your curriculum.
                </p>
              </div>
              <span className="text-xs text-zinc-400 font-medium tabular-nums">
                {academicCourses.length} {academicCourses.length === 1 ? "course" : "courses"}
              </span>
            </div>

            {academicCourses.length === 0 ? (
              <div className="p-6 bg-[#0C0C0D] border border-white/[0.08] rounded-2xl text-center space-y-2">
                <p className="text-sm text-zinc-400">No academic courses selected.</p>
                <button
                  onClick={() => setIsModalOpen(true)}
                  className="text-xs text-brand font-semibold hover:underline inline-flex items-center gap-1"
                >
                  <Plus size={13} /> Add academic courses
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3.5">
                {academicCourses.map((course) => renderCourseCard(course, true))}
              </div>
            )}
          </section>

          {/* Self-Development Courses */}
          <section className="space-y-4">
            <div className="flex items-center justify-between border-b border-white/[0.06] pb-3">
              <div>
                <h2 className="text-base font-display font-semibold text-white">
                  Self-Development
                </h2>
                <p className="text-xs text-zinc-500 mt-0.5">
                  Professional, digital, leadership, and personal growth skills.
                </p>
              </div>
              <span className="text-xs text-zinc-400 font-medium tabular-nums">
                {selfDevCourses.length} {selfDevCourses.length === 1 ? "course" : "courses"}
              </span>
            </div>

            {selfDevCourses.length === 0 ? (
              <div className="p-6 bg-[#0C0C0D] border border-white/[0.08] rounded-2xl text-center space-y-2">
                <p className="text-sm text-zinc-400">No self-development courses selected.</p>
                <button
                  onClick={() => setIsModalOpen(true)}
                  className="text-xs text-brand font-semibold hover:underline inline-flex items-center gap-1"
                >
                  <Plus size={13} /> Add self-development courses
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3.5">
                {selfDevCourses.map((course) => renderCourseCard(course, false))}
              </div>
            )}
          </section>
        </div>
      )}

      {/* Navigation Pillars */}
      <section className="pt-6 border-t border-white/[0.08]">
        <h3 className="text-xs font-semibold text-zinc-500 uppercase tracking-widest mb-4">
          Platform Tools
        </h3>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
          {pillars.map((p) => (
            <Link
              key={p.name}
              href={p.href}
              className="bg-[#0C0C0D] border border-white/[0.08] hover:border-white/[0.18] hover:bg-[#111113] rounded-2xl p-4 flex flex-col gap-2.5 transition-all group"
            >
              <p.icon size={16} strokeWidth={1.75} className="text-zinc-400 group-hover:text-brand transition-colors" />
              <div>
                <p className="font-semibold text-white text-xs">{p.name}</p>
                <p className="text-xs text-zinc-500 hidden sm:block leading-snug mt-0.5">{p.desc}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Course Selection Modal */}
      <CourseSelectionModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        initialSelectedSlugs={enrolledSlugs}
        onSuccess={handleModalSuccess}
      />
    </div>
  )
}
