import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import { ADMIN_COOKIE, tokenOk } from "@/lib/adminAuth";
import { KINDS, readAll, type Kind } from "@/lib/store";

export const dynamic = "force-dynamic";

/** CSV cells starting with = + - @ are prefixed so spreadsheets never run them as formulas. */
function cell(v: unknown): string {
  let s = Array.isArray(v) ? v.join("; ") : v === null || v === undefined ? "" : String(v);
  if (/^[=+\-@\t\r]/.test(s)) s = "'" + s;
  return `"${s.replace(/"/g, '""')}"`;
}

export async function GET(request: Request) {
  const jar = await cookies();
  if (!tokenOk(jar.get(ADMIN_COOKIE)?.value)) {
    return NextResponse.json({ error: "unauthorised" }, { status: 401 });
  }
  const kind = new URL(request.url).searchParams.get("kind") as Kind;
  if (!KINDS.includes(kind)) return NextResponse.json({ error: "unknown kind" }, { status: 400 });

  const rows = await readAll(kind);
  const columns = Array.from(new Set(rows.flatMap((r) => Object.keys(r))));
  const lines = [columns.map(cell).join(",")];
  for (const r of rows) lines.push(columns.map((c) => cell(r[c])).join(","));

  return new NextResponse("﻿" + lines.join("\r\n"), {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": `attachment; filename="deepshikha-${kind}-${new Date().toISOString().slice(0, 10)}.csv"`,
      "Cache-Control": "no-store",
    },
  });
}
