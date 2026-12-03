import "server-only";

/**
 * Basic in-memory rate limiter (per server instance).
 * Good enough to blunt casual spam. TODO(scale): use a shared store (e.g. Upstash Redis)
 * if the site runs on several serverless instances.
 */
const hits = new Map<string, number[]>();

export function isLimited(key: string, max = 6, windowMs = 10 * 60 * 1000): boolean {
  const now = Date.now();
  const recent = (hits.get(key) ?? []).filter((t) => now - t < windowMs);
  if (recent.length >= max) {
    hits.set(key, recent);
    return true;
  }
  recent.push(now);
  hits.set(key, recent);
  if (hits.size > 5000) hits.clear(); // keep memory bounded
  return false;
}

export function clientIp(request: Request): string {
  return request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || request.headers.get("x-real-ip") || "local";
}
