"use client"
import Link from "next/link"
import { usePathname, useRouter } from "next/navigation"
import {
  LayoutDashboard, BookOpen, Library, BrainCircuit,
  ShoppingBag, Users, PenTool, TrendingUp, LogOut, GraduationCap
} from "lucide-react"
import { useEffect, useState } from "react"
import { createClient } from "@/lib/supabase/client"
import { UpgradePlansModal } from "@/components/dashboard/UpgradePlansModal"

const items = [
  { name: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
  { name: "Learn", href: "/learn", icon: BookOpen },
  { name: "Library", href: "/library", icon: Library },
  { name: "Practise", href: "/practise", icon: BrainCircuit },
  { name: "Network", href: "/campus", icon: Users },
  { name: "MedStore", href: "/medstore", icon: ShoppingBag },
  { name: "Create", href: "/create", icon: PenTool },
  { name: "Mentor", href: "/mentor", icon: GraduationCap, soon: true },
  { name: "Grow", href: "/grow", icon: TrendingUp },
]

export function Sidebar() {
  const pathname = usePathname()
  const router = useRouter()
  const supabase = createClient()
  const [user, setUser] = useState<any>(null)

  useEffect(() => {
    supabase.auth.getUser().then(({ data: { user } }) => {
      setUser(user)
    })
  }, [])

  const handleSignOut = async () => {
    await supabase.auth.signOut()
    router.push("/login")
    router.refresh()
  }

  const initials = user?.user_metadata?.full_name?.split(" ").map((n: string) => n[0]).join("").substring(0, 2).toUpperCase() || "S"

  return (
    <div className="w-64 bg-white dark:bg-[#0a0a0a] border-r border-gray-200 dark:border-[#1f1f1f] h-screen flex-col hidden lg:flex">
      <div className="h-16 flex items-center px-6 border-b border-gray-200 dark:border-[#1f1f1f]">
        <Link href="/dashboard" className="text-xl font-display font-black tracking-tight text-black dark:text-white flex items-center gap-2">
          <div className="w-6 h-6 bg-brand rounded-md flex items-center justify-center">
            <span className="text-white text-xs">P</span>
          </div>
          PodGuide
        </Link>
      </div>

      <div className="flex-1 overflow-y-auto py-6 px-4">
        <nav className="space-y-1">
          {items.map((item) => {
            const active = pathname === item.href || (item.href !== "/dashboard" && pathname.startsWith(item.href))
            return (
              <Link key={item.name} href={item.href}
                className={`flex items-center justify-between px-3 py-2.5 rounded-xl mb-1 transition-colors ${
                  active
                    ? "bg-brand text-white font-semibold"
                    : "text-gray-600 dark:text-zinc-400 hover:text-black dark:hover:text-white hover:bg-gray-100 dark:hover:bg-white/[0.05]"
                }`}>
                <span className="flex items-center gap-3">
                  <item.icon size={17} strokeWidth={1.75} />
                  <span className="font-medium text-[13px]">{item.name}</span>
                </span>
                {item.soon && (
                  <span className={`text-[11px] font-medium px-2 py-0.5 rounded-full ${
                    active ? "bg-white/20 text-white" : "bg-white/[0.06] text-zinc-400"
                  }`}>
                    Soon
                  </span>
                )}
              </Link>
            )
          })}
          <UpgradePlansModal variant="sidebar" />
        </nav>
      </div>

      <div className="p-4 border-t border-gray-200 dark:border-[#1f1f1f]">
        <div className="flex items-center gap-3 px-2 py-2">
          <div className="w-8 h-8 rounded-full bg-gray-100 dark:bg-[#1a1a1a] border border-gray-200 dark:border-[#333] flex items-center justify-center text-xs font-bold text-gray-700 dark:text-gray-300">
            {initials}
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-bold text-black dark:text-white truncate">{user?.user_metadata?.full_name || "Student"}</p>
            <p className="text-xs text-gray-500 truncate">{user?.user_metadata?.level || "Student"}</p>
          </div>
          <button onClick={handleSignOut} className="p-2 text-gray-400 hover:text-brand transition-colors" title="Sign Out">
            <LogOut size={16} />
          </button>
        </div>

        <div className="flex items-center justify-between px-2 pt-2 text-[10px] text-gray-400 border-t border-gray-100 dark:border-[#161616] mt-2">
          <Link href="/terms" className="hover:text-black dark:hover:text-white transition-colors">
            Terms
          </Link>
          <span>·</span>
          <Link href="/privacy" className="hover:text-black dark:hover:text-white transition-colors">
            Privacy
          </Link>
          <span>·</span>
          <span>PodGuide</span>
        </div>
      </div>
    </div>
  )
}