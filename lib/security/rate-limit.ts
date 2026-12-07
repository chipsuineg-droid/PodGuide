/**
 * Sliding-window in-memory rate limiter with lazy eviction (no background timers).
 * Keyed by authenticated user ID where possible so students sharing campus Wi-Fi
 * do not exhaust each other's quota.
 */

interface Bucket {
  count: number
  resetAt: number
}

const store = new Map<string, Bucket>()
const MAX_BUCKETS = 10_000

export function checkRateLimit(
  key: string,
  limit: number,
  windowMs: number
): { allowed: boolean; retryAfterSeconds: number } {
  const now = Date.now()

  // Lazy eviction when map grows large
  if (store.size > MAX_BUCKETS) {
    for (const [k, v] of store.entries()) {
      if (now > v.resetAt) store.delete(k)
    }
  }

  const existing = store.get(key)
  if (!existing || now > existing.resetAt) {
    store.set(key, { count: 1, resetAt: now + windowMs })
    return { allowed: true, retryAfterSeconds: 0 }
  }

  if (existing.count >= limit) {
    return {
      allowed: false,
      retryAfterSeconds: Math.max(1, Math.ceil((existing.resetAt - now) / 1000)),
    }
  }

  existing.count += 1
  return { allowed: true, retryAfterSeconds: 0 }
}

export function getClientIp(req: Request): string {
  return (
    req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    req.headers.get("x-real-ip") ||
    "127.0.0.1"
  )
}
