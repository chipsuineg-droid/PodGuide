"use client"
import { Bell, Search, X } from "lucide-react"
import { usePathname } from "next/navigation"
import { useState, useEffect } from "react"
import Link from "next/link"
import { createClient } from "@/lib/supabase/client"

const pageTitles: Record<string, string> = {
  "/dashboard": "Dashboard",
  "/learn": "Learn",
  "/library": "Library",
  "/practise": "Practise",
  "/campus": "Network",
  "/medstore": "MedStore",
  "/create": "Create",
  "/mentor": "Mentor",
  "/grow": "Grow",
  "/profile": "Profile",
  "/search": "Search",
}

export function TopBar() {
  const pathname = usePathname()
  const [notifOpen, setNotifOpen] = useState(false)
  const [initials, setInitials] = useState("S")
  const supabase = createClient()
  const title = Object.entries(pageTitles).find(([path]) => pathname.startsWith(path))?.[1] || "PodGuide"

  useEffect(() => {
    supabase.auth.getUser().then(({ data: { user } }) => {
      if (user?.user_metadata?.full_name) {
        setInitials(
          user.user_metadata.full_name
            .split(" ")
            .map((n: string) => n[0])
            .join("")
            .substring(0, 2)
            .toUpperCase()
        )
      }
    })
  }, [])

  return (
    <header className="h-16 bg-black border-b border-white/[0.08] flex items-center justify-between px-4 lg:px-8 flex-shrink-0 sticky top-0 z-20">
      <h2 className="hidden lg:block text-sm font-medium text-zinc-300 tracking-tight">
        {title}
      </h2>
      <Link href="/dashboard" className="lg:hidden font-display text-lg font-semibold tracking-tight text-white">
        Pod<span className="text-brand">Guide</span>
      </Link>

      <div className="flex items-center gap-1.5">
        <Link
          href="/search"
          aria-label="Search"
          className="p-2 text-zinc-400 hover:text-white hover:bg-white/[0.06] rounded-xl transition-colors"
        >
          <Search size={18} strokeWidth={1.75} />
        </Link>

        <div className="relative">
          <button
            onClick={() => setNotifOpen(!notifOpen)}
            aria-label="Notifications"
            className="p-2 text-zinc-400 hover:text-white hover:bg-white/[0.06] rounded-xl transition-colors"
          >
            <Bell size={18} strokeWidth={1.75} />
          </button>

          {notifOpen && (
            <div className="fixed sm:absolute right-2 sm:right-0 top-16 sm:top-12 w-[calc(100vw-1rem)] sm:w-80 max-w-sm bg-[#0C0C0D] border border-white/[0.1] rounded-2xl z-50 overflow-hidden">
              <div className="flex items-center justify-between px-4 py-3 border-b border-white/[0.08]">
                <span className="font-semibold text-white text-sm">Notifications</span>
                <button
                  onClick={() => setNotifOpen(false)}
                  aria-label="Close notifications"
                  className="text-zinc-500 hover:text-white transition-colors"
                >
                  <X size={16} />
                </button>
              </div>
              <div className="px-4 py-10 text-center space-y-1">
                <p className="text-sm font-medium text-zinc-300">All caught up</p>
                <p className="text-xs text-zinc-500">New updates will appear here.</p>
              </div>
            </div>
          )}
        </div>

        <Link
          href="/profile"
          aria-label="Profile"
          className="w-8 h-8 rounded-full bg-brand hover:bg-red-700 flex items-center justify-center text-white text-xs font-semibold ml-1 transition-colors"
        >
          {initials}
        </Link>
      </div>
    </header>
  )
}
