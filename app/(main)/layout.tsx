import { TopBar } from "@/components/shared/navigation/TopBar"
import { BottomNav } from "@/components/shared/navigation/BottomNav"

export default function MainLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen flex flex-col bg-black text-white">
      <TopBar />
      <main className="flex-1 w-full max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-6 pb-24 lg:pb-10">
        {children}
      </main>
      <BottomNav />
    </div>
  )
}