"use client"

import { useMemo, useRef, useState } from "react"
import Link from "next/link"
import { ArrowUpRight, Pill, Search, ShieldAlert, Stethoscope } from "lucide-react"
import {
  EDLIZ_CATEGORIES,
  EDLIZ_MEDICINES,
  type EdlizCategory,
  type EdlizMedicine,
} from "@/lib/data/edliz-medicines"

const QUICK_CHIPS = [
  "Artemether + Lumefantrine",
  "Amoxicillin",
  "TLD",
  "Magnesium Sulphate",
  "Enalapril",
  "Ceftriaxone",
]

const VEN_LABELS: Record<EdlizMedicine["ven"], string> = {
  V: "Vital",
  E: "Essential",
  N: "Necessary",
}

const LEVEL_LABELS: Record<EdlizMedicine["level"], string> = {
  C: "Level C (Primary Clinic)",
  B: "Level B (District Hospital)",
  A: "Level A (Provincial / Central)",
  S: "Level S (Specialist)",
}

export default function MedicinesPage() {
  const [query, setQuery] = useState("")
  const [activeCategory, setActiveCategory] = useState<"All" | EdlizCategory>("All")
  const [activeVen, setActiveVen] = useState<"All" | "V" | "E">("All")
  const [selectedId, setSelectedId] = useState<string>(EDLIZ_MEDICINES[0].id)
  const resultsRef = useRef<HTMLDivElement>(null)

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return EDLIZ_MEDICINES.filter((med) => {
      if (activeCategory !== "All" && med.category !== activeCategory) return false
      if (activeVen !== "All" && med.ven !== activeVen) return false
      if (!q) return true
      return (
        med.name.toLowerCase().includes(q) ||
        med.edlizSection.toLowerCase().includes(q) ||
        med.category.toLowerCase().includes(q) ||
        med.indications.some((ind) => ind.toLowerCase().includes(q)) ||
        med.adultDose.toLowerCase().includes(q)
      )
    })
  }, [query, activeCategory, activeVen])

  const selected =
    filtered.find((m) => m.id === selectedId) ?? filtered[0] ?? EDLIZ_MEDICINES[0]

  const handleHeroSearch = (e: React.FormEvent) => {
    e.preventDefault()
    resultsRef.current?.scrollIntoView({ behavior: "smooth", block: "start" })
  }

  return (
    <div className="w-full space-y-12 pb-16">
      {/* iatroX-inspired Centered Hero */}
      <section className="pt-8 sm:pt-12 pb-10 border-b border-white/[0.08] text-center space-y-6">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-white/[0.1] bg-[#0C0C0D] text-[11px] font-medium uppercase tracking-widest text-neutral-300">
          <span className="w-1.5 h-1.5 rounded-full bg-red-600" />
          <span>PodGuide Medliz · EDLIZ 8th Edition</span>
        </div>

        <h1 className="font-display text-4xl sm:text-5xl lg:text-[56px] font-semibold tracking-[-0.04em] leading-[1.08] text-white max-w-xl mx-auto">
          Medliz, made usable.
        </h1>

        <div className="w-10 h-px bg-white/30 mx-auto" />

        <p className="text-[14px] sm:text-[15px] text-neutral-400 max-w-xl mx-auto leading-relaxed">
          Concise Zimbabwe EDLIZ answers when you need the essentials, with deeper clinical
          context, VEN priority, and dosing schedules when the decision needs more scrutiny.
        </p>

        <form
          onSubmit={handleHeroSearch}
          className="max-w-xl mx-auto pt-3 space-y-2.5"
        >
          <div className="flex items-center gap-3 border-b border-white/[0.2] focus-within:border-red-600 transition-colors pb-2.5">
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search EDLIZ medicines"
              className="w-full bg-transparent text-[15px] text-white placeholder:text-neutral-500 focus:outline-none text-left"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery("")}
                className="text-xs text-neutral-400 hover:text-white px-2 py-1 shrink-0"
              >
                Clear
              </button>
            )}
            <button
              type="submit"
              className="px-5 py-2 rounded-full bg-white text-black hover:bg-neutral-200 text-xs font-semibold transition-colors shrink-0 min-h-[38px]"
            >
              Search
            </button>
          </div>
          <p className="text-[11px] text-neutral-500">
            Try a generic name, indication, or Zimbabwe EDLIZ protocol.
          </p>
        </form>

        <div className="flex flex-wrap items-center justify-center gap-2 pt-1">
          {QUICK_CHIPS.map((chip) => (
            <button
              key={chip}
              type="button"
              onClick={() => {
                setQuery(chip)
                resultsRef.current?.scrollIntoView({ behavior: "smooth", block: "start" })
              }}
              className="px-3 py-1.5 rounded-full border border-white/[0.08] bg-[#0C0C0D] text-[12px] text-neutral-300 hover:text-white hover:border-white/[0.2] transition-colors"
            >
              {chip}
            </button>
          ))}
        </div>
      </section>

      {/* Filters & Formulary Browser */}
      <div ref={resultsRef} className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
            <button
              type="button"
              onClick={() => setActiveCategory("All")}
              className={`px-3.5 py-1.5 rounded-full text-[12px] font-medium whitespace-nowrap transition-colors min-h-[36px] ${
                activeCategory === "All"
                  ? "bg-white text-black"
                  : "border border-white/[0.08] bg-[#0C0C0D] text-neutral-400 hover:text-white"
              }`}
            >
              All ({EDLIZ_MEDICINES.length})
            </button>
            {EDLIZ_CATEGORIES.map((category) => (
              <button
                key={category}
                type="button"
                onClick={() => setActiveCategory(category)}
                className={`px-3.5 py-1.5 rounded-full text-[12px] font-medium whitespace-nowrap transition-colors min-h-[36px] ${
                  activeCategory === category
                    ? "bg-white text-black"
                    : "border border-white/[0.08] bg-[#0C0C0D] text-neutral-400 hover:text-white"
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2">
            {(["All", "V", "E"] as const).map((ven) => (
              <button
                key={ven}
                type="button"
                onClick={() => setActiveVen(ven)}
                className={`px-3 py-1.5 rounded-full text-[12px] font-medium transition-colors min-h-[36px] ${
                  activeVen === ven
                    ? "bg-red-600 text-white"
                    : "border border-white/[0.08] bg-[#0C0C0D] text-neutral-400 hover:text-white"
                }`}
              >
                {ven === "All" ? "All VEN" : `${ven} (${VEN_LABELS[ven]})`}
              </button>
            ))}

            <Link
              href="/brainstorm"
              className="px-3.5 py-1.5 rounded-full border border-white/[0.12] bg-[#141416] text-[12px] text-white hover:border-white/[0.28] transition-colors inline-flex items-center gap-1.5 min-h-[36px]"
            >
              Brainstorm
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>

        {filtered.length === 0 ? (
          <div className="rounded-xl border border-white/[0.08] bg-[#0C0C0D] p-10 text-center">
            <p className="text-[15px] text-white font-medium">
              No matching EDLIZ monograph found
            </p>
            <p className="text-[13px] text-neutral-500 mt-1">
              Try clearing your filters or searching by generic medicine name or indication.
            </p>
            <button
              type="button"
              onClick={() => {
                setQuery("")
                setActiveCategory("All")
                setActiveVen("All")
              }}
              className="mt-4 px-4 py-2 rounded-full bg-[#141416] border border-white/[0.12] text-[13px] text-white hover:border-white/[0.25]"
            >
              Reset filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <div className="lg:col-span-5 space-y-2">
              {filtered.map((med) => {
                const isSelected = selected?.id === med.id
                return (
                  <button
                    key={med.id}
                    type="button"
                    onClick={() => setSelectedId(med.id)}
                    className={`w-full text-left p-4 rounded-xl border transition-colors ${
                      isSelected
                        ? "bg-[#141416] border-red-600/80"
                        : "bg-[#0C0C0D] border-white/[0.08] hover:border-white/[0.18]"
                    }`}
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <h2 className="text-[15px] font-semibold text-white">{med.name}</h2>
                        <p className="text-[12px] text-neutral-400 mt-0.5">{med.strengths}</p>
                      </div>
                      <span
                        className={`px-2 py-0.5 rounded text-[11px] font-medium shrink-0 ${
                          med.ven === "V"
                            ? "bg-red-600/15 text-red-400 border border-red-600/30"
                            : "bg-white/[0.06] text-neutral-300 border border-white/[0.08]"
                        }`}
                      >
                        VEN: {med.ven}
                      </span>
                    </div>
                    <div className="flex flex-wrap items-center gap-2 mt-3 text-[11px] text-neutral-500">
                      <span>{med.category}</span>
                      <span>/</span>
                      <span>Level {med.level}</span>
                      {med.aware && (
                        <>
                          <span>/</span>
                          <span>AWaRe: {med.aware}</span>
                        </>
                      )}
                    </div>
                  </button>
                )
              })}
            </div>

            {selected && (
              <div className="lg:col-span-7 rounded-xl border border-white/[0.08] bg-[#0C0C0D] p-6 space-y-6 lg:sticky lg:top-[88px]">
                <div className="border-b border-white/[0.08] pb-5">
                  <div className="flex flex-wrap items-center gap-2 mb-3">
                    <span className="px-2.5 py-1 rounded-md bg-white/[0.06] border border-white/[0.08] text-[11px] font-medium text-neutral-200">
                      {LEVEL_LABELS[selected.level]}
                    </span>
                    <span
                      className={`px-2.5 py-1 rounded-md text-[11px] font-medium border ${
                        selected.ven === "V"
                          ? "bg-red-600/15 border-red-600/30 text-red-400"
                          : "bg-white/[0.06] border-white/[0.08] text-neutral-300"
                      }`}
                    >
                      VEN: {VEN_LABELS[selected.ven]}
                    </span>
                    {selected.aware && (
                      <span className="px-2.5 py-1 rounded-md bg-white/[0.06] border border-white/[0.08] text-[11px] font-medium text-neutral-300">
                        WHO AWaRe: {selected.aware}
                      </span>
                    )}
                  </div>

                  <h2 className="font-display text-2xl font-semibold text-white">
                    {selected.name}
                  </h2>
                  <p className="text-[13px] text-neutral-400 mt-1">{selected.strengths}</p>
                  <p className="text-[12px] text-neutral-500 mt-2">
                    EDLIZ Section: {selected.edlizSection}
                  </p>
                </div>

                <div className="space-y-5">
                  <section>
                    <h3 className="text-[11px] uppercase tracking-widest text-neutral-500 font-semibold mb-2 flex items-center gap-1.5">
                      <Stethoscope className="w-3.5 h-3.5 text-red-500" />
                      Indications
                    </h3>
                    <ul className="space-y-1.5 text-[14px] text-neutral-200">
                      {selected.indications.map((item) => (
                        <li key={item} className="flex items-start gap-2">
                          <span className="mt-1.5 w-1 h-1 rounded-full bg-red-500 shrink-0" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </section>

                  <section className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="p-4 rounded-lg border border-white/[0.08] bg-black">
                      <h3 className="text-[11px] uppercase tracking-widest text-neutral-500 font-semibold mb-2 flex items-center gap-1.5">
                        <Pill className="w-3.5 h-3.5 text-neutral-400" />
                        Adult Dosing
                      </h3>
                      <p className="text-[13px] text-neutral-200 leading-relaxed">
                        {selected.adultDose}
                      </p>
                    </div>
                    <div className="p-4 rounded-lg border border-white/[0.08] bg-black">
                      <h3 className="text-[11px] uppercase tracking-widest text-neutral-500 font-semibold mb-2">
                        Paediatric Dosing
                      </h3>
                      <p className="text-[13px] text-neutral-200 leading-relaxed">
                        {selected.paediatricDose}
                      </p>
                    </div>
                  </section>

                  <section>
                    <h3 className="text-[11px] uppercase tracking-widest text-neutral-500 font-semibold mb-2 flex items-center gap-1.5">
                      <ShieldAlert className="w-3.5 h-3.5 text-red-500" />
                      Cautions and Contraindications
                    </h3>
                    <ul className="space-y-1.5 text-[13px] text-neutral-300">
                      {selected.cautions.map((item) => (
                        <li key={item} className="flex items-start gap-2">
                          <span className="mt-2 w-1 h-1 rounded-full bg-neutral-500 shrink-0" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </section>

                  <section>
                    <h3 className="text-[11px] uppercase tracking-widest text-neutral-500 font-semibold mb-2">
                      Key Interactions
                    </h3>
                    <ul className="space-y-1.5 text-[13px] text-neutral-300">
                      {selected.interactions.map((item) => (
                        <li key={item} className="flex items-start gap-2">
                          <span className="mt-2 w-1 h-1 rounded-full bg-neutral-500 shrink-0" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </section>

                  <section className="p-4 rounded-lg border border-white/[0.08] bg-black">
                    <h3 className="text-[11px] uppercase tracking-widest text-neutral-500 font-semibold mb-1.5">
                      Clinical Monitoring
                    </h3>
                    <p className="text-[13px] text-neutral-300 leading-relaxed">
                      {selected.monitoring}
                    </p>
                  </section>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  )
}
