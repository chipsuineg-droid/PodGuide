import { cookies } from "next/headers"
import { NextResponse } from "next/server"
import { createClient } from "@/lib/supabase/server"

function getBaseUrl(request: Request): string {
  const { origin } = new URL(request.url)
  const host = request.headers.get("x-forwarded-host") || request.headers.get("host") || ""
  const isLocal = host.includes("localhost") || host.includes("127.0.0.1")
  return isLocal ? origin : "https://www.podguide.org.zw"
}

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)
  const code = searchParams.get("code")
  const state = searchParams.get("state")
  const oauthError = searchParams.get("error")

  const baseUrl = getBaseUrl(request)
  const cookieStore = await cookies()
  const savedState = cookieStore.get("pg_oauth_state")?.value
  const rawNonce = cookieStore.get("pg_oauth_nonce")?.value
  const rawNext = cookieStore.get("pg_oauth_next")?.value || "/dashboard"
  const safeNext = rawNext.startsWith("/") && !rawNext.startsWith("//") ? rawNext : "/dashboard"

  const clearAuthCookies = (res: NextResponse) => {
    res.cookies.delete("pg_oauth_state")
    res.cookies.delete("pg_oauth_nonce")
    res.cookies.delete("pg_oauth_next")
    return res
  }

  if (oauthError || !code || !state || !savedState || state !== savedState || !rawNonce) {
    return clearAuthCookies(NextResponse.redirect(`${baseUrl}/login?error=auth_failed`))
  }

  const clientId = process.env.GOOGLE_CLIENT_ID
  const clientSecret = process.env.GOOGLE_CLIENT_SECRET

  if (!clientId || !clientSecret) {
    return clearAuthCookies(NextResponse.redirect(`${baseUrl}/login?error=google_not_configured`))
  }

  try {
    const tokenRes = await fetch("https://oauth2.googleapis.com/token", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams({
        code,
        client_id: clientId,
        client_secret: clientSecret,
        redirect_uri: `${baseUrl}/api/auth/google/callback`,
        grant_type: "authorization_code",
      }).toString(),
    })

    if (!tokenRes.ok) {
      return clearAuthCookies(NextResponse.redirect(`${baseUrl}/login?error=auth_failed`))
    }

    const tokenData = (await tokenRes.json()) as {
      id_token?: string
      access_token?: string
    }

    if (!tokenData.id_token) {
      return clearAuthCookies(NextResponse.redirect(`${baseUrl}/login?error=auth_failed`))
    }

    const supabase = await createClient()
    const { data, error } = await supabase.auth.signInWithIdToken({
      provider: "google",
      token: tokenData.id_token,
      access_token: tokenData.access_token,
      nonce: rawNonce,
    })

    if (error || !data.user) {
      return clearAuthCookies(NextResponse.redirect(`${baseUrl}/login?error=auth_failed`))
    }

    const { data: profile } = await supabase
      .from("student_profiles")
      .select("onboarding_complete")
      .eq("user_id", data.user.id)
      .single()

    const destination = !profile?.onboarding_complete ? "/onboarding" : safeNext
    return clearAuthCookies(NextResponse.redirect(`${baseUrl}${destination}`))
  } catch {
    return clearAuthCookies(NextResponse.redirect(`${baseUrl}/login?error=auth_failed`))
  }
}
