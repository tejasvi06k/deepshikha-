import { fmt } from "@/content/site";
import { N, pct, sorted, type SurveyOption } from "@/content/survey-results";
import Reveal from "../Reveal";

export interface ChartLabels {
  of: string;
  multiNote: string;
  chartAlt: string;
  tableCaption: string;
  optionHead: string;
  countHead: string;
}

/**
 * Accessible horizontal bar chart (plain HTML/CSS, no chart library).
 * - Visual part: role="img" with a descriptive aria-label.
 * - Screen-reader part: a visually hidden data table with every value.
 * - Sorted by count, labels always visible, count at the bar end ("7 of 13"), % in small type.
 * - Bar length = share of all respondents (n), so multi-select bars stay comparable.
 * Bars grow when revealed; static under reduced motion or without JavaScript.
 */
export default function BarChart({
  title,
  options,
  multi,
  labels,
  tone = "light",
  keepOrder = false,
}: {
  title: string;
  options: SurveyOption[];
  multi: boolean;
  labels: ChartLabels;
  tone?: "light" | "dark";
  /** keep the given order (for 1 to 5 scales) instead of sorting by count */
  keepOrder?: boolean;
}) {
  const rows = keepOrder ? options : sorted(options);
  const dark = tone === "dark";
  const items = rows.map((r) => `${r.label} ${r.count} ${labels.of} ${N}`).join("; ");

  return (
    <figure className="min-w-0">
      <figcaption className={`mb-3 font-bold leading-snug ${dark ? "text-white" : "text-forest"}`}>
        {title}
        {multi && (
          <span className={`block text-sm font-semibold ${dark ? "text-ondark" : "text-muted"}`}>
            {fmt(labels.multiNote, { n: N })}
          </span>
        )}
      </figcaption>

      <Reveal>
        <div role="img" aria-label={fmt(labels.chartAlt, { title, items })}>
          <ul className="space-y-2.5" aria-hidden="true">
            {rows.map((r, i) => (
              <li key={r.label} className="grid gap-1 md:grid-cols-[minmax(0,15rem)_1fr] md:items-center md:gap-4">
                <span className={`text-[15px] leading-snug ${dark ? "text-white" : "text-ink"}`}>{r.label}</span>
                <span className="flex items-center gap-3">
                  <span className={`relative h-3.5 flex-1 overflow-hidden rounded-full ${dark ? "bg-white/15" : "bg-forest/10"}`}>
                    <span
                      className={`bar-grow absolute inset-y-0 left-0 rounded-full ${dark ? "bg-lime" : "bg-forest"}`}
                      style={{ width: `${(r.count / N) * 100}%`, ["--bd" as string]: `${0.1 + i * 0.07}s` }}
                    />
                  </span>
                  <span className={`w-24 shrink-0 text-right text-[15px] font-bold tabular-nums ${dark ? "text-white" : "text-forest"}`}>
                    {r.count} {labels.of} {N}
                    <span className={`block text-xs font-semibold ${dark ? "text-ondark" : "text-muted"}`}>{pct(r.count)}</span>
                  </span>
                </span>
              </li>
            ))}
          </ul>
        </div>
      </Reveal>

      {/* wrapper carries sr-only: a <table> can't shrink below its content and would overflow on phones */}
      <div className="sr-only">
      <table>
        <caption>{fmt(labels.tableCaption, { title })}</caption>
        <thead>
          <tr>
            <th scope="col">{labels.optionHead}</th>
            <th scope="col">{labels.countHead}</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r.label}>
              <th scope="row">{r.label}</th>
              <td>
                {r.count} {labels.of} {N} ({pct(r.count)})
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      </div>
    </figure>
  );
}
