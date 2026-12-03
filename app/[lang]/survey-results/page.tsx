import type { Metadata } from "next";
import Link from "next/link";
import Button from "@/components/Button";
import Reveal from "@/components/Reveal";
import { Em, Eyebrow } from "@/components/Section";
import ShareButtons from "@/components/ShareButtons";
import BarChart from "@/components/survey/BarChart";
import HeadlineCards from "@/components/survey/HeadlineCards";
import StackedBar from "@/components/survey/StackedBar";
import { fmt, getCopy, href, internship, type Lang } from "@/content/site";
import { N, headline, survey, type SurveyQuestion } from "@/content/survey-results";
import { pageMetadata } from "@/lib/meta";

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const lang = (await params).lang as Lang;
  const r = getCopy(lang).surveyResults;
  return pageMetadata(lang, "/survey-results", r.metaTitle, r.metaDescription);
}

/** Count of one option; throws (failing the build) if the label is not in the data. */
function count(q: { options: { label: string; count: number }[] }, label: string): number {
  const o = q.options.find((x) => x.label === label);
  if (!o) throw new Error(`Survey option not found: "${label}"`);
  return o.count;
}

/**
 * "What the community told us": a 13-response PILOT survey. Every number on this page is read
 * from content/survey-results.json (checked before every build). Counts first, % in small type,
 * "respondents" not "families", no verbatim free-text answers, no per-person data.
 */
