import { NextResponse } from "next/server";
import { ADMIN_COOKIE, adminEnabled, adminToken, passwordOk } from "@/lib/adminAuth";
import { clientIp, isLimited } from "@/lib/rateLimit";

export async function POST(request: Request) {
  const to = (path: string) => NextResponse.redirect(new URL(path, request.url), 303);
  if (!adminEnabled()) return to("/admin");
  if (isLimited(`admin:${clientIp(request)}`, 8, 10 * 60 * 1000)) return to("/admin?error=limit");

  const form = await request.formData();
  const password = String(form.get("password") ?? "");
  if (!passwordOk(password)) return to("/admin?error=1");

  const res = to("/admin");
  res.cookies.set(ADMIN_COOKIE, adminToken() as string, {
    httpOnly: true,
    sameSite: "strict",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 60 * 60 * 8,
  });
  return res;
}
