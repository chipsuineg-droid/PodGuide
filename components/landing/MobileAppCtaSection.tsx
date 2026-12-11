"use client"

import Link from "next/link"
import { useEffect, useRef, useState } from "react"
import {
  ArrowUp,
  ArrowUpRight,
  BookOpen,
  Brain,
  Home,
  Pill,
  Stethoscope,
  Trophy,
} from "lucide-react"
import { PodGuideLogo } from "@/components/shared/PodGuideLogo"

// Design canvas for the phone screen. The glass area in the photo is
// 326.6 x 714 px at native size, so a 320 px wide canvas keeps the exact ratio.
const SCREEN_W = 320
const SCREEN_RATIO = 714 / 326.6

function PhoneScreen({ isLoggedIn }: { isLoggedIn: boolean }) {
  return (
    <div className="w-full h-full bg-black text-white flex flex-col font-sans antialiased">
      {/* Status bar */}
      <div className="h-[46px] px-[26px] flex items-center justify-between shrink-0">
        <span className="text-[13px] font-semibold tracking-tight">9:41</span>
        <span className="w-[92px] h-[26px] rounded-full bg-[#050505] border border-white/[0.05]" />
        <span className="flex items-center gap-[5px]" aria-hidden="true">
          <span className="flex items-end gap-[1.5px] h-[10px]">
            <span className="w-[3px] h-[4px] rounded-[1px] bg-white" />
            <span className="w-[3px] h-[6px] rounded-[1px] bg-white" />
            <span className="w-[3px] h-[8px] rounded-[1px] bg-white" />
            <span className="w-[3px] h-[10px] rounded-[1px] bg-white/40" />
          </span>
          <span className="relative w-[22px] h-[11px] rounded-[3px] border border-white/50 p-[1.5px]">
            <span className="block h-full w-[70%] rounded-[1.5px] bg-white" />
          </span>
        </span>
      </div>

      {/* App header */}
      <div className="h-[44px] px-[18px] flex items-center justify-between shrink-0">
        <PodGuideLogo className="text-[17px]" />
        <Link
          href={isLoggedIn ? "/dashboard" : "/login"}
          className="h-[28px] px-[12px] rounded-full bg-white/[0.06] border border-white/[0.1] text-[11px] font-medium text-white inline-flex items-center hover:bg-white/[0.1] transition-colors"
        >
          {isLoggedIn ? "Dashboard" : "Sign in"}
        </Link>
      </div>

      {/* Content */}
      <div className="flex-1 min-h-0 overflow-hidden px-[18px] pt-[14px] flex flex-col gap-[14px]">
        <div className="text-center space-y-[12px]">
          <p className="text-[24px] font-light tracking-[-0.03em] text-neutral-300 leading-none">
            ask <strong className="font-semibold text-white">podguide</strong>
          </p>
          <div className="h-[42px] pl-[14px] pr-[5px] rounded-full bg-[#0E0E10] border border-white/[0.09] flex items-center gap-[8px]">
            <span className="flex-1 text-left text-[12px] text-neutral-500 truncate">
              Ask a clinical question...
            </span>
            <span className="w-[32px] h-[32px] rounded-full bg-red-600 flex items-center justify-center shrink-0">
              <ArrowUp className="w-[15px] h-[15px]" strokeWidth={2.25} />
            </span>
          </div>
        </div>

        {/* Continue clerking */}
        <Link
          href="/brainstorm"
          className="block rounded-[18px] bg-[#0E0E10] border border-white/[0.08] p-[14px] hover:border-white/[0.18] transition-colors"
        >
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-semibold uppercase tracking-[0.08em] text-red-500">
              Continue clerking
            </span>
            <Stethoscope className="w-[14px] h-[14px] text-neutral-500" />
          </div>
          <p className="mt-[8px] text-[14px] font-semibold leading-snug text-white">
            34 year old man, cough for 3 weeks
          </p>
          <p className="mt-[3px] text-[11.5px] text-neutral-400">Next: ask about TB contacts</p>
          <div className="mt-[12px] grid grid-cols-2 gap-[14px]">
            {[
              ["History", 60],
              ["Examination", 20],
            ].map(([label, pct]) => (
              <div key={label} className="space-y-[5px]">
                <div className="flex justify-between text-[9.5px] text-neutral-300">
                  <span>{label}</span>
                  <span className="tabular-nums">{pct}%</span>
                </div>
                <div className="h-[3px] rounded-full bg-white/[0.08] overflow-hidden">
                  <div className="h-full rounded-full bg-red-600" style={{ width: `${pct}%` }} />
                </div>
              </div>
            ))}
          </div>
        </Link>

        {/* Tools */}
        <div className="grid grid-cols-2 gap-[10px]">
          {[
            { href: "/medicines", label: "Medliz", sub: "Formulary", Icon: Pill },
            { href: "/practise/questions", label: "Q-Banks", sub: "10,000+ MCQs", Icon: Brain },
            { href: "/library", label: "Library", sub: "Books and notes", Icon: BookOpen },
            { href: "/practise/games", label: "Rounds", sub: "Daily case", Icon: Trophy },
          ].map(({ href, label, sub, Icon }) => (
            <Link
              key={label}
              href={href}
              className="rounded-[16px] bg-[#0E0E10] border border-white/[0.08] px-[12px] py-[11px] hover:border-white/[0.18] transition-colors"
            >
              <span className="w-[26px] h-[26px] rounded-[8px] bg-black border border-white/[0.08] flex items-center justify-center">
                <Icon className="w-[13px] h-[13px] text-red-500" />
              </span>
              <p className="mt-[9px] text-[12.5px] font-semibold text-white leading-none">{label}</p>
              <p className="mt-[4px] text-[10.5px] text-neutral-400 leading-none truncate">{sub}</p>
            </Link>
          ))}
        </div>

        {/* Daily connections */}
        <Link
          href="/practise/games"
          className="flex items-center justify-between gap-[10px] rounded-[16px] bg-[#0E0E10] border border-white/[0.08] px-[14px] py-[12px] hover:border-red-600/50 transition-colors"
        >
          <span className="min-w-0">
            <span className="block text-[12.5px] font-semibold text-white leading-none">Connections</span>
            <span className="block mt-[5px] text-[10.5px] text-neutral-400 leading-none truncate">
              Today's puzzle is ready
            </span>
          </span>
          <span className="h-[26px] px-[12px] rounded-full bg-white text-black text-[10.5px] font-semibold inline-flex items-center shrink-0">
            Play
          </span>
        </Link>
      </div>

      {/* Tab bar */}
      <div className="shrink-0 border-t border-white/[0.07] bg-[#070708] pt-[9px] pb-[8px]">
        <div className="grid grid-cols-4 px-[10px]">
          {[
            { label: "Home", Icon: Home, active: true },
            { label: "Brainstorm", Icon: Stethoscope },
            { label: "Medliz", Icon: Pill },
            { label: "Practise", Icon: Brain },
          ].map(({ label, Icon, active }) => (
            <span
              key={label}
              className={`flex flex-col items-center gap-[4px] text-[9.5px] font-medium ${
                active ? "text-white" : "text-neutral-500"
              }`}
            >
              <Icon className={`w-[17px] h-[17px] ${active ? "text-red-500" : ""}`} strokeWidth={1.75} />
              {label}
            </span>
          ))}
        </div>
        <div className="mt-[10px] mx-auto w-[108px] h-[4px] rounded-full bg-white/80" />
      </div>
    </div>
  )
}

