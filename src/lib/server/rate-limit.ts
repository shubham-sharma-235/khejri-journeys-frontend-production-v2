import "server-only";

/**
 * Simple sliding-window rate limiter held in memory.
 *
 * On Vercel each serverless instance keeps its own memory, so this limits
 * bursts per instance rather than globally. It is a reasonable first line
 * of defence for a low-traffic enquiry form. For a global limit, replace
 * `checkRateLimit` with a shared store such as Upstash Redis
 * (@upstash/ratelimit) — the call site in the route handler stays the same.
 */

type Bucket = { hits: number[] };
const buckets = new Map<string, Bucket>();

export type RateLimitResult = { allowed: boolean; retryAfterSeconds: number };

export function checkRateLimit(key: string, { limit = 5, windowMs = 10 * 60 * 1000 } = {}): RateLimitResult {
  const now = Date.now();
  const bucket = buckets.get(key) ?? { hits: [] };
  bucket.hits = bucket.hits.filter((t) => now - t < windowMs);

  if (bucket.hits.length >= limit) {
    const retryAfterSeconds = Math.ceil((windowMs - (now - bucket.hits[0])) / 1000);
    buckets.set(key, bucket);
    return { allowed: false, retryAfterSeconds };
  }

  bucket.hits.push(now);
  buckets.set(key, bucket);

  // Opportunistic clean-up so the map cannot grow without bound
  if (buckets.size > 5000) {
    for (const [k, b] of buckets) {
      if (b.hits.every((t) => now - t >= windowMs)) buckets.delete(k);
    }
  }
  return { allowed: true, retryAfterSeconds: 0 };
}

export function clientIp(headers: Headers): string {
  const forwarded = headers.get("x-forwarded-for");
  if (forwarded) return forwarded.split(",")[0].trim();
  return headers.get("x-real-ip") ?? "unknown";
}
