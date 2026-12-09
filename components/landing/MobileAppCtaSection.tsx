"use client"

import Link from "next/link"
import { ArrowUp, ArrowUpRight, Brain, BookOpen, Pill, Stethoscope } from "lucide-react"
import { PodGuideLogo } from "@/components/shared/PodGuideLogo"

export function MobileAppCtaSection({ isLoggedIn = false }: { isLoggedIn?: boolean }) {
  return (
    <section
      aria-labelledby="podguide-cta-heading"
      className="bg-black border-t border-white/[0.08] py-20 sm:py-28 px-5 sm:px-8"
    >
      <div className="max-w-[960px] mx-auto flex flex-col items-center text-center">
        {/* Minimal geometric emblem */}
        <div className="mb-7" aria-hidden="true">
          <svg
            width="36"
            height="36"
            viewBox="0 0 36 36"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="text-white"
          >
            <circle cx="18" cy="18" r="10" stroke="currentColor" strokeWidth="1.5" strokeDasharray="2 3" />
            <circle cx="18" cy="18" r="15" stroke="currentColor" strokeOpacity="0.45" strokeWidth="1.25" strokeDasharray="1.5 4" />
            <circle cx="18" cy="18" r="3" fill="#DC2626" />
          </svg>
        </div>

        <h2
          id="podguide-cta-heading"
          className="font-display text-[30px] sm:text-[42px] leading-[1.12] tracking-[-0.03em] font-medium text-white max-w-md"
        >
          Your clinical campus is waiting.
        </h2>

        {/* Studio hand-holding-phone frame with real interactive PodGuide UI */}
        <div className="relative w-full max-w-[540px] sm:max-w-[650px] lg:max-w-[740px] mt-8 mb-8 select-none">
          <img
            src="/images/podguide-cta-phone.jpg"
            alt="Hand holding a smartphone displaying the PodGuide mobile interface"
            className="w-full h-auto block mx-auto"
          />

          {/* True PodGuide Mobile App UI mapped inside the iPhone OLED screen */}
          <div
            className="absolute top-[19.2%] bottom-[18.8%] left-[31.1%] right-[31.1%] rounded-[22px] sm:rounded-[30px] bg-black overflow-hidden flex flex-col text-left border border-white/[0.06]"
          >
            {/* Status Bar & Dynamic Island */}
            <div className="px-3.5 pt-2 pb-1 flex items-center justify-between text-[8px] sm:text-[10px] text-neutral-300 font-medium shrink-0">
              <span>9:41</span>
              <span className="w-[30%] h-3 sm:h-3.5 rounded-full bg-[#080808] border border-white/[0.06]" />
              <span>5G</span>
            </div>

            {/* PodGuide Mobile Header */}
            <div className="px-3 sm:px-4 py-2 border-b border-white/[0.08] flex items-center justify-between shrink-0">
              <PodGuideLogo className="text-[12px] sm:text-[15px]" />
              <Link
                href={isLoggedIn ? "/dashboard" : "/login"}
                className="px-2 py-0.5 rounded-md border border-white/[0.12] bg-[#141416] text-[8px] sm:text-[10px] text-white font-medium hover:border-white/[0.25]"
              >
                {isLoggedIn ? "Dashboard" : "Sign in"}
              </Link>
            </div>

            {/* Real Ask PodGuide Hero + Cards */}
            <div className="flex-1 px-3 sm:px-4 py-3 sm:py-4 flex flex-col justify-between overflow-hidden">
              <div className="space-y-2 sm:space-y-2.5 text-center">
                <p className="font-display text-[15px] sm:text-[20px] font-light tracking-[-0.03em] text-neutral-300 leading-tight">
                  ask <strong className="font-semibold text-white">podguide</strong>
                </p>

                <div className="flex items-center gap-1.5 border-b border-white/[0.2] pb-1.5 text-left">
                  <span className="flex-1 text-[8px] sm:text-[10px] text-neutral-500 truncate">
                    Search EDLIZ, cases, or MCQs...
                  </span>
                  <span className="w-4 h-4 sm:w-5 sm:h-5 rounded-full bg-red-600 text-white flex items-center justify-center shrink-0">
                    <ArrowUp className="w-2.5 h-2.5 sm:w-3 sm:h-3" />
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-1.5 sm:gap-2 my-2">
                <Link
                  href="/medicines"
                  className="p-2 sm:p-2.5 rounded-lg bg-[#0C0C0D] border border-white/[0.08] hover:border-white/[0.2] transition-colors"
                >
                  <Pill className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-red-500 mb-1" />
                  <p className="text-[9px] sm:text-[11px] font-semibold text-white leading-tight">
                    Medliz
                  </p>
                  <p className="text-[7px] sm:text-[9px] text-neutral-400 truncate mt-0.5">
                    EDLIZ 8th Ed
                  </p>
                </Link>

                <Link
                  href="/brainstorm"
                  className="p-2 sm:p-2.5 rounded-lg bg-[#0C0C0D] border border-white/[0.08] hover:border-white/[0.2] transition-colors"
                >
                  <Stethoscope className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-red-500 mb-1" />
                  <p className="text-[9px] sm:text-[11px] font-semibold text-white leading-tight">
                    Brainstorm
                  </p>
                  <p className="text-[7px] sm:text-[9px] text-neutral-400 truncate mt-0.5">
                    Case reasoning
                  </p>
                </Link>

                <Link
                  href="/practise/questions"
                  className="p-2 sm:p-2.5 rounded-lg bg-[#0C0C0D] border border-white/[0.08] hover:border-white/[0.2] transition-colors"
                >
                  <Brain className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-red-500 mb-1" />
                  <p className="text-[9px] sm:text-[11px] font-semibold text-white leading-tight">
                    Q-Banks
                  </p>
                  <p className="text-[7px] sm:text-[9px] text-neutral-400 truncate mt-0.5">
                    1,469+ MCQs
                  </p>
                </Link>

                <Link
                  href="/library"
                  className="p-2 sm:p-2.5 rounded-lg bg-[#0C0C0D] border border-white/[0.08] hover:border-white/[0.2] transition-colors"
                >
                  <BookOpen className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-red-500 mb-1" />
                  <p className="text-[9px] sm:text-[11px] font-semibold text-white leading-tight">
                    Library
                  </p>
                  <p className="text-[7px] sm:text-[9px] text-neutral-400 truncate mt-0.5">
                    Textbooks &amp; notes
                  </p>
                </Link>
              </div>

              <Link
                href="/practise/games"
                className="block p-2 sm:p-2.5 rounded-lg bg-[#0C0C0D] border border-white/[0.08] hover:border-red-600/50 transition-colors"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[8px] sm:text-[10px] font-semibold text-white">
                    Rounds &amp; Connections
                  </span>
                  <span className="text-[7px] sm:text-[9px] text-red-500 font-medium">
                    Play
                  </span>
                </div>
                <p className="text-[7px] sm:text-[9px] text-neutral-500 truncate mt-0.5">
                  Daily diagnostic vignette &amp; EDLIZ step
                </p>
              </Link>
            </div>

            {/* Mobile Bottom Bar */}
            <div className="px-3 py-1.5 border-t border-white/[0.08] bg-[#0C0C0D] flex items-center justify-around text-[7px] sm:text-[9px] text-neutral-400 shrink-0">
              <span className="text-white font-medium">Home</span>
              <span>Brainstorm</span>
              <span>Medliz</span>
              <span>Practise</span>
            </div>
          </div>
        </div>

        <div className="flex flex-col items-center gap-3">
          <Link
            href={isLoggedIn ? "/dashboard" : "/brainstorm"}
            className="bg-white text-black hover:bg-neutral-200 text-sm font-semibold px-7 min-h-[46px] rounded-full inline-flex items-center justify-center gap-2 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-600 focus-visible:ring-offset-2 focus-visible:ring-offset-black"
          >
            <span>{isLoggedIn ? "Open Dashboard" : "Open PodGuide"}</span>
            <ArrowUpRight size={16} aria-hidden="true" />
          </Link>
          <p className="text-xs text-neutral-500">
            Works instantly on mobile and desktop browsers.
          </p>
        </div>
      </div>
    </section>
  )
}
