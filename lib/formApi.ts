import "server-only";
import { NextResponse } from "next/server";
import type { ZodType } from "zod";
import { issuesToErrors } from "./schemas";
import { clientIp, isLimited } from "./rateLimit";
import { append, type Kind } from "./store";

/**
 * Shared handler for the public forms: size limit, rate limit, honeypot,
 * zod validation, then store. Never logs the submitted personal data.
 */
export async function handleSubmission(request: Request, kind: Kind, schema: ZodType): Promise<NextResponse> {
  if (Number(request.headers.get("content-length") ?? 0) > 20_000) {
    return NextResponse.json({ error: "too_large" }, { status: 413 });
  }
  if (isLimited(`${kind}:${clientIp(request)}`)) {
    return NextResponse.json({ error: "rate_limited" }, { status: 429 });
  }

  let body: Record<string, unknown>;
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json({ error: "bad_request" }, { status: 400 });
  }

  // Honeypot: real people never fill this hidden field. Pretend success to bots.
  if (typeof body.website === "string" && body.website.trim() !== "") {
    return NextResponse.json({ ok: true });
  }

  const parsed = schema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "validation", errors: issuesToErrors(parsed.error.issues) }, { status: 422 });
  }

  try {
    const row = await append(kind, { ...(parsed.data as Record<string, unknown>), consentAt: new Date().toISOString() });
    return NextResponse.json({ ok: true, id: row.id });
  } catch {
    return NextResponse.json({ error: "storage_unavailable" }, { status: 503 });
  }
}
