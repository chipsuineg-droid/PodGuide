import crypto from "crypto"
import { NextResponse } from "next/server"

function getBaseUrl(request: Request): string {
  const { origin } = new URL(request.url)
  const host = request.headers.get("x-forwarded-host") || request.headers.get("host") || ""
  const isLocal = host.includes("localhost") || host.includes("127.0.0.1")
  return isLocal ? origin : "https://www.podguide.org.zw"
}

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)
  const rawNext = searchParams.get("next") || "/dashboard"
  const safeNext = rawNext.startsWith("/") && !rawNext.startsWith("//") ? rawNext : "/dashboard"

  const baseUrl = getBaseUrl(request)
  const clientId = process.env.GOOGLE_CLIENT_ID

  if (!clientId) {
    return NextResponse.redirect(`${baseUrl}/login?error=google_not_configured`)
  }

  const state = crypto.randomBytes(16).toString("hex")
  const rawNonce = crypto.randomBytes(16).toString("hex")
  const hashedNonce = crypto.createHash("sha256").update(rawNonce).digest("hex")

  const redirectUri = `${baseUrl}/api/auth/google/callback`
  const params = new URLSearchParams({
    client_id: clientId,
    redirect_uri: redirectUri,
    response_type: "code",
    scope: "openid email profile",
    state,
    nonce: hashedNonce,
    prompt: "select_account",
  })

  const response = NextResponse.redirect(
    `https://accounts.google.com/o/oauth2/v2/auth?${params.toString()}`
  )

  const isProd = !baseUrl.includes("localhost") && !baseUrl.includes("127.0.0.1")
  const cookieOpts = {
    httpOnly: true,
    secure: isProd,
    sameSite: "lax" as const,
    path: "/",
    maxAge: 600,
  }

  response.cookies.set("pg_oauth_state", state, cookieOpts)
  response.cookies.set("pg_oauth_nonce", rawNonce, cookieOpts)
  response.cookies.set("pg_oauth_next", safeNext, cookieOpts)

  return response
}
