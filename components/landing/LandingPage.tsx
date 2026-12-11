"use client"

import { useState, useEffect, useRef } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import {
  ArrowUp,
  ChevronDown,
  ChevronRight,
  Menu,
  X,
  BookOpen,
  Brain,
  Stethoscope,
  Trophy,
  Layers,
} from "lucide-react"
import { PodGuideLogo } from "@/components/shared/PodGuideLogo"
import { MobileAppCtaSection } from "@/components/landing/MobileAppCtaSection"

const EXAMPLE_QUERIES = [
  "Brachial plexus roots, trunks, and Erb-Duchenne palsy",
  "First-line management of acute severe asthma",
  "Nephritic vs nephrotic syndrome hallmarks",
  "Loop vs thiazide diuretics mechanism and side effects",
]

const QBANK_PREVIEW = [
  { id: "internal-medicine", name: "Internal Medicine", tag: "Clinical" },
  { id: "surgery", name: "Surgery", tag: "Clinical" },
  { id: "paediatrics", name: "Paediatrics", tag: "Clinical" },
  { id: "obstetrics-gynaecology", name: "Obs & Gynae", tag: "Clinical" },
  { id: "anatomy", name: "Anatomy", tag: "Pre-Clinical" },
  { id: "pharmacology", name: "Pharmacology", tag: "Therapeutics" },
]

const PROGRAMMES = [
  { name: "Medicine & Surgery", code: "MBChB / BDS", desc: "Pre-clinical sciences through final clinical rotations and OSCEs." },
  { name: "Biomedical Sciences", code: "BMS", desc: "Anatomy, physiology, histology, biochemistry, and pathology." },
  { name: "Pharmacy", code: "BPharm", desc: "Clinical pharmacology, pharmacokinetics, toxicology, and therapeutics." },
  { name: "Nursing & Midwifery", code: "BScN", desc: "Medical-surgical nursing, paediatric care, and maternal health." },
  { name: "Veterinary Science", code: "BVSc", desc: "Comparative anatomy, veterinary medicine, pathology, and surgery." },
]

