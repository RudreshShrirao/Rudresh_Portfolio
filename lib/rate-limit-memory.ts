/**
 * Simple per-IP rate limit for serverless (best-effort; resets on cold starts).
 * For heavy traffic, use Upstash Redis + @upstash/ratelimit instead.
 */

type Bucket = { count: number; resetAt: number };

const WINDOW_MS = 15 * 60 * 1000;
/** Stricter cap to reduce spam; Turnstile blocks most bots. */
const MAX_REQUESTS = 3;
const store = new Map<string, Bucket>();

function prune() {
  const now = Date.now();
  for (const [ip, b] of store) {
    if (b.resetAt < now) store.delete(ip);
  }
}

export function rateLimitHit(ip: string): boolean {
  prune();
  const now = Date.now();
  let b = store.get(ip);
  if (!b || b.resetAt < now) {
    b = { count: 1, resetAt: now + WINDOW_MS };
    store.set(ip, b);
    return false;
  }
  b.count += 1;
  return b.count > MAX_REQUESTS;
}

export function getClientIp(request: Request): string {
  const xff = request.headers.get("x-forwarded-for");
  if (xff) return xff.split(",")[0]?.trim() || "unknown";
  const real = request.headers.get("x-real-ip");
  if (real) return real.trim();
  return "unknown";
}
