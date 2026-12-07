import { NextRequest, NextResponse } from "next/server"
import { z } from "zod"
import { createClient } from "@/lib/supabase/server"
import { MCQ_QUESTION_BANK, type MCQQuestion } from "@/lib/data/mcq-bank"
import { checkRateLimit } from "@/lib/security/rate-limit"

// Build O(1) lookup map once per server instance
const QUESTION_MAP = new Map<string, MCQQuestion>(
  MCQ_QUESTION_BANK.map((q) => [q.id, q])
)

const CompleteQuizSchema = z.object({
  sessionId: z.string().uuid().optional().nullable(),
  mode: z.enum(["practice", "arena"]).default("practice"),
  courseId: z.string().min(1).max(80),
  courseName: z.string().min(1).max(120),
  section: z.string().max(120).optional().nullable(),
  answers: z
    .array(
      z.object({
        questionId: z.string().min(1).max(80),
        selectedOptionId: z.string().max(100).nullable(),
      })
    )
    .min(1)
    .max(100),
})

export async function POST(req: NextRequest) {
  try {
    const supabase = await createClient()
    const {
      data: { user },
      error: authErr,
    } = await supabase.auth.getUser()

    if (authErr || !user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    // Per-user rate limit: max 20 quiz completions per minute
    const rl = checkRateLimit(`quiz_complete_${user.id}`, 20, 60_000)
    if (!rl.allowed) {
      return NextResponse.json(
        { error: "Too many submissions. Please wait a moment." },
        { status: 429, headers: { "Retry-After": String(rl.retryAfterSeconds) } }
      )
    }

    const rawBody = await req.json().catch(() => null)
    const parsed = CompleteQuizSchema.safeParse(rawBody)
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Invalid quiz completion payload", details: parsed.error.flatten().fieldErrors },
        { status: 400 }
      )
    }

    const { sessionId, mode, courseId, courseName, section, answers } = parsed.data

    // Server-side authoritative grading (deduplicate questionIds to prevent replay padding)
    const seenIds = new Set<string>()
    let verifiedScore = 0
    let gradedCount = 0

    for (const item of answers) {
      if (seenIds.has(item.questionId)) continue
      seenIds.add(item.questionId)
      gradedCount++

      const q = QUESTION_MAP.get(item.questionId)
      if (!q || !item.selectedOptionId) continue

      const chosen = q.options.find((o) => o.id === item.selectedOptionId)
      if (chosen?.is_correct) {
        verifiedScore++
      }
    }

    const now = new Date().toISOString()
    let targetSessionId = sessionId || null

    if (targetSessionId) {
      // Update existing session owned by this user
      const { data: updated, error: updErr } = await supabase
        .from("quiz_sessions")
        .update({
          is_completed: true,
          completed_at: now,
          score: verifiedScore,
          current_index: gradedCount,
        })
        .eq("id", targetSessionId)
        .eq("user_id", user.id)
        .select("id")
        .maybeSingle()

      if (updErr || !updated) {
        targetSessionId = null
      }
    }

    if (!targetSessionId) {
      // Create a completed session record (e.g. Quiz Arena or offline-started session)
      const { data: created, error: insErr } = await supabase
        .from("quiz_sessions")
        .insert({
          user_id: user.id,
          course_id: courseId,
          course_name: courseName,
          section: section && section !== "all" ? section : null,
          question_type: "sba",
          difficulty: "mixed",
          question_count: gradedCount,
          current_index: gradedCount,
          score: verifiedScore,
          question_ids: Array.from(seenIds),
          is_completed: true,
          completed_at: now,
          mode,
        })
        .select("id")
        .single()

      if (insErr || !created) {
        return NextResponse.json(
          { error: "Could not record quiz session" },
          { status: 500 }
        )
      }
      targetSessionId = created.id
    }

    // Claim XP atomically via Postgres RPC (protected by FOR UPDATE lock & column trigger)
    let earnedXp = 0
    let totalXp: number | null = null

    const { data: rpcData, error: rpcErr } = await supabase.rpc("claim_quiz_xp", {
      p_session_id: targetSessionId,
    })

    if (!rpcErr && Array.isArray(rpcData) && rpcData[0]) {
      earnedXp = Number(rpcData[0].earned_xp) || 0
      totalXp = Number(rpcData[0].total_xp) || 0
    } else if (rpcErr) {
      // Migration 014 may not be applied yet; return verified score without failing completion
      console.warn("claim_quiz_xp RPC unavailable:", rpcErr.message)
    }

    return NextResponse.json({
      success: true,
      sessionId: targetSessionId,
      verifiedScore,
      totalQuestions: gradedCount,
      earnedXp,
      totalXp,
    })
  } catch (err: any) {
    console.error("Quiz completion error:", err)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
