import { fmt, getCopy, href, internship, photos, type Lang } from "@/content/site";
import { N as SURVEY_N, headline } from "@/content/survey-results";
import Button from "../Button";
import { Em } from "../Section";
import PhotoStack, { type Frame } from "./PhotoStack";
import StatCount from "./StatCount";

/**
 * INTERNSHIP SPOTLIGHT: the first screen of the home page (toggle with
 * SHOW_INTERNSHIP_SPOTLIGHT in content/site.ts). Verified facts only; results stay
 * as placeholders until real data is added to content/site.ts.
 * Text animates with pure CSS (.rise), so it is readable before any JavaScript runs.
 */
export default function InternshipSpotlight({ lang }: { lang: Lang }) {
  const t = getCopy(lang);
  const s = t.spotlight;
  const r = internship.results;

  const frames: Frame[] = internship.spotlightPhotos.map(({ id, area }) => {
    const p = photos[id];
    const c = t.photos[id];
    return {
      id,
      src: p.src,
      alt: c.alt,
      caption: c.caption,
      month: new Date(`${p.date}T00:00:00`).toLocaleDateString(lang === "hi" ? "hi-IN" : "en-IN", {
        month: "short",
        year: "numeric",
      }),
      area,
      intern: c.intern,
    };
  });

  const stats: { value: number; label: string; prefixLabel?: boolean; source?: string }[] = [
    { value: internship.days, label: s.stats.days },
    { value: internship.areas, label: s.stats.areas },
    { value: Object.keys(photos).length, label: s.stats.activities },
    { value: internship.surveyQuestionCount, label: s.stats.survey, prefixLabel: true },
  ];
  // pilot community survey: count read from content/survey-results.json
  stats.push({ value: SURVEY_N, label: s.stats.surveyResponses });
  if (r.enquiries !== null) stats.push({ value: r.enquiries, label: s.stats.enquiries, source: r.enquiriesSource });

  const steps = [
    { label: s.problemLabel, text: s.problem },
    { label: s.solutionLabel, text: s.solution },
    {
      label: s.evidenceLabel,
      text: r.evidenceLine ?? fmt(t.verification.evidenceSurvey, { n: SURVEY_N, a: headline("h1").value }),
      links: [
        { href: href(lang, "/survey-results"), label: t.verification.resultsLink, arrow: "→" },
        { href: "#verification", label: t.verification.evidenceLink, arrow: "↓" },
      ],
    },
  ];

  return (
    <section
      id="internship-spotlight"
      aria-labelledby="spotlight-title"
      data-theme="dark"
      className="relative overflow-hidden bg-forest text-white"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-40 top-24 h-[36rem] w-[36rem] rounded-full"
        style={{ background: "radial-gradient(closest-side, rgba(200,241,105,0.12), rgba(200,241,105,0) 100%)" }}
      />

      <div className="relative mx-auto flex min-h-[100svh] max-w-7xl flex-col px-5 pb-8 pt-28 sm:px-8 lg:pt-32">
        {/* Mobile order: headline, photos, intern card + stats + buttons. Desktop: text left, photos right. */}
        <div className="grid flex-1 items-start gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:gap-x-12 lg:gap-y-0">
          {/* LEFT (top): headline */}
          <div className="lg:col-start-1 lg:row-start-1">
            <p className="rise inline-flex items-center gap-2 rounded-full bg-lime px-4 py-1.5 text-[13px] font-bold text-ink" style={{ ["--d" as string]: "0s" }}>
              <span aria-hidden="true" className="h-2 w-2 rounded-full bg-forest" />
              {s.pill}
            </p>

            <h1
              id="spotlight-title"
              className="rise mt-6 text-[clamp(2.6rem,6.2vw,5.25rem)] font-normal leading-[1.04] tracking-[-0.035em]"
              style={{ ["--d" as string]: "0.15s" }}
            >
              {s.titleStart} <Em tone="dark" mode="load">{s.titleEm}</Em>
              {s.titleEnd ? ` ${s.titleEnd}` : ""}
            </h1>
            <p className="rise mt-5 max-w-xl text-lg leading-relaxed text-ondark sm:text-xl" style={{ ["--d" as string]: "0.35s" }}>
              {s.sub}
            </p>
          </div>

          {/* RIGHT: auto-advancing photo stack + six-area ticker */}
          <div className="rise lg:col-start-2 lg:row-span-2 lg:row-start-1" style={{ ["--d" as string]: "0.3s" }}>
            <PhotoStack
              frames={frames}
              areas={s.areas}
              labels={{
                gallery: s.gallery,
                pause: s.pause,
                play: s.play,
                prev: s.prev,
                next: s.next,
                slide: s.slide,
                area: s.area,
                areasTitle: s.areasTitle,
                internLabel: t.journey.internLabel,
                privacy: t.journey.privacyNote,
              }}
            />
          </div>

          {/* LEFT (bottom): intern card, stats, actions */}
          <div className="lg:col-start-1 lg:row-start-2">
            {/* intern card */}
            <div
              className="rise flex max-w-xl items-center gap-4 rounded-3xl border border-white/15 bg-white/[0.06] p-4 sm:p-5"
              style={{ ["--d" as string]: "0.55s" }}
            >
              <span aria-hidden="true" className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-lime text-xl font-extrabold text-ink">
                TK
              </span>
              <div>
                <p className="text-xl font-bold leading-tight">{internship.internName}</p>
                <p className="text-[15px] font-semibold text-lime">{s.internRole}</p>
                <p className="mt-0.5 text-sm leading-snug text-ondark">{s.internMeta}</p>
              </div>
            </div>

            {/* stat chips (verified only) */}
            <ul className="rise mt-6 flex flex-wrap gap-2.5" style={{ ["--d" as string]: "0.75s" }}>
              {stats.map((st, i) => (
                <li key={st.label} className="rounded-2xl border border-lime/40 bg-white/[0.04] px-4 py-2.5">
                  <span className="text-2xl font-extrabold leading-none text-lime">
                    <StatCount value={st.value} delay={700 + i * 150} />
                  </span>
                  <span className={`${st.prefixLabel ? "" : "ml-1.5"} text-sm font-semibold text-white`}>{st.label}</span>
                  {st.source && <span className="block text-xs text-ondark">{s.source}: {st.source}</span>}
                </li>
              ))}
            </ul>

            <div className="rise mt-8 flex flex-wrap items-center gap-3" style={{ ["--d" as string]: "0.95s" }}>
              <Button href={href(lang, "/our-journey")} variant="primary" size="lg">
                {s.ctaJourney}
              </Button>
              <Button href="#deepshikha" variant="outline-dark" icon={false} size="lg">
                {s.ctaSkip}
              </Button>
            </div>
            <p className="rise mt-4" style={{ ["--d" as string]: "1.05s" }}>
              <a href={href(lang, "/survey")} className="font-semibold text-lime underline underline-offset-4">
                {s.surveyLink}
              </a>
            </p>
          </div>

        </div>

        {/* PROBLEM -> SOLUTION -> EVIDENCE */}
        <ol className="mt-10 grid gap-3 md:grid-cols-3">
          {steps.map((st, i) => (
            <li
              key={st.label}
              className="rise relative rounded-2xl border border-white/15 bg-white/[0.05] p-4"
              style={{ ["--d" as string]: `${1.2 + i * 0.2}s` }}
            >
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-lime">
                {i + 1}. {st.label}
                {i < 2 && <span aria-hidden="true" className="ml-2 hidden md:inline">→</span>}
              </p>
              <p className="mt-1 text-[15px] leading-snug text-white">{st.text}</p>
              {"links" in st && st.links && (
                <span className="mt-1 flex flex-wrap gap-x-4">
                  {st.links.map((lk) => (
                    <a key={lk.href} href={lk.href} className="inline-flex min-h-11 items-center gap-1 font-semibold text-lime underline underline-offset-4">
                      {lk.label} <span aria-hidden="true">{lk.arrow}</span>
                    </a>
                  ))}
                </span>
              )}
            </li>
          ))}
        </ol>

        <div className="mt-6 flex flex-col items-start justify-between gap-4 border-t border-white/15 pt-5 text-[13px] text-ondark md:flex-row md:items-center">
          <div className="space-y-0.5">
            <p>{fmt(s.creditIntern, { name: internship.internName })}</p>
            <p>{fmt(s.creditDev, { name: internship.developerName })}</p>
            <p>{s.privacy}</p>
          </div>
          <a href="#deepshikha" className="inline-flex items-center gap-2 font-semibold text-white">
            {s.scrollCue}
            <span aria-hidden="true" className="cue inline-block">↓</span>
          </a>
        </div>
      </div>
    </section>
  );
}
