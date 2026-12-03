import { cookies } from "next/headers";
import { ADMIN_COOKIE, adminEnabled, tokenOk } from "@/lib/adminAuth";
import { KINDS, readAll, type Kind } from "@/lib/store";

export const dynamic = "force-dynamic";

const LABELS: Record<Kind, string> = {
  enquiry: "Enquiries",
  volunteer: "Volunteers",
  feedback: "Feedback",
  subscribe: "Updates sign-ups",
};

export default async function Admin({ searchParams }: { searchParams: Promise<{ kind?: string; error?: string }> }) {
  const sp = await searchParams;
  const jar = await cookies();

  if (!adminEnabled()) {
    return (
      <main className="mx-auto max-w-xl px-5 py-24">
        <h1 className="text-3xl font-bold text-forest">Admin is switched off</h1>
        <p className="mt-4 text-muted">
          Set <code className="rounded bg-white px-1.5 py-0.5">ADMIN_PASSWORD</code> in <code>.env.local</code> (see{" "}
          <code>.env.example</code>) and restart the server.
        </p>
      </main>
    );
  }

  if (!tokenOk(jar.get(ADMIN_COOKIE)?.value)) {
    return (
      <main className="mx-auto max-w-sm px-5 py-24">
        <h1 className="text-3xl font-bold text-forest">Deepshikha admin</h1>
        <form method="post" action="/api/admin/login" className="mt-8 space-y-4">
          <label htmlFor="pw" className="block text-sm font-bold text-forest">
            Password
          </label>
          <input
            id="pw"
            name="password"
            type="password"
            required
            autoComplete="current-password"
            className="w-full rounded-2xl border border-forest/30 bg-white px-4 py-3 text-base outline-none focus:ring-2 focus:ring-forest"
          />
          {sp.error && (
            <p role="alert" className="text-sm font-semibold text-ink">
              {sp.error === "limit" ? "Too many tries. Please wait a few minutes." : "That password is not correct."}
            </p>
          )}
          <button className="min-h-11 rounded-full bg-forest px-6 font-semibold text-white">Sign in</button>
        </form>
      </main>
    );
  }

  const kind = (KINDS as string[]).includes(sp.kind ?? "") ? (sp.kind as Kind) : "enquiry";
  const rows = await readAll(kind);
  const columns = Array.from(new Set(rows.flatMap((r) => Object.keys(r)))).filter((c) => c !== "id");

  return (
    <main className="mx-auto max-w-7xl px-5 py-10">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h1 className="text-3xl font-bold text-forest">Submissions</h1>
        <form method="post" action="/api/admin/logout">
          <button className="rounded-full border border-forest/50 px-5 py-2 text-sm font-semibold text-forest">Sign out</button>
        </form>
      </div>

      <nav aria-label="Submission type" className="mt-6 flex flex-wrap gap-2">
        {KINDS.map((k) => (
          <a
            key={k}
            href={`/admin?kind=${k}`}
            aria-current={k === kind ? "page" : undefined}
            className={`rounded-full px-5 py-2 text-sm font-bold ${k === kind ? "bg-forest text-white" : "bg-white text-forest ring-1 ring-forest/30"}`}
          >
            {LABELS[k]}
          </a>
        ))}
      </nav>

      <div className="mt-6 flex flex-wrap items-center gap-4">
        <p className="font-semibold text-ink">
          {rows.length} {rows.length === 1 ? "entry" : "entries"} (newest first)
        </p>
        <a
          href={`/api/admin/export?kind=${kind}`}
          className="rounded-full bg-lime px-5 py-2 text-sm font-bold text-ink"
        >
          Export CSV
        </a>
      </div>
      <p className="mt-2 text-sm text-muted">
        This data is personal. Handle it carefully and share it only with authorised Deepshikha staff.
      </p>

      {rows.length === 0 ? (
        <p className="mt-10 rounded-3xl bg-white p-8 text-muted">Nothing here yet.</p>
      ) : (
        <div className="mt-6 overflow-x-auto rounded-3xl bg-white ring-1 ring-line">
          <table className="min-w-full text-left text-sm">
            <thead className="bg-forest text-white">
              <tr>
                {columns.map((c) => (
                  <th key={c} scope="col" className="whitespace-nowrap px-4 py-3 font-bold">
                    {c}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((r) => (
                <tr key={r.id} className="border-t border-line align-top">
                  {columns.map((c) => (
                    <td key={c} className="max-w-xs px-4 py-3">
                      {Array.isArray(r[c]) ? (r[c] as unknown[]).join(", ") : String(r[c] ?? "")}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </main>
  );
}
