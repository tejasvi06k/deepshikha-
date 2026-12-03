import { N, sorted, type SurveyOption } from "@/content/survey-results";

const SHADES = ["bg-forest", "bg-lime", "bg-[#8FB8A8]", "bg-[#D9E8B0]", "bg-white", "bg-cream"];

/**
 * Tiny 100% stacked bar for "Who answered". The legend lists every option with its count
 * (zeros included), so meaning never depends on colour alone.
 */
export default function StackedBar({ title, options, of }: { title: string; options: SurveyOption[]; of: string }) {
  const rows = sorted(options);
  const shown = rows.filter((r) => r.count > 0);
  return (
    <figure className="min-w-0 rounded-3xl border border-line bg-white p-5">
      <figcaption className="mb-3 font-bold text-forest">{title}</figcaption>
      <div className="flex h-4 w-full overflow-hidden rounded-full ring-1 ring-line" aria-hidden="true">
        {shown.map((r, i) => (
          <span key={r.label} className={`${SHADES[i % SHADES.length]} h-full`} style={{ width: `${(r.count / N) * 100}%` }} />
        ))}
      </div>
      <ul className="mt-3 space-y-1.5 text-[14px] leading-snug">
        {rows.map((r) => {
          const i = shown.indexOf(r);
          return (
            <li key={r.label} className="flex items-start gap-2">
              <span
                aria-hidden="true"
                className={`mt-1 h-3 w-3 shrink-0 rounded-sm ring-1 ring-ink/20 ${i >= 0 ? SHADES[i % SHADES.length] : "bg-transparent"}`}
              />
              <span className={r.count === 0 ? "text-muted" : "text-ink"}>
                <strong className="tabular-nums">
                  {r.count} {of} {N}
                </strong>{" "}
                {r.label}
              </span>
            </li>
          );
        })}
      </ul>
    </figure>
  );
}