export function MobileAppCtaSection({ isLoggedIn = false }: { isLoggedIn?: boolean }) {
  const glassRef = useRef<HTMLDivElement>(null)
  const [scale, setScale] = useState<number | null>(null)

  // Scale the fixed design canvas uniformly to the rendered glass size,
  // so the layout is identical on every screen and never overflows.
  useEffect(() => {
    const el = glassRef.current
    if (!el) return
    const update = () => {
      const w = el.getBoundingClientRect().width
      if (w > 0) setScale(w / SCREEN_W)
    }
    update()
    const ro = new ResizeObserver(update)
    ro.observe(el)
    return () => ro.disconnect()
  }, [])

  return (
    <section
      aria-labelledby="podguide-cta-heading"
      className="bg-black border-t border-white/[0.08] pt-20 pb-20 sm:pt-28 sm:pb-28 px-5 sm:px-8 overflow-hidden"
    >
      <div className="max-w-[960px] mx-auto flex flex-col items-center text-center">
        {/* Minimal geometric emblem */}
        <div className="relative z-10 mb-7" aria-hidden="true">
          <svg width="36" height="36" viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg" className="text-white">
            <circle cx="18" cy="18" r="10" stroke="currentColor" strokeWidth="1.5" strokeDasharray="2 3" />
            <circle cx="18" cy="18" r="15" stroke="currentColor" strokeOpacity="0.45" strokeWidth="1.25" strokeDasharray="1.5 4" />
            <circle cx="18" cy="18" r="3" fill="#DC2626" />
          </svg>
        </div>

        <h2
          id="podguide-cta-heading"
          className="relative z-10 font-display text-[30px] sm:text-[42px] leading-[1.15] tracking-[-0.03em] font-medium text-white max-w-md"
        >
          Your clinical campus is waiting.
        </h2>

        {/* Hand holding phone, with the live PodGuide screen fitted to the glass */}
        <div className="relative z-0 w-[118%] max-w-[560px] sm:w-full sm:max-w-[650px] lg:max-w-[740px] -mt-3 sm:mt-2 mb-6 sm:mb-8 select-none">
          <img
            src="/images/podguide-cta-phone.jpg"
            alt="Hand holding a smartphone displaying the PodGuide mobile interface"
            className="w-full h-auto block mx-auto"
            draggable={false}
          />

          <div
            ref={glassRef}
            className="absolute overflow-hidden bg-black"
            style={{
              top: "19.2%",
              left: "31.1%",
              width: "37.8%",
              aspectRatio: `1 / ${SCREEN_RATIO}`,
              borderRadius: "11.6% / 5.3%",
            }}
          >
            <div
              className="absolute top-0 left-0 origin-top-left"
              style={{
                width: SCREEN_W,
                height: SCREEN_W * SCREEN_RATIO,
                transform: `scale(${scale ?? 1})`,
                visibility: scale ? "visible" : "hidden",
              }}
            >
              <PhoneScreen isLoggedIn={isLoggedIn} />
            </div>
          </div>
        </div>

        <div className="relative z-10 flex flex-col items-center gap-3">
          <Link
            href={isLoggedIn ? "/dashboard" : "/brainstorm"}
            className="bg-white text-black hover:bg-neutral-200 text-sm font-semibold px-7 min-h-[46px] rounded-full inline-flex items-center justify-center gap-2 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-600 focus-visible:ring-offset-2 focus-visible:ring-offset-black"
          >
            <span>{isLoggedIn ? "Open Dashboard" : "Open PodGuide"}</span>
            <ArrowUpRight size={16} aria-hidden="true" />
          </Link>
          <p className="text-xs text-neutral-500">Works instantly on mobile and desktop browsers.</p>
        </div>
      </div>
    </section>
  )
}
