import "server-only";
import { createHash, createHmac, timingSafeEqual } from "node:crypto";

/**
 * Single-password admin. ADMIN_PASSWORD comes from .env.local (see .env.example).
 * The cookie holds an HMAC derived from the password, not the password itself.
 * TODO(auth): move to a real login (e.g. Supabase Auth) when the data moves off the local file.
 */
export const ADMIN_COOKIE = "ds_admin";

export const adminEnabled = () => Boolean(process.env.ADMIN_PASSWORD);

export function adminToken(): string | null {
  const p = process.env.ADMIN_PASSWORD;
  if (!p) return null;
  return createHmac("sha256", p).update("deepshikha-admin-v1").digest("hex");
}

const safeEqual = (a: string, b: string) => {
  const ha = createHash("sha256").update(a).digest();
  const hb = createHash("sha256").update(b).digest();
  return timingSafeEqual(ha, hb);
};

export function passwordOk(input: string): boolean {
  const p = process.env.ADMIN_PASSWORD;
  return Boolean(p) && safeEqual(input, p as string);
}

export function tokenOk(token: string | undefined): boolean {
  const t = adminToken();
  return Boolean(t && token) && safeEqual(token as string, t as string);
}