export function LandingPage({ isLoggedIn = false }: { isLoggedIn?: boolean }) {
  const router = useRouter()
  const [query, setQuery] = useState("")
  const [scrolled, setScrolled] = useState(false)
  const [showExamples, setShowExamples] = useState(false)
  const [openMenu, setOpenMenu] = useState<"qbanks" | "games" | null>(null)
  const [moreOpen, setMoreOpen] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const navRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  useEffect(() => {
    const onClickOutside = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setOpenMenu(null)
      }
    }
    document.addEventListener("mousedown", onClickOutside)
    return () => document.removeEventListener("mousedown", onClickOutside)
  }, [])

  const handleSearch = (text?: string) => {
    const q = (text ?? query).trim()
    if (!q) return
    router.push(`/search?q=${encodeURIComponent(q)}`)
  }

  return (
    <div className="min-h-screen bg-black text-white flex flex-col selection:bg-brand selection:text-white">
      {/* Top Navigation */}
      <header
        ref={navRef}
        className={`fixed top-0 left-0 right-0 z-[100] transition-colors duration-200 border-b ${
          scrolled
            ? "bg-black/90 backdrop-blur-md border-white/[0.1]"
            : "bg-black border-white/[0.06]"
        }`}
      >
        <div className="w-full h-[68px] px-4 sm:px-6 lg:px-10 flex items-center justify-between gap-4">
          {/* Wordmark */}
          <Link href="/" className="flex items-center flex-shrink-0 min-h-[44px]" aria-label="PodGuide Home">
            <PodGuideLogo />
          </Link>

          {/* Desktop Center Nav (opens directly without forced login) */}
          <nav className="hidden lg:flex items-center gap-6 text-[14px]">
            <Link
              href="/brainstorm"
              className="text-zinc-400 hover:text-white hover:underline underline-offset-4 transition-colors"
            >
              brainstorm
            </Link>

            {isLoggedIn && (
              <Link
                href="/learn"
                className="text-zinc-400 hover:text-white hover:underline underline-offset-4 transition-colors"
              >
                notebooks
              </Link>
            )}

            {/* Q-Banks Pill + Popover */}
            <div
              className="relative"
              onMouseEnter={() => setOpenMenu("qbanks")}
              onMouseLeave={() => setOpenMenu((cur) => (cur === "qbanks" ? null : cur))}
            >
              <button
                type="button"
                onClick={() => setOpenMenu(openMenu === "qbanks" ? null : "qbanks")}
                className="iatrox-btn-metal rounded-full px-4 min-h-[38px] inline-flex items-center gap-1.5 text-[13.5px] font-medium text-white"
              >
                <span>q-banks</span>
                <ChevronDown size={14} className={`text-zinc-400 transition-transform ${openMenu === "qbanks" ? "rotate-180" : ""}`} />
              </button>

              {openMenu === "qbanks" && (
                <div className="absolute left-1/2 -translate-x-1/2 top-full pt-3 z-[110]">
                  <div className="w-[460px] iatrox-surface rounded-[20px] p-5 space-y-4 shadow-2xl shadow-black">
                  <div className="flex items-center justify-between border-b border-white/[0.08] pb-3">
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-zinc-400">
                        Curriculum Question Bank
                      </p>
                      <p className="text-xs text-zinc-500 mt-0.5 tabular-nums">
                        10,000+ SBA questions across 50+ subjects
                      </p>
                    </div>
                    <Link
                      href="/practise/questions"
                      onClick={() => setOpenMenu(null)}
                      className="text-xs font-semibold text-brand hover:underline"
                    >
                      Open all
                    </Link>
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    {QBANK_PREVIEW.map((c) => (
                      <Link
                        key={c.id}
                        href={`/practise/questions?course=${c.id}`}
                        onClick={() => setOpenMenu(null)}
                        className="p-3 rounded-[14px] bg-white/[0.03] hover:bg-white/[0.07] border border-white/[0.07] flex items-center justify-between transition-colors"
                      >
                        <span className="text-xs font-medium text-white truncate">{c.name}</span>
                        <span className="text-[11px] text-zinc-500 ml-2">{c.tag}</span>
                      </Link>
                    ))}
                  </div>
                  </div>
                </div>
              )}
            </div>

            <Link
              href="/medicines"
              className="text-zinc-400 hover:text-white hover:underline underline-offset-4 transition-colors"
            >
              medliz
            </Link>

            <Link
              href="/library"
              className="text-zinc-400 hover:text-white hover:underline underline-offset-4 transition-colors"
            >
              library
            </Link>

            <Link
              href="/practise/cases"
              className="text-zinc-400 hover:text-white hover:underline underline-offset-4 transition-colors inline-flex items-center gap-1.5"
            >
              <span>simulations</span>
              <span className="text-[11px] font-medium px-2 py-0.5 rounded-full bg-white/[0.06] text-zinc-300 border border-white/[0.08]">
                osce
              </span>
            </Link>

            <Link
              href="/medstore"
              className="text-zinc-400 hover:text-white hover:underline underline-offset-4 transition-colors"
            >
              medstore
            </Link>

            {/* Daily Games Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setOpenMenu("games")}
              onMouseLeave={() => setOpenMenu((cur) => (cur === "games" ? null : cur))}
            >
              <button
                type="button"
                onClick={() => setOpenMenu(openMenu === "games" ? null : "games")}
                className="text-zinc-400 hover:text-white inline-flex items-center gap-1 transition-colors py-2"
              >
                <span>daily games</span>
                <ChevronDown size={14} className={`transition-transform ${openMenu === "games" ? "rotate-180" : ""}`} />
              </button>

              {openMenu === "games" && (
                <div className="absolute left-0 top-full pt-2 z-[110]">
                  <div className="w-64 iatrox-surface rounded-[20px] p-2.5 space-y-1 shadow-2xl shadow-black">
                    {[
                      { title: "Rounds", desc: "6-clue clinical diagnosis deduction", href: "/practise/games", Icon: Stethoscope },
                      { title: "Connections", desc: "4x4 clinical term grouping", href: "/practise/games?tab=connections", Icon: Layers },
                      { title: "Quiz Arena", desc: "Timed recall sprints & leaderboard", href: "/practise/quiz-arena", Icon: Trophy },
                      { title: "Question Bank", desc: "Filter by section and difficulty", href: "/practise/questions", Icon: Brain },
                    ].map((item) => (
                      <Link
                        key={item.title}
                        href={item.href}
                        onClick={() => setOpenMenu(null)}
                        className="flex items-start gap-3 p-2.5 rounded-[14px] hover:bg-white/[0.06] transition-colors"
                      >
                        <item.Icon size={16} strokeWidth={1.75} className="text-brand mt-0.5 flex-shrink-0" />
                        <div>
                          <p className="text-xs font-semibold text-white">{item.title}</p>
                          <p className="text-xs text-zinc-500">{item.desc}</p>
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <button
              type="button"
              onClick={() => setMoreOpen((prev) => !prev)}
              aria-expanded={moreOpen}
              className="text-zinc-400 hover:text-white inline-flex items-center gap-1 transition-colors py-2"
            >
              <span>more</span>
              <ChevronDown size={14} className={`transition-transform ${moreOpen ? "rotate-180" : ""}`} />
            </button>
          </nav>

          {/* Right Auth / CTA */}
          <div className="hidden lg:flex items-center gap-3">
            {isLoggedIn ? (
              <Link
                href="/dashboard"
                className="bg-brand hover:bg-red-700 text-white text-xs font-semibold px-5 min-h-[42px] rounded-full inline-flex items-center gap-1.5 transition-colors"
              >
                <span>dashboard</span>
                <ChevronRight size={14} />
              </Link>
            ) : (
              <>
                <Link
                  href="/login"
                  className="text-sm font-medium text-zinc-400 hover:text-white px-3 min-h-[44px] inline-flex items-center transition-colors"
                >
                  log in
                </Link>
                <Link
                  href="/register"
                  className="iatrox-btn-metal text-white text-xs font-semibold px-5 min-h-[42px] rounded-full inline-flex items-center"
                >
                  sign up
                </Link>
              </>
            )}
          </div>

          {/* Mobile Menu Trigger */}
          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
            className="lg:hidden min-w-[44px] min-h-[44px] flex items-center justify-center rounded-full bg-white/[0.06] border border-white/[0.08] text-white"
          >
            {mobileOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>

        {moreOpen && (
          <div className="hidden lg:block border-t border-white/[0.08] bg-[#0C0C0D]">
            <div className="w-full px-4 sm:px-6 lg:px-10 h-12 flex items-center justify-between gap-4">
              <div className="w-6" aria-hidden="true" />
              <nav className="flex items-center justify-center gap-2 text-[13px]" aria-label="Secondary navigation">
                <Link
                  href="/campus"
                  className="px-3 py-1.5 rounded-md text-zinc-400 hover:text-white hover:bg-white/[0.04] transition-colors"
                >
                  campus network
                </Link>
                <Link
                  href="/grow"
                  className="px-3 py-1.5 rounded-md text-zinc-400 hover:text-white hover:bg-white/[0.04] transition-colors"
                >
                  grow
                </Link>
                <Link
                  href="/create"
                  className="px-3 py-1.5 rounded-md text-zinc-400 hover:text-white hover:bg-white/[0.04] transition-colors"
                >
                  create
                </Link>
                <Link
                  href="/mentor"
                  className="px-3 py-1.5 rounded-md text-zinc-400 hover:text-white hover:bg-white/[0.04] transition-colors inline-flex items-center gap-1.5"
                >
                  <span>mentor</span>
                  <span className="text-[10px] uppercase tracking-wider text-zinc-500">soon</span>
                </Link>
              </nav>

              <button
                type="button"
                onClick={() => setMoreOpen(false)}
                className="text-zinc-500 hover:text-white p-1.5 rounded-md transition-colors"
                aria-label="Close secondary bar"
              >
                <X size={14} />
              </button>
            </div>
          </div>
        )}

        {/* Mobile Full-Screen Menu */}
        {mobileOpen && (
          <div className="lg:hidden bg-black/95 backdrop-blur-xl border-t border-white/[0.08] px-5 py-6 space-y-2.5">
            {[
              { label: "Brainstorm", href: "/brainstorm" },
              { label: "Medliz (EDLIZ)", href: "/medicines" },
              { label: "Question Bank", href: "/practise/questions" },
              { label: "Digital Library", href: "/library" },
              { label: "Simulations (OSCE)", href: "/practise/cases" },
              { label: "Rounds & Connections", href: "/practise/games" },
              { label: "Quiz Arena", href: "/practise/quiz-arena" },
              { label: "MedStore", href: "/medstore" },
            ].map((item) => (
              <Link
                key={item.label}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="flex items-center justify-between min-h-[44px] px-3 rounded-[14px] text-sm text-zinc-200 hover:bg-white/[0.06]"
              >
                <span>{item.label}</span>
                <ChevronRight size={15} className="text-zinc-600" />
              </Link>
            ))}
            <div className="pt-3 border-t border-white/[0.08] flex gap-3">
              {isLoggedIn ? (
                <Link
                  href="/dashboard"
                  onClick={() => setMobileOpen(false)}
                  className="flex-1 bg-brand text-white text-sm font-semibold min-h-[44px] rounded-full flex items-center justify-center"
                >
                  Open Dashboard
                </Link>
              ) : (
                <>
                  <Link
                    href="/login"
                    onClick={() => setMobileOpen(false)}
                    className="flex-1 bg-white/[0.06] border border-white/[0.1] text-white text-sm font-medium min-h-[44px] rounded-full flex items-center justify-center"
                  >
                    Log in
                  </Link>
                  <Link
                    href="/register"
                    onClick={() => setMobileOpen(false)}
                    className="flex-1 bg-brand text-white text-sm font-semibold min-h-[44px] rounded-full flex items-center justify-center"
                  >
                    Sign up
                  </Link>
                </>
              )}
            </div>
          </div>
        )}
      </header>

      {/* Hero Workspace */}
      <main className="flex-1 pt-[68px]">
        <section className="min-h-[calc(100dvh-68px)] flex flex-col items-center justify-center px-5 py-12 sm:py-16">
          <div className="w-full max-w-[760px] mx-auto text-center space-y-7 sm:space-y-8">
            <div className="space-y-4">
              <h1 className="text-[36px] sm:text-[44px] leading-[1.15] tracking-[-0.04em] text-zinc-300 font-light">
                ask <strong className="font-semibold text-white">podguide</strong>
              </h1>
              <div className="w-12 h-px bg-white/20 mx-auto" />
              <p className="text-sm text-zinc-400 max-w-md mx-auto">
                Your digital campus for medical and health sciences. Explore clinical cases, library shelves, and exam questions right away.
              </p>
            </div>

            {/* Bottom-Ruled Minimal Search Bar */}
            <form
              onSubmit={(e) => {
                e.preventDefault()
                handleSearch()
              }}
              className="max-w-[580px] mx-auto w-full"
            >
              <div className="flex items-center gap-3 border-b-[1.5px] border-white/25 focus-within:border-brand pb-3 transition-colors">
                <input
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search a subject, topic, or exam..."
                  className="flex-1 bg-transparent text-white text-base placeholder:text-zinc-500 outline-none px-1"
                />
                <button
                  type="submit"
                  disabled={!query.trim()}
                  aria-label="Search"
                  className="w-11 h-11 rounded-full bg-brand hover:bg-red-700 disabled:bg-white/[0.08] disabled:text-zinc-600 text-white flex items-center justify-center transition-colors flex-shrink-0"
                >
                  <ArrowUp size={18} strokeWidth={2} />
                </button>
              </div>
            </form>

            {/* 2 Compact Practice Shortcut Cards */}
            <div className="max-w-[600px] mx-auto grid grid-cols-1 sm:grid-cols-2 gap-3 text-left">
              <Link
                href="/brainstorm"
                className="iatrox-surface rounded-[14px] p-4 hover:border-white/[0.2] transition-colors group flex items-center justify-between gap-3"
              >
                <div className="min-w-0">
                  <p className="text-xs font-medium text-brand">brainstorm</p>
                  <p className="text-sm font-semibold text-white mt-0.5">Case Reasoning</p>
                  <p className="text-xs text-zinc-500 mt-0.5 truncate">Structure differentials and red flags</p>
                </div>
                <Stethoscope size={17} strokeWidth={1.75} className="text-zinc-500 group-hover:text-brand transition-colors flex-shrink-0" />
              </Link>

              <Link
                href="/practise/questions"
                className="iatrox-surface rounded-[14px] p-4 hover:border-white/[0.2] transition-colors group flex items-center justify-between gap-3"
              >
                <div className="min-w-0">
                  <p className="text-xs font-medium text-zinc-400 tabular-nums">10,000+ questions</p>
                  <p className="text-sm font-semibold text-white mt-0.5">Question Practice</p>
                  <p className="text-xs text-zinc-500 mt-0.5 truncate">50+ subjects with balanced options</p>
                </div>
                <Brain size={17} strokeWidth={1.75} className="text-zinc-500 group-hover:text-brand transition-colors flex-shrink-0" />
              </Link>
            </div>

            {/* Expandable Example Queries */}
            <div className="space-y-3">
              <button
                type="button"
                onClick={() => setShowExamples((s) => !s)}
                className="text-xs text-zinc-500 hover:text-white inline-flex items-center gap-1.5 transition-colors min-h-[36px]"
              >
                <span>example queries</span>
                <ChevronDown size={13} className={`transition-transform ${showExamples ? "rotate-180" : ""}`} />
              </button>

              {showExamples && (
                <div className="flex flex-wrap items-center justify-center gap-2 max-w-[640px] mx-auto">
                  {EXAMPLE_QUERIES.map((ex) => (
                    <button
                      key={ex}
                      type="button"
                      onClick={() => handleSearch(ex)}
                      className="text-xs text-zinc-300 hover:text-white bg-white/[0.04] hover:bg-white/[0.08] border border-white/[0.08] rounded-full px-3.5 py-2 transition-colors"
                    >
                      {ex}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Executive Primary CTA */}
            <div className="pt-2 flex flex-col items-center gap-2.5">
              <Link
                href={isLoggedIn ? "/dashboard" : "/register"}
                className="bg-white text-black hover:bg-[#F5F5F7] active:scale-[0.98] text-[14px] font-semibold tracking-[-0.01em] px-8 min-h-[48px] rounded-full inline-flex items-center justify-center gap-2 transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-black"
              >
                <span>{isLoggedIn ? "Open Dashboard" : "Create Free Account"}</span>
                <ChevronRight size={15} strokeWidth={2.25} aria-hidden="true" />
              </Link>
              {!isLoggedIn && (
                <p className="text-[11.5px] text-zinc-500">
                  Start free. Track your clerkings, MCQs, and revision progress.
                </p>
              )}
            </div>
          </div>
        </section>

        {/* Mobile App Call-To-Action Showcase */}
        <MobileAppCtaSection isLoggedIn={isLoggedIn} />

        {/* Brainstorm & Workflow Showcase */}
        <section className="border-t border-white/[0.08] py-20 px-5 sm:px-8">
          <div className="max-w-[1100px] mx-auto space-y-14">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              <div className="lg:col-span-6 space-y-4">
                <div className="inline-flex items-center gap-2 text-xs font-medium tracking-wider uppercase text-zinc-400">
                  <span className="w-1.5 h-1.5 rounded-full bg-brand" />
                  <span>brainstorm and study workspace</span>
                </div>
                <h2 className="text-[32px] sm:text-[42px] leading-[1.14] tracking-[-0.04em] font-light text-zinc-300">
                  Move faster without <strong className="font-semibold text-white">sacrificing rigour.</strong>
                </h2>
                <p className="text-sm text-zinc-400 leading-[1.75] max-w-lg">
                  Explore clinical brainstorm cases, browse curated textbooks and past papers, and practise balanced exam questions before creating an account to save your progress.
                </p>
                <div className="pt-2 flex flex-wrap gap-3">
                  <Link
                    href="/brainstorm"
                    className="bg-brand hover:bg-red-700 text-white text-xs font-semibold px-6 min-h-[44px] rounded-full inline-flex items-center gap-2 transition-colors"
                  >
                    <span>Open Brainstorm</span>
                    <ChevronRight size={14} />
                  </Link>
                  <Link
                    href="/practise/questions"
                    className="iatrox-btn-metal text-white text-xs font-medium px-5 min-h-[44px] rounded-full inline-flex items-center"
                  >
                    Try Question Bank
                  </Link>
                </div>
              </div>

              {/* Layered HTML/CSS Artifact Preview */}
              <div className="lg:col-span-6">
                <div className="relative iatrox-surface rounded-[20px] p-6 sm:p-7 space-y-5">
                  <div className="flex items-center justify-between border-b border-white/[0.08] pb-3.5">
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-brand">case summary</p>
                      <p className="text-sm font-medium text-white mt-0.5">The details. The bigger picture.</p>
                    </div>
                    <span className="text-xs text-zinc-500 tabular-nums">Anatomy · Upper Limb</span>
                  </div>

                  <div className="bg-black border border-white/[0.08] rounded-[14px] p-4 space-y-3">
                    <p className="text-xs text-zinc-400 leading-relaxed">
                      A 28-year-old male sustains a midshaft humeral fracture and develops wrist drop with sensory loss over the first dorsal web space. Which nerve and vessel are injured?
                    </p>
                    <div className="space-y-1.5 pt-1">
                      <div className="flex items-center justify-between text-xs px-3 py-2 rounded-lg bg-brand/10 border border-brand/30 text-white">
                        <span>Radial nerve and profunda brachii artery</span>
                        <span className="text-brand font-semibold">Correct</span>
                      </div>
                      <div className="flex items-center justify-between text-xs px-3 py-2 rounded-lg bg-white/[0.02] border border-white/[0.06] text-zinc-400">
                        <span>Axillary nerve and posterior circumflex humeral artery</span>
                      </div>
                    </div>
                  </div>

                  <p className="text-xs text-zinc-500 flex items-center gap-2">
                    <BookOpen size={13} className="text-brand flex-shrink-0" />
                    <span>Snell&apos;s Clinical Anatomy by Regions (10th Ed.)</span>
                  </p>
                </div>
              </div>
            </div>

            {/* 3 Numbered Core Pillars */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {[
                {
                  num: "01",
                  title: "Curated Library",
                  desc: "Textbooks, lecture slides, notes, and past papers organised by discipline.",
                  Icon: BookOpen,
                  href: "/library",
                },
                {
                  num: "02",
                  title: "Question Bank",
                  desc: "10,000+ exam-style MCQs across 50+ subjects with section filtering and textbook explanations.",
                  Icon: Brain,
                  href: "/practise/questions",
                },
                {
                  num: "03",
                  title: "Clinical Simulations",
                  desc: "Structured OSCE examination checklists, history stations, and clinical vignettes.",
                  Icon: Stethoscope,
                  href: "/practise/cases",
                },
              ].map((card) => (
                <Link
                  key={card.num}
                  href={card.href}
                  className="iatrox-surface rounded-[20px] p-6 hover:border-white/[0.2] transition-colors flex flex-col justify-between gap-6 group"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold text-zinc-500 tabular-nums">{card.num}</span>
                    <card.Icon size={17} strokeWidth={1.75} className="text-zinc-400 group-hover:text-brand transition-colors" />
                  </div>
                  <div className="space-y-1.5">
                    <h3 className="text-base font-semibold text-white">{card.title}</h3>
                    <p className="text-xs text-zinc-400 leading-relaxed">{card.desc}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Supported Programmes */}
        <section className="border-t border-white/[0.08] py-20 px-5 sm:px-8">
          <div className="max-w-[1100px] mx-auto space-y-8">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div className="space-y-1.5">
                <p className="text-xs font-semibold uppercase tracking-wider text-brand">Curriculum</p>
                <h2 className="text-2xl sm:text-3xl font-light tracking-[-0.03em] text-zinc-300">
                  Built for <strong className="font-semibold text-white">health sciences</strong> students
                </h2>
              </div>
              <p className="text-xs text-zinc-500">Enrol in your subjects from the Dashboard to personalise your Library and Quizzes.</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
              {PROGRAMMES.map((p) => (
                <div
                  key={p.code}
                  className="iatrox-surface rounded-[16px] p-5 space-y-2.5"
                >
                  <span className="text-xs font-semibold text-brand">{p.code}</span>
                  <h3 className="text-sm font-semibold text-white">{p.name}</h3>
                  <p className="text-xs text-zinc-400 leading-relaxed">{p.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      {/* Collapsible Footer */}
      <footer className="border-t border-white/[0.08] bg-black py-12 px-5 sm:px-8">
        <div className="max-w-[1200px] mx-auto space-y-10">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                title: "LEARN & PRACTISE",
                links: [
                  { label: "Brainstorm", href: "/brainstorm" },
                  { label: "Question Bank", href: "/practise/questions" },
                  { label: "Med OSCE", href: "/practise/cases" },
                  { label: "Quiz Arena", href: "/practise/quiz-arena" },
                ],
              },
              {
                title: "RESOURCES",
                links: [
                  { label: "Digital Library", href: "/library" },
                  { label: "Flashcards", href: "/practise/flashcards" },
                  { label: "Study Notebooks", href: "/learn" },
                ],
              },
              {
                title: "CAMPUS",
                links: [
                  { label: "MedStore", href: "/medstore" },
                  { label: "Dashboard", href: "/dashboard" },
                  { label: "Sign in", href: "/login" },
                ],
              },
              {
                title: "LEGAL",
                links: [
                  { label: "Terms of Service", href: "/terms" },
                  { label: "Privacy Policy", href: "/privacy" },
                ],
              },
            ].map((col) => (
              <details key={col.title} open className="group">
                <summary className="list-none cursor-pointer flex items-center justify-between text-xs font-semibold tracking-wider uppercase text-white pb-3 border-b border-white/[0.08]">
                  <span>{col.title}</span>
                  <ChevronDown size={13} className="text-zinc-500 sm:hidden group-open:rotate-180 transition-transform" />
                </summary>
                <ul className="pt-3 space-y-2">
                  {col.links.map((l) => (
                    <li key={l.label}>
                      <Link
                        href={l.href}
                        className="text-xs text-zinc-400 hover:text-white transition-colors inline-flex items-center min-h-[32px]"
                      >
                        {l.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </details>
            ))}
          </div>

          <div className="pt-6 border-t border-white/[0.08] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-zinc-500">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-brand" />
              <span>PodGuide · PodMyth Group</span>
            </div>
            <span>Digital Campus for Medical and Health Sciences</span>
          </div>
        </div>
      </footer>
    </div>
  )
}
