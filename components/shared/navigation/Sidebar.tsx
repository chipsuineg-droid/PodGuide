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
    <div className="w-64 bg-black border-r border-white/[0.08] h-screen flex-col hidden lg:flex">
      <div className="h-[68px] flex items-center px-6 border-b border-white/[0.08]">
        <Link href="/dashboard" className="text-xl tracking-tight text-white flex items-center gap-2.5">
          <span className="w-2.5 h-2.5 rounded-full bg-brand inline-block" />
          <span className="font-normal text-zinc-300">pod<strong className="font-semibold text-white">guide</strong></span>
        </Link>
      </div>

      <div className="flex-1 overflow-y-auto py-5 px-3.5">
        <nav className="space-y-1">
          {items.map((item) => {
            const active = pathname === item.href || (item.href !== "/dashboard" && pathname.startsWith(item.href))
            return (
              <Link key={item.name} href={item.href}
                className={`flex items-center justify-between px-3.5 min-h-[44px] rounded-[14px] transition-colors ${
                  active
                    ? "bg-brand text-white font-semibold"
                    : "text-zinc-400 hover:text-white hover:bg-white/[0.05]"
                }`}>
                <span className="flex items-center gap-3">
                  <item.icon size={17} strokeWidth={1.75} />
                  <span className="font-medium text-[13.5px]">{item.name}</span>
                </span>
                {item.soon && (
                  <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${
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

      <div className="p-4 border-t border-white/[0.08]">
        <div className="flex items-center gap-3 px-2 py-2">
          <div className="w-8 h-8 rounded-full bg-white/[0.06] border border-white/[0.1] flex items-center justify-center text-xs font-semibold text-zinc-200">
            {initials}
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium text-white truncate">{user?.user_metadata?.full_name || "Student"}</p>
            <p className="text-xs text-zinc-500 truncate">{user?.user_metadata?.level || "Student"}</p>
          </div>
          <button onClick={handleSignOut} className="min-w-[44px] min-h-[44px] flex items-center justify-center text-zinc-500 hover:text-brand transition-colors" title="Sign Out">
            <LogOut size={16} strokeWidth={1.75} />
          </button>
        </div>

        <div className="flex items-center justify-between px-2 pt-2 text-xs text-zinc-500 border-t border-white/[0.06] mt-2">
          <Link href="/terms" className="hover:text-white transition-colors">
            Terms
          </Link>
          <span>·</span>
          <Link href="/privacy" className="hover:text-white transition-colors">
            Privacy
          </Link>
          <span>·</span>
          <span>PodGuide</span>
        </div>
      </div>
    </div>
  )
}