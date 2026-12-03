import { getCopy, type Lang } from "@/content/site";
import { N, pct, survey } from "@/content/survey-results";
import StatCount from "../spotlight/StatCount";

/**
 * The five survey headlines ("7 of 13 …"). Numbers come only from survey-results.json;
 * they count up once on load (static under reduced motion / without JavaScript).
 */
export default function HeadlineCards({ lang, tone = "dark", compact = false }: { lang: Lang; tone?: "dark" | "light"; compact?: boolean }) {
  const r = getCopy(lang).surveyResults;
  const dark = tone === "dark";
  return (
    <ul className={`grid gap-3 ${compact ? "sm:grid-cols-2 lg:grid-cols-5" : "sm:grid-cols-2 lg:grid-cols-5"}`}>
      {survey.headlines.map((h, i) => (
        <li
          key={h.id}
          className={`rounded-3xl p-5 ${dark ? "border border-white/15 bg-white/[0.06] text-white" : "border border-line bg-white text-ink"}`}
        >
          <p className={`text-3xl font-extrabold leading-none tabular-nums ${dark ? "text-lime" : "text-forest"}`}>
            <StatCount value={h.value} delay={300 + i * 150} />
            <span className={`ml-1 text-lg font-bold ${dark ? "text-white" : "text-ink"}`}>
              {r.of} {N}
            </span>
          </p>
          <p className={`mt-1 text-xs font-semibold ${dark ? "text-ondark" : "text-muted"}`}>{pct(h.value)}</p>
          <p className={`mt-2 text-[15px] leading-snug ${dark ? "text-ondark" : "text-ink/85"}`}>{r.headlineText[h.id] ?? h.text}</p>
        </li>
      ))}
    </ul>
  );
}
