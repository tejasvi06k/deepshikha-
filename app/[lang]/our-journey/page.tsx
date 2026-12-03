import type { Metadata } from "next";
import Image from "next/image";
import QRCode from "qrcode";
import Button from "@/components/Button";
import HowWeHelp from "@/components/HowWeHelp";
import JourneyPhoto from "@/components/JourneyPhoto";
import Reveal from "@/components/Reveal";
import { Em, Eyebrow } from "@/components/Section";
import SectionProgress from "@/components/journey/SectionProgress";
import VerificationCard from "@/components/verification/VerificationCard";
import HeadlineCards from "@/components/survey/HeadlineCards";
import Link from "next/link";
import { N as SURVEY_N } from "@/content/survey-results";
import { Check, iconMap } from "@/components/icons";
import { fmt, getCopy, href, internship, photos, site, type Lang, type PhotoId } from "@/content/site";
import type { IconName } from "@/content/types";
import { pageMetadata } from "@/lib/meta";

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const lang = (await params).lang as Lang;
  const j = getCopy(lang).journey;
  return pageMetadata(lang, "/our-journey", j.metaTitle, j.metaDescription);
}

const AREA_ICONS: IconName[] = ["shapes", "heart", "book", "sensory", "megaphone", "users"];

function H2({ id, children }: { id: string; children: React.ReactNode }) {
  return (
    <h2 id={id} className="text-[clamp(2rem,4.5vw,3rem)] font-medium leading-tight tracking-[-0.02em] text-forest">
      {children}
    </h2>
  );
}

/**
 * The full internship case study. Verified facts only (completion letter + internship report).
 * No individual child details anywhere; results stay "[Add: results]" until real data is in content/site.ts.
 */
