import { google } from "@ai-sdk/google"
import { streamText } from "ai"
import { z } from "zod"
import { createClient } from "@/lib/supabase/server"
import { NextResponse } from "next/server"
import { checkRateLimit } from "@/lib/security/rate-limit"

export const maxDuration = 60

const ChatSchema = z.object({
  messages: z
    .array(
      z.object({
        role: z.enum(["user", "assistant", "system"]),
        content: z.string().min(1).max(8000),
      })
    )
    .min(1)
    .max(30),
})

export async function POST(req: Request) {
  try {
    const supabase = await createClient()
    const { data: { user }, error: authError } = await supabase.auth.getUser()

    if (authError || !user) {
      return NextResponse.json({ error: "Unauthorized. Please sign in to use PodGuide AI." }, { status: 401 })
    }

    const rl = checkRateLimit(`ai_chat_${user.id}`, 25, 60_000)
    if (!rl.allowed) {
      return NextResponse.json(
        { error: "Rate limit reached. Please wait a moment before sending more messages." },
        { status: 429, headers: { "Retry-After": String(rl.retryAfterSeconds) } }
      )
    }

    const rawBody = await req.json().catch(() => null)
    const parsed = ChatSchema.safeParse(rawBody)
    if (!parsed.success) {
      return NextResponse.json({ error: "Invalid messages payload" }, { status: 400 })
    }

    const result = streamText({
      model: google("gemini-1.5-flash"),
      system:
        "You are PodGuide AI, an expert medical and health-sciences tutor for healthcare students. You provide concise, highly accurate, and engaging explanations based on medical guidelines and the provided context.",
      messages: parsed.data.messages,
    })

    return result.toTextStreamResponse()
  } catch (err: any) {
    console.error("Chat route error:", err)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
