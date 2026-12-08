"use client"

import { Bell, ChevronDown, LogOut, Search, User, X } from "lucide-react"
import Link from "next/link"
import { usePathname, useRouter } from "next/navigation"
import { useEffect, useRef, useState } from "react"
import { createClient } from "@/lib/supabase/client"

type DropdownKey = "qbanks" | "games" | "notifications" | "account" | null

export function TopBar() {
  const pathname = usePathname()
  const router = useRouter()
  const [openMenu, setOpenMenu] = useState<DropdownKey>(null)
  const [moreOpen, setMoreOpen] = useState(false)
  const [userInitials, setUserInitials] = useState<string | null>(null)
  const [userEmail, setUserEmail] = useState<string | null>(null)
  const navRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const supabase = createClient()
    supabase.auth.getUser().then(({ data: { user } }) => {
      if (user) {
        const name = (user.user_metadata?.full_name as string) || user.email || "U"
        const parts = name.trim().split(/\s+/)
        const initials =
          parts.length >= 2
            ? (parts[0][0] + parts[parts.length - 1][0]).toUpperCase()
            : name.slice(0, 2).toUpperCase()
        setUserInitials(initials)
        setUserEmail(user.email || null)
      }
    })
  }, [])

  useEffect(() => {
    setOpenMenu(null)
  }, [pathname])

  useEffect(() => {
    const handleOutside = (event: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(event.target as Node)) {
        setOpenMenu(null)
      }
    }
    document.addEventListener("mousedown", handleOutside)
    return () => document.removeEventListener("mousedown", handleOutside)
  }, [])

  const handleSignOut = async () => {
    const supabase = createClient()
    await supabase.auth.signOut()
    setUserInitials(null)
    setUserEmail(null)
    setOpenMenu(null)
    setMoreOpen(false)
    router.push("/")
    router.refresh()
  }

  const isLoggedIn = userInitials !== null

  const isActive = (href: string) =>
    pathname === href || (href !== "/" && pathname.startsWith(href + "/"))

  const linkClass = (active: boolean) =>
    `px-3 py-2 text-[13px] font-medium transition-colors rounded-md inline-flex items-center gap-1 min-h-[44px] whitespace-nowrap ${
      active
        ? "text-white bg-white/[0.06]"
        : "text-neutral-400 hover:text-white hover:bg-white/[0.03]"
    }`

  const isMoreRouteActive =
    isActive("/medstore") ||
    isActive("/campus") ||
    isActive("/grow") ||
    isActive("/create") ||
    isActive("/mentor")

  return (
    <header
      ref={navRef}
      className="border-b border-white/[0.08] bg-black/95 backdrop-blur-md sticky top-0 z-[100]"
    >
      <div className="max-w-[1280px] mx-auto h-[68px] px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
        <div className="flex items-center gap-5 min-w-0">
          <Link
            href="/"
            className="flex items-center gap-2.5 shrink-0 min-h-[44px]"
            aria-label="PodGuide Home"
          >
            <span className="w-7 h-7 rounded-md bg-red-600 flex items-center justify-center text-white font-semibold text-xs tracking-tight">
              P
            </span>
            <span className="font-display font-semibold text-[16px] tracking-tight text-white">
              podguide
            </span>
          </Link>

          <nav className="hidden lg:flex items-center gap-0.5" aria-label="Main navigation">
            {isLoggedIn && (
              <>
                <Link href="/dashboard" className={linkClass(isActive("/dashboard"))}>
                  dashboard
                </Link>
                <Link href="/learn" className={linkClass(isActive("/learn"))}>
                  notebooks
                </Link>
              </>
            )}

            <Link href="/brainstorm" className={linkClass(isActive("/brainstorm"))}>
              brainstorm
            </Link>

            <div
              className="relative"
              onMouseEnter={() => setOpenMenu("qbanks")}
              onMouseLeave={() => setOpenMenu((cur) => (cur === "qbanks" ? null : cur))}
            >
              <button
                type="button"
                onClick={() => setOpenMenu(openMenu === "qbanks" ? null : "qbanks")}
                className={linkClass(
                  isActive("/practise/questions") ||
                    isActive("/practise/flashcards") ||
                    pathname === "/practise"
                )}
              >
                q-banks
                <ChevronDown
                  className={`w-3.5 h-3.5 text-neutral-500 transition-transform ${
                    openMenu === "qbanks" ? "rotate-180" : ""
                  }`}
                />
              </button>

              {openMenu === "qbanks" && (
                <div className="absolute left-0 top-[44px] pt-2 z-[110]">
                  <div className="w-64 rounded-lg border border-white/[0.12] bg-[#0C0C0D] p-1.5 shadow-2xl shadow-black">
                    <Link
                      href="/practise/questions"
                      className="block px-3 py-2.5 rounded-md hover:bg-white/[0.06] transition-colors"
                    >
                      <div className="text-[13px] font-medium text-white">MCQ Question Bank</div>
                      <div className="text-[11px] text-neutral-500 mt-0.5">
                        1,469 balanced clinical questions
                      </div>
                    </Link>
                    <Link
                      href="/practise/flashcards"
                      className="block px-3 py-2.5 rounded-md hover:bg-white/[0.06] transition-colors"
                    >
                      <div className="text-[13px] font-medium text-white">Clinical Flashcards</div>
                      <div className="text-[11px] text-neutral-500 mt-0.5">
                        Spaced repetition recall decks
                      </div>
                    </Link>
                    <Link
                      href="/practise"
                      className="block px-3 py-2.5 rounded-md hover:bg-white/[0.06] transition-colors"
                    >
                      <div className="text-[13px] font-medium text-white">Practise Hub</div>
                      <div className="text-[11px] text-neutral-500 mt-0.5">
                        All assessments and drills
                      </div>
                    </Link>
                  </div>
                </div>
              )}
            </div>

            <Link href="/medicines" className={linkClass(isActive("/medicines"))}>
              medliz
            </Link>

            <Link href="/library" className={linkClass(isActive("/library"))}>
              library
            </Link>

            <Link href="/practise/cases" className={linkClass(isActive("/practise/cases"))}>
              simulations
            </Link>

            <div
              className="relative"
              onMouseEnter={() => setOpenMenu("games")}
              onMouseLeave={() => setOpenMenu((cur) => (cur === "games" ? null : cur))}
            >
              <button
                type="button"
                onClick={() => setOpenMenu(openMenu === "games" ? null : "games")}
                className={linkClass(
                  isActive("/practise/games") || isActive("/practise/quiz-arena")
                )}
              >
                daily games
                <ChevronDown
                  className={`w-3.5 h-3.5 text-neutral-500 transition-transform ${
                    openMenu === "games" ? "rotate-180" : ""
                  }`}
                />
              </button>

              {openMenu === "games" && (
                <div className="absolute left-0 top-[44px] pt-2 z-[110]">
                  <div className="w-64 rounded-lg border border-white/[0.12] bg-[#0C0C0D] p-1.5 shadow-2xl shadow-black">
                    <Link
                      href="/practise/games"
                      className="block px-3 py-2.5 rounded-md hover:bg-white/[0.06] transition-colors"
                    >
                      <div className="text-[13px] font-medium text-white">
                        Today&apos;s Case Round
                      </div>
                      <div className="text-[11px] text-neutral-500 mt-0.5">
                        Daily rapid diagnostic vignette
                      </div>
                    </Link>
                    <Link
                      href="/practise/quiz-arena"
                      className="block px-3 py-2.5 rounded-md hover:bg-white/[0.06] transition-colors"
                    >
                      <div className="text-[13px] font-medium text-white">Quiz Arena</div>
                      <div className="text-[11px] text-neutral-500 mt-0.5">
                        Timed rapid-fire clinical drill
                      </div>
                    </Link>
                  </div>
                </div>
              )}
            </div>

            <button
              type="button"
              onClick={() => setMoreOpen((prev) => !prev)}
              aria-expanded={moreOpen}
              className={linkClass(moreOpen || isMoreRouteActive)}
            >
              more
              <ChevronDown
                className={`w-3.5 h-3.5 text-neutral-500 transition-transform ${
                  moreOpen ? "rotate-180" : ""
                }`}
              />
            </button>
          </nav>
        </div>

        <div className="flex items-center gap-2.5 shrink-0">
          <Link
            href="/search"
            className="w-10 h-10 rounded-lg border border-white/[0.08] bg-[#0C0C0D] flex items-center justify-center text-neutral-400 hover:text-white hover:border-white/[0.16] transition-colors"
            aria-label="Search PodGuide"
          >
            <Search className="w-4 h-4" />
          </Link>

          <div className="relative">
            <button
              type="button"
              onClick={() =>
                setOpenMenu(openMenu === "notifications" ? null : "notifications")
              }
              className="w-10 h-10 rounded-lg border border-white/[0.08] bg-[#0C0C0D] flex items-center justify-center text-neutral-400 hover:text-white hover:border-white/[0.16] transition-colors"
              aria-label="Notifications"
            >
              <Bell className="w-4 h-4" />
            </button>

            {openMenu === "notifications" && (
              <div className="absolute right-0 top-[50px] w-72 bg-[#0C0C0D] border border-white/[0.12] rounded-lg p-4 z-[110] shadow-2xl shadow-black">
                <div className="flex items-center justify-between pb-2.5 border-b border-white/[0.08]">
                  <span className="text-[13px] font-semibold text-white">Notifications</span>
                  <button
                    type="button"
                    onClick={() => setOpenMenu(null)}
                    className="text-neutral-500 hover:text-white"
                    aria-label="Close notifications"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                </div>
                <p className="text-[12px] text-neutral-500 pt-3">
                  No new alerts. Today&apos;s Case Round is ready in Daily Games.
                </p>
              </div>
            )}
          </div>

          {userInitials ? (
            <div className="relative">
              <button
                type="button"
                onClick={() => setOpenMenu(openMenu === "account" ? null : "account")}
                className="h-10 px-3 rounded-lg bg-[#141416] border border-white/[0.12] text-white text-xs font-semibold flex items-center gap-2 hover:border-white/[0.24] transition-colors"
                aria-label="Account menu"
              >
                <span className="w-6 h-6 rounded-full bg-red-600 text-white flex items-center justify-center text-[11px] font-semibold">
                  {userInitials}
                </span>
                <ChevronDown className="w-3.5 h-3.5 text-neutral-400" />
              </button>

              {openMenu === "account" && (
                <div className="absolute right-0 top-[50px] w-56 rounded-lg border border-white/[0.12] bg-[#0C0C0D] p-1.5 z-[110] shadow-2xl shadow-black">
                  {userEmail && (
                    <div className="px-3 py-2 border-b border-white/[0.08] mb-1">
                      <p className="text-[11px] text-neutral-500 truncate">{userEmail}</p>
                    </div>
                  )}
                  <Link
                    href="/profile"
                    className="flex items-center gap-2 px-3 py-2 rounded-md text-[13px] text-neutral-300 hover:text-white hover:bg-white/[0.05]"
                  >
                    <User className="w-3.5 h-3.5" />
                    Profile &amp; Settings
                  </Link>
                  <button
                    type="button"
                    onClick={handleSignOut}
                    className="w-full flex items-center gap-2 px-3 py-2 rounded-md text-[13px] text-red-400 hover:text-red-300 hover:bg-white/[0.05] text-left"
                  >
                    <LogOut className="w-3.5 h-3.5" />
                    Sign out
                  </button>
                </div>
              )}
            </div>
          ) : (
            <Link
              href="/login"
              className="h-10 px-4 rounded-lg border border-white/[0.14] bg-[#141416] hover:border-white/[0.28] text-white text-[13px] font-medium inline-flex items-center justify-center transition-colors"
            >
              Sign in
            </Link>
          )}
        </div>
      </div>

      {moreOpen && (
        <div className="hidden lg:block border-t border-white/[0.08] bg-[#0C0C0D]">
          <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 h-12 flex items-center justify-between gap-4">
            <nav className="flex items-center gap-2" aria-label="Secondary navigation">
              <Link
                href="/medstore"
                className={`px-3 py-1.5 rounded-md text-[12.5px] font-medium transition-colors ${
                  isActive("/medstore")
                    ? "text-white bg-white/[0.08]"
                    : "text-neutral-400 hover:text-white hover:bg-white/[0.04]"
                }`}
              >
                medstore
              </Link>
              <Link
                href="/campus"
                className={`px-3 py-1.5 rounded-md text-[12.5px] font-medium transition-colors ${
                  isActive("/campus")
                    ? "text-white bg-white/[0.08]"
                    : "text-neutral-400 hover:text-white hover:bg-white/[0.04]"
                }`}
              >
                campus network
              </Link>
              <Link
                href="/grow"
                className={`px-3 py-1.5 rounded-md text-[12.5px] font-medium transition-colors ${
                  isActive("/grow")
                    ? "text-white bg-white/[0.08]"
                    : "text-neutral-400 hover:text-white hover:bg-white/[0.04]"
                }`}
              >
                grow
              </Link>
              <Link
                href="/create"
                className={`px-3 py-1.5 rounded-md text-[12.5px] font-medium transition-colors ${
                  isActive("/create")
                    ? "text-white bg-white/[0.08]"
                    : "text-neutral-400 hover:text-white hover:bg-white/[0.04]"
                }`}
              >
                create
              </Link>
              <Link
                href="/mentor"
                className={`px-3 py-1.5 rounded-md text-[12.5px] font-medium transition-colors inline-flex items-center gap-1.5 ${
                  isActive("/mentor")
                    ? "text-white bg-white/[0.08]"
                    : "text-neutral-400 hover:text-white hover:bg-white/[0.04]"
                }`}
              >
                <span>mentor</span>
                <span className="text-[10px] uppercase tracking-wider text-neutral-500">
                  soon
                </span>
              </Link>
            </nav>

            <button
              type="button"
              onClick={() => setMoreOpen(false)}
              className="text-neutral-500 hover:text-white p-1.5 rounded-md transition-colors"
              aria-label="Close secondary bar"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      )}
    </header>
  )
}