export default async function OurJourney({ params }: { params: Promise<{ lang: string }> }) {
  const lang = (await params).lang as Lang;
  const t = getCopy(lang);
  const j = t.journey;
  const r = internship.results;
  const hero = photos[j.heroPhoto as PhotoId];
  const heroCopy = t.photos[j.heroPhoto];
  const surveyUrl = `${site.url}${href(lang, "/survey")}`;
  const surveyQr = await QRCode.toString(surveyUrl, {
    type: "svg",
    margin: 1,
    errorCorrectionLevel: "M",
    color: { dark: "#0C4A3B", light: "#FFFFFF" },
  });

  const evidence = [
    { label: j.evidenceCards.survey, value: SURVEY_N as number | null, source: fmt(t.surveyResults.pilot, { n: SURVEY_N }) },
    { label: j.evidenceCards.feedback, value: r.feedbackResponses, source: r.feedbackSource },
    { label: j.evidenceCards.enquiries, value: r.enquiries, source: r.enquiriesSource },
  ];

  return (
    <div className="pb-24">
      {/* 1. HERO */}
      <section aria-labelledby="journey-title" className="bg-cream">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 pb-16 pt-32 sm:px-8 lg:grid-cols-[1.05fr_0.95fr] lg:pt-40">
          <div>
            <Eyebrow tone="light">{j.eyebrow}</Eyebrow>
            <h1 id="journey-title" className="text-[clamp(2.5rem,6vw,4.25rem)] font-medium leading-[1.05] tracking-[-0.03em] text-forest">
              {j.titleStart} <Em tone="light" mode="load">{j.titleEm}</Em>
            </h1>
            <p className="mt-5 text-lg leading-relaxed text-ink/85">{j.intro}</p>
            <p className="mt-2 text-lg leading-relaxed text-muted">{j.focus}</p>
            <dl className="mt-7 grid gap-3 rounded-3xl border border-line bg-white p-5 sm:grid-cols-2">
              {j.facts.map((f) => (
                <div key={f.label}>
                  <dt className="text-xs font-bold uppercase tracking-[0.12em] text-muted">{f.label}</dt>
                  <dd className="mt-0.5 font-semibold leading-snug text-forest">{f.value}</dd>
                </div>
              ))}
            </dl>
          </div>
          <figure className="overflow-hidden rounded-[2rem] border border-line bg-white shadow-[0_30px_70px_-40px_rgba(12,74,59,0.6)]">
            <div className="relative">
              <Image
                src={hero.src}
                width={hero.width}
                height={hero.height}
                alt={heroCopy.alt}
                priority
                fetchPriority="high"
                sizes="(min-width: 1024px) 45vw, 92vw"
                className="h-auto w-full"
              />
              <span className="absolute left-3 top-3 rounded-full bg-white/95 px-3 py-1 text-xs font-bold text-forest shadow-sm">
                {j.internLabel}
              </span>
            </div>
            <figcaption className="px-5 py-3 text-sm text-muted">
              <span className="font-semibold text-ink">{heroCopy.caption}</span> · {j.privacyNote}
            </figcaption>
          </figure>
        </div>
      </section>

      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        {/* timeline */}
        <section aria-label={j.timelineTitle} className="pt-16">
          <HowWeHelp how={{ title: j.timelineTitle, steps: j.timeline }} level={2} />
        </section>

        {/* 2. PROBLEMS */}
        <section aria-labelledby="problems-title" className="mt-20">
          <H2 id="problems-title">{j.problemsTitle}</H2>
          <p className="mt-3 max-w-2xl text-lg text-muted">{j.problemsIntro}</p>
          <ol className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {j.problems.map((p, i) => (
              <li key={p.title}>
                <Reveal delay={(i % 3) * 0.08} className="h-full">
                  <article className="h-full rounded-[28px] border border-line bg-white p-6">
                    <p className="text-sm font-bold text-forest">
                      P{i + 1} <span className="font-semibold text-muted">· {j.reportRef}: {p.ref}</span>
                    </p>
                    <h3 className="mt-2 text-xl font-bold text-forest">{p.title}</h3>
                    <p className="mt-2 leading-relaxed text-ink/85">{p.text}</p>
                  </article>
                </Reveal>
              </li>
            ))}
          </ol>
        </section>

        {/* 3. WHAT WAS DONE (sticky progress on desktop) */}
        <section aria-labelledby="contrib-title" className="mt-24">
          <H2 id="contrib-title">{j.contributionsTitle}</H2>
          <div className="mt-10 grid gap-10 lg:grid-cols-[13rem_1fr]">
            <SectionProgress
              label={j.progressLabel}
              items={j.contributions.map((c) => ({ id: `area-${c.id}`, title: c.title }))}
            />
            <ol className="space-y-16">
              {j.contributions.map((c, i) => {
                const Icon = iconMap[AREA_ICONS[i]];
                const flip = i % 2 === 1;
                return (
                  <li key={c.id} id={`area-${c.id}`} className="scroll-mt-28">
                    <Reveal>
                      <article className={`grid items-start gap-6 ${c.photos.length ? "md:grid-cols-2" : ""}`}>
                        <div className={flip && c.photos.length ? "md:order-2" : ""}>
                          <div className="flex items-center gap-3">
                            <span className="grid h-12 w-12 place-items-center rounded-2xl bg-lime text-forest">
                              <Icon className="h-6 w-6" />
                            </span>
                            <span className="text-sm font-bold uppercase tracking-[0.12em] text-muted">
                              {t.spotlight.area} {i + 1}
                            </span>
                          </div>
                          <h3 className="mt-4 text-2xl font-bold text-forest sm:text-3xl">{c.title}</h3>
                          <p className="mt-3 text-lg leading-relaxed text-ink/85">{c.text}</p>
                        </div>
                        {c.photos.length > 0 && (
                          <div>
                            <div className={`grid gap-4 ${c.photos.length > 1 ? "sm:grid-cols-2" : ""}`}>
                              {c.photos.map((p) => (
                                <JourneyPhoto key={p} id={p} lang={lang} single={c.photos.length === 1} />
                              ))}
                            </div>
                            <p className="mt-2 text-[13px] text-muted">{j.privacyNote}</p>
                          </div>
                        )}
                      </article>
                    </Reveal>
                  </li>
                );
              })}
            </ol>
          </div>
        </section>

        {/* achieved (aggregate only) */}
        <section aria-labelledby="achieved-title" data-theme="dark" className="mt-20 rounded-[2rem] bg-forest p-8 text-white sm:p-10">
          <h2 id="achieved-title" className="text-[clamp(1.8rem,4vw,2.6rem)] font-medium leading-tight">
            {j.achievedTitle}
          </h2>
          <ul className="mt-6 space-y-4">
            {j.achieved.map((a) => (
              <li key={a} className="flex gap-3 text-lg leading-snug text-ondark">
                <span className="mt-0.5 grid h-7 w-7 shrink-0 place-items-center rounded-full bg-lime text-ink">
                  <Check className="h-4 w-4" />
                </span>
                {a}
              </li>
            ))}
          </ul>
          <p className="mt-6 border-t border-white/15 pt-4 text-[15px] text-ondark">{j.achievedNote}</p>
        </section>

        {/* 4. SOLUTION */}
        <section aria-labelledby="solution-title" className="mt-24">
          <H2 id="solution-title">{j.solutionTitle}</H2>
          <p className="mt-3 max-w-2xl text-lg text-muted">{j.solutionIntro}</p>

          <div className="mt-8 hidden overflow-hidden rounded-[2rem] border border-line md:block">
            <table className="w-full text-left">
              <thead className="bg-forest text-white">
                <tr>
                  <th scope="col" className="px-5 py-4 font-bold">{j.solutionHead.problem}</th>
                  <th scope="col" className="px-5 py-4 font-bold">{j.solutionHead.feature}</th>
                  <th scope="col" className="px-5 py-4 font-bold">{j.solutionHead.why}</th>
                </tr>
              </thead>
              <tbody>
                {j.solution.map((row, i) => (
                  <tr key={row.problem} className="border-t border-line bg-white align-top even:bg-cream/50">
                    <th scope="row" className="px-5 py-4 font-semibold text-forest">
                      P{i + 1}. {row.problem}
                    </th>
                    <td className="px-5 py-4 font-semibold text-ink">{row.feature}</td>
                    <td className="px-5 py-4 text-ink/85">{row.why}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <ol className="mt-8 space-y-4 md:hidden">
            {j.solution.map((row, i) => (
              <li key={row.problem} className="rounded-3xl border border-line bg-white p-5">
                <p className="text-sm font-bold text-forest">
                  P{i + 1}. {row.problem}
                </p>
                <p className="mt-2 text-xs font-bold uppercase tracking-[0.12em] text-muted">{j.solutionHead.feature}</p>
                <p className="font-semibold text-ink">{row.feature}</p>
                <p className="mt-2 text-xs font-bold uppercase tracking-[0.12em] text-muted">{j.solutionHead.why}</p>
                <p className="text-ink/85">{row.why}</p>
              </li>
            ))}
          </ol>
        </section>

        {/* 5. EVIDENCE */}
        <section aria-labelledby="evidence-title" className="mt-24">
          <H2 id="evidence-title">{j.evidenceSectionTitle}</H2>
          <p className="mt-3 max-w-2xl text-lg text-muted">{j.evidenceIntro}</p>
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {evidence.map((e) => (
              <div key={e.label} className="rounded-[28px] border border-line bg-white p-6">
                <p className="text-sm font-bold uppercase tracking-[0.12em] text-muted">{e.label}</p>
                {e.value === null ? (
                  <p className="mt-3 rounded-2xl border-2 border-dashed border-forest/30 px-4 py-3 font-semibold text-muted">
                    {j.emptyResult}
                  </p>
                ) : (
                  <>
                    <p className="mt-2 text-4xl font-extrabold text-forest">{e.value}</p>
                    {e.source && <p className="mt-1 text-sm text-muted">{e.source}</p>}
                  </>
                )}
              </div>
            ))}
          </div>

          <div className="mt-8">
            <h3 className="mb-3 text-sm font-bold uppercase tracking-[0.14em] text-muted">{t.surveyResults.headlinesTitle}</h3>
            <HeadlineCards lang={lang} tone="light" compact />
            <p className="mt-3">
              <Link href={href(lang, "/survey-results")} className="inline-flex min-h-11 items-center gap-1 font-semibold text-forest underline underline-offset-4">
                {t.verification.resultsLink} <span aria-hidden="true">→</span>
              </Link>
            </p>
          </div>

          <div data-theme="dark" className="mt-6 grid items-center gap-6 rounded-[2rem] bg-forest p-7 text-white sm:p-9 md:grid-cols-[1fr_auto]">
            <div>
              <h3 className="text-2xl font-semibold">{j.surveyCtaTitle}</h3>
              <p className="mt-2 max-w-xl text-ondark">{j.surveyCtaText}</p>
              <div className="mt-5">
                <Button href={href(lang, "/survey")} variant="primary">
                  {j.surveyCtaButton}
                </Button>
              </div>
            </div>
            <figure className="w-40 rounded-2xl bg-white p-3 text-center sm:w-44">
              <div dangerouslySetInnerHTML={{ __html: surveyQr }} role="img" aria-label={j.surveyQr} />
              <figcaption className="mt-1 text-[11px] font-semibold leading-tight text-forest">{j.surveyQr}</figcaption>
            </figure>
          </div>
        </section>

        {/* 6. SKILLS */}
        <section aria-labelledby="skills-title" className="mt-24">
          <H2 id="skills-title">{j.skillsTitle}</H2>
          <ul className="mt-8 grid gap-3 sm:grid-cols-2">
            {j.skills.map((s) => (
              <li key={s.name} className="flex items-start gap-3 rounded-2xl border border-line bg-white p-4">
                <span className="shrink-0 rounded-full bg-lime px-3 py-1 text-sm font-bold text-ink">{s.name}</span>
                <span className="pt-0.5 text-[15px] leading-snug text-ink/85">{s.text}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* 7. CREDITS */}
        <section aria-labelledby="credits-title" className="mt-24 grid gap-4 md:grid-cols-2">
          <div className="rounded-[2rem] border border-line bg-cream p-7 md:col-span-2">
            <H2 id="credits-title">{j.creditsTitle}</H2>
            <ul className="mt-5 space-y-1.5 text-lg text-ink">
              <li className="font-semibold">{fmt(t.spotlight.creditIntern, { name: internship.internName })}</li>
              <li className="font-semibold">{fmt(t.spotlight.creditDev, { name: internship.developerName })}</li>
              <li>{j.deepshikhaLine}</li>
              <li>{j.supervisorLine}</li>
            </ul>
            <p className="mt-5 max-w-3xl leading-relaxed text-ink/85">{j.thanks}</p>
          </div>
          <div className="rounded-[2rem] border border-line bg-white p-7 md:col-span-2">
            <h3 className="text-xl font-bold text-forest">{j.evidenceTitle}</h3>
            <p className="mt-2 leading-relaxed text-ink/85">{j.evidence}</p>
          </div>
        </section>

        {/* Verification (completion letter issued by Deepshikha) */}
        <div className="mt-6">
          <VerificationCard lang={lang} />
        </div>

        <div className="mt-12">
          <Button href={href(lang, "/volunteer")} variant="forest" size="lg">
            {j.cta}
          </Button>
        </div>
      </div>
    </div>
  );
}