export default async function SurveyResults({ params }: { params: Promise<{ lang: string }> }) {
  const lang = (await params).lang as Lang;
  const t = getCopy(lang);
  const r = t.surveyResults;
  const q = survey.questions;
  const qTitle = (key: keyof typeof q) => r.questionText[key] ?? q[key].text;
  const labels = {
    of: r.of,
    multiNote: r.multiNote,
    chartAlt: r.chartAlt,
    tableCaption: r.tableCaption,
    optionHead: r.optionHead,
    countHead: r.countHead,
  };
  const chart = (key: keyof typeof q, tone: "light" | "dark" = "light", keepOrder = false) => {
    const qq = q[key] as SurveyQuestion;
    return <BarChart title={qTitle(key)} options={qq.options} multi={qq.multi} labels={labels} tone={tone} keepOrder={keepOrder} />;
  };

  const vol = count({ options: survey.sample.respondentType }, "Volunteer / student");
  const parent = count({ options: survey.sample.respondentType }, "Parent / guardian of a child with special needs");
  const english = count({ options: survey.sample.language }, "English");
  const q8 = q.q8_earlySignsKnowledge;

  const findings: { id: string; copy: { title: string; sentence: string; chip: string }; vars: Record<string, number>; charts: React.ReactNode[]; link: string }[] = [
    {
      id: "visibility",
      copy: r.findings.visibility,
      vars: { a: count(q.q6_barriers, "Not knowing it exists"), b: count(q.q4_heardOfDeepshikha, "No, this is the first time") },
      charts: [chart("q6_barriers"), chart("q4_heardOfDeepshikha")],
      link: `${href(lang, "/")}#work`,
    },
    {
      id: "contact",
      copy: r.findings.contact,
      vars: { a: headline("h2").value, b: count(q.q7_firstContact, "Online form on a website") },
      charts: [chart("q7_firstContact")],
      link: href(lang, "/enquire"),
    },
    {
      id: "distance",
      copy: r.findings.distance,
      vars: { a: headline("h3").value },
      charts: [chart("q10_travel")],
      link: `${href(lang, "/")}#contact`,
    },
    {
      id: "info",
      copy: r.findings.info,
      vars: { a: count(q.q11_infoWanted, "How admission works"), b: count(q.q11_infoWanted, "Timings and location") },
      charts: [chart("q11_infoWanted")],
      link: `${href(lang, "/enquire")}#admission`,
    },
    {
      id: "signs",
      copy: r.findings.signs,
      vars: { mean: q8.mean as number, median: q8.median as number, a: count(q.q12_stigma, "Very often") },
      charts: [
        <div key="q8">
          {chart("q8_earlySignsKnowledge", "light", true)}
          <p className="mt-2 text-sm font-semibold text-forest">{fmt(r.meanLabel, { mean: q8.mean as number, median: q8.median as number })}</p>
        </div>,
        chart("q12_stigma"),
      ],
      link: href(lang, "/early-signs"),
    },
    {
      id: "goodwill",
      copy: r.findings.goodwill,
      vars: {
        a: count(q.q14_wouldShare, "Yes"),
        b: count(q.q15_whatWouldMakeSupport, "Volunteering my time"),
        c: count(q.q15_whatWouldMakeSupport, "Hearing real stories of change"),
      },
      charts: [chart("q14_wouldShare"), chart("q15_whatWouldMakeSupport"), chart("q13_awarenessChannels")],
      link: href(lang, "/volunteer"),
    },
  ];

  const statusStyle = { built: "bg-lime text-ink", planned: "bg-cream text-forest ring-1 ring-forest/30", confirm: "bg-white text-ink ring-2 ring-ink/60" };

  return (
    <div>
      {/* a) HERO + headline count-ups */}
      <section data-theme="dark" aria-labelledby="results-title" className="bg-forest text-white">
        <div className="mx-auto max-w-6xl px-5 pb-14 pt-32 sm:px-8 lg:pt-40">
          <Eyebrow tone="dark">{r.eyebrow}</Eyebrow>
          <h1 id="results-title" className="text-[clamp(2.5rem,6vw,4.25rem)] font-normal leading-[1.05] tracking-[-0.03em]">
            {r.titleStart} <Em tone="dark" mode="load">{r.titleEm}</Em>
          </h1>
          <p className="mt-4 max-w-2xl text-lg text-ondark sm:text-xl">{r.sub}</p>
          <p className="mt-5 inline-flex rounded-full bg-lime px-4 py-1.5 text-sm font-bold text-ink">{fmt(r.pilot, { n: N })}</p>
          <p className="mt-3 max-w-2xl text-[15px] text-ondark">{fmt(r.sampleNote, { vol, parent, n: N })}</p>
          {r.chartLabelsNote && <p className="mt-1 text-sm text-ondark">{r.chartLabelsNote}</p>}
          <h2 className="mb-4 mt-10 text-sm font-bold uppercase tracking-[0.14em] text-lime">{r.headlinesTitle}</h2>
          <HeadlineCards lang={lang} />
        </div>
      </section>

      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        {/* b) WHO ANSWERED */}
        <section aria-labelledby="who-title" className="pt-14">
          <h2 id="who-title" className="text-[clamp(1.8rem,4vw,2.6rem)] font-medium tracking-[-0.02em] text-forest">
            {r.whoTitle}
          </h2>
          <p className="mt-2 text-[15px] text-muted">{fmt(r.sampleNote, { vol, parent, n: N })}</p>
          <div className="mt-6 grid gap-4 md:grid-cols-3">
            <StackedBar title={r.who.respondentType} options={survey.sample.respondentType} of={r.of} />
            <StackedBar title={r.who.location} options={survey.sample.location} of={r.of} />
            <StackedBar title={r.who.language} options={survey.sample.language} of={r.of} />
          </div>
        </section>

        {/* c) SIX FINDINGS */}
        <ol className="mt-16 space-y-16">
          {findings.map((f, i) => (
            <li key={f.id} id={`finding-${f.id}`} className="scroll-mt-24">
              <section aria-labelledby={`f-${f.id}`} className={`rounded-[2rem] p-6 sm:p-9 ${i % 2 ? "bg-white ring-1 ring-line" : "bg-cream"}`}>
                <p className="text-sm font-bold uppercase tracking-[0.14em] text-muted">
                  {r.findingLabel} {i + 1}
                </p>
                <h2 id={`f-${f.id}`} className="mt-1 text-2xl font-bold text-forest sm:text-3xl">
                  {f.copy.title}
                </h2>
                <p className="mt-3 max-w-3xl text-lg leading-relaxed text-ink">{fmt(f.copy.sentence, { ...f.vars, n: N })}</p>
                <div className={`mt-7 grid gap-8 ${f.charts.length > 1 ? "lg:grid-cols-2" : ""}`}>
                  {f.charts.map((c, ci) => (
                    <div key={ci} className="min-w-0">
                      {c}
                    </div>
                  ))}
                </div>
                <p className="mt-7">
                  <span className="mr-2 text-sm font-bold uppercase tracking-[0.12em] text-muted">{r.didLabel}:</span>
                  <Link
                    href={f.link}
                    className="mt-2 inline-flex min-h-11 items-center gap-2 rounded-full bg-forest px-5 text-[15px] font-semibold text-white sm:mt-0"
                  >
                    {f.copy.chip} <span aria-hidden="true">→</span>
                  </Link>
                </p>
              </section>
            </li>
          ))}
        </ol>

        {/* open-text themes (counts only, never quoted) */}
        <section aria-labelledby="open-title" className="mt-16 rounded-[2rem] border border-line bg-white p-6 sm:p-9">
          <h2 id="open-title" className="text-2xl font-bold text-forest">{r.openTextTitle}</h2>
          <p className="mb-5 mt-1 text-[15px] text-muted">{fmt(r.openTextNote, { r: q.q16_openText.responses })}</p>
          <BarChart title={r.openTextTitle} options={q.q16_openText.themes} multi={false} labels={labels} />
        </section>

        {/* d) YOU SAID, WE BUILT */}
        <section aria-labelledby="yousaid-title" className="mt-16">
          <h2 id="yousaid-title" className="text-[clamp(1.8rem,4vw,2.6rem)] font-medium tracking-[-0.02em] text-forest">
            {r.youSaidTitle}
          </h2>
          <div className="mt-6 hidden overflow-hidden rounded-[2rem] border border-line md:block">
            <table className="w-full text-left">
              <thead className="bg-forest text-white">
                <tr>
                  <th scope="col" className="px-5 py-4">{r.youSaidHead.finding}</th>
                  <th scope="col" className="px-5 py-4">{r.youSaidHead.feature}</th>
                  <th scope="col" className="px-5 py-4">{r.youSaidHead.status}</th>
                </tr>
              </thead>
              <tbody>
                {r.youSaid.map((row) => (
                  <tr key={row.finding} className="border-t border-line bg-white align-top even:bg-cream/50">
                    <th scope="row" className="px-5 py-4 font-semibold text-forest">{row.finding}</th>
                    <td className="px-5 py-4 text-ink/85">{row.feature}</td>
                    <td className="px-5 py-4">
                      <span className="flex flex-wrap gap-1.5">
                        {row.status.map((s) => (
                          <span key={s} className={`rounded-full px-3 py-1 text-xs font-bold ${statusStyle[s]}`}>{r.status[s]}</span>
                        ))}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <ul className="mt-6 space-y-3 md:hidden">
            {r.youSaid.map((row) => (
              <li key={row.finding} className="rounded-3xl border border-line bg-white p-5">
                <p className="font-semibold text-forest">{row.finding}</p>
                <p className="mt-1 text-ink/85">{row.feature}</p>
                <p className="mt-2 flex flex-wrap gap-1.5">
                  {row.status.map((s) => (
                    <span key={s} className={`rounded-full px-3 py-1 text-xs font-bold ${statusStyle[s]}`}>{r.status[s]}</span>
                  ))}
                </p>
              </li>
            ))}
          </ul>
        </section>

        {/* e) ABOUT THIS DATA (open by default) */}
        <Reveal className="mt-16">
          <details open className="group rounded-[2rem] border-2 border-forest/30 bg-cream p-6 sm:p-9">
            <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-4 text-2xl font-bold text-forest">
              {r.aboutTitle}
              <span aria-hidden="true" className="text-lg transition-transform group-open:rotate-180">⌄</span>
            </summary>
            <div className="mt-5 grid gap-8 md:grid-cols-2">
              <div className="space-y-4 text-[15px] leading-relaxed text-ink">
                <div>
                  <h3 className="font-bold text-forest">{r.methodTitle}</h3>
                  <p>{fmt(r.method, { n: N })}</p>
                </div>
                <p>
                  <strong className="text-forest">{r.datesLabel}:</strong>{" "}
                  {fmt(r.datesValue, { from: survey.meta.collectedFrom, to: survey.meta.collectedTo })}
                </p>
                <p>
                  <strong className="text-forest">{r.statusLabel}:</strong> {survey.meta.status}
                </p>
                <p>{fmt(r.hindiNote, { en: english, n: N })}</p>
                <div>
                  <h3 className="font-bold text-forest">{r.nextTitle}</h3>
                  <ul className="mt-1 list-disc space-y-1 pl-5">
                    {r.next.map((n) => (
                      <li key={n}>{n}</li>
                    ))}
                  </ul>
                </div>
              </div>
              <div>
                <h3 className="font-bold text-forest">{r.limitationsTitle}</h3>
                <ul className="mt-2 list-disc space-y-2 pl-5 text-[15px] leading-relaxed text-ink">
                  {survey.limitations.map((l) => (
                    <li key={l}>{l}</li>
                  ))}
                </ul>
              </div>
            </div>
          </details>
        </Reveal>

        {/* f) ADD YOUR VOICE + share */}
        <section data-theme="dark" aria-labelledby="cta-title" className="mt-12 grid gap-6 rounded-[2rem] bg-forest p-7 text-white sm:p-9 md:grid-cols-2">
          <div>
            <h2 id="cta-title" className="text-2xl font-semibold">{r.ctaTitle}</h2>
            <p className="mt-2 text-ondark">{r.ctaText}</p>
            <div className="mt-5">
              <Button href={href(lang, "/survey")} variant="primary">
                {r.ctaButton}
              </Button>
            </div>
          </div>
          <div>
            <h3 className="mb-3 font-semibold">{r.shareTitle}</h3>
            <ShareButtons tone="dark" path="/survey-results" />
          </div>
        </section>

        <p className="mb-24 mt-8 text-sm text-muted">
          {fmt(r.credit, { intern: internship.internName, dev: internship.developerName })}
        </p>
      </div>
    </div>
  );
}
