import { contactInfo, getCopy, mapsUrl, type Lang } from "@/content/site";
import Reveal from "./Reveal";
import { Eyebrow, H2, Section } from "./Section";

/**
 * Survey-driven: "how admission works" was the most requested information (7 of 13), then
 * timings and location (6 of 13) and fees (5 of 13). The real steps, timings and free services
 * are NOT invented: they are "[Add: …]" placeholders until Deepshikha confirms them. Fees are never stated.
 */
function Body({ lang, headingLevel }: { lang: Lang; headingLevel: 2 | 3 }) {
  const t = getCopy(lang);
  const a = t.admission;
  // both the home section and the /enquire block sit under an h2, so their sub-headings are h3
  void headingLevel;
  const Step = "h3";
  const Card = "h3";
  return (
    <>
      <ol className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {a.steps.map((s, i) => (
          <Reveal key={i} as="li" delay={i * 0.1}>
            <div className="h-full rounded-[28px] border border-line bg-white p-6">
              <span className="grid h-11 w-11 place-items-center rounded-full border-2 border-forest bg-lime font-bold text-ink">{i + 1}</span>
              <Step className="mt-4 text-lg font-bold leading-snug text-forest">{s.title}</Step>
              <p className="mt-1 text-[15px] leading-snug text-muted">{s.text}</p>
            </div>
          </Reveal>
        ))}
      </ol>
      <p className="mt-3 text-sm text-muted">{a.note}</p>

      <div className="mt-8 rounded-[28px] border border-line bg-white p-6 sm:p-8">
        <Card className="text-xl font-bold text-forest">{a.practicalTitle}</Card>
        <dl className="mt-4 grid gap-5 md:grid-cols-3">
          <div>
            <dt className="text-sm font-bold uppercase tracking-[0.12em] text-muted">{a.timingsLabel}</dt>
            <dd className="mt-1 font-semibold text-ink">{a.timings}</dd>
          </div>
          <div>
            <dt className="text-sm font-bold uppercase tracking-[0.12em] text-muted">{a.locationLabel}</dt>
            <dd className="mt-1 space-y-2 text-[15px] leading-snug text-ink">
              {contactInfo.offices.map((o) => (
                <p key={o.id}>
                  <strong>{o.id === "head" ? t.contact.headOffice : t.contact.school}:</strong> {o.lines.join(", ")}{" "}
                  <a href={mapsUrl(o.mapQuery)} target="_blank" rel="noopener noreferrer" className="font-semibold text-forest underline underline-offset-4">
                    {t.ui.openInMaps}
                    <span className="sr-only"> ({t.ui.newTab})</span>
                  </a>
                </p>
              ))}
            </dd>
          </div>
          <div>
            <dt className="text-sm font-bold uppercase tracking-[0.12em] text-muted">{a.feesLabel}</dt>
            <dd className="mt-1 font-semibold text-ink">{a.fees}</dd>
            <dd className="mt-1 text-sm text-muted">{a.feesNote}</dd>
          </div>
        </dl>
      </div>
    </>
  );
}

/** Full home-page section. */
export default function AdmissionSection({ lang }: { lang: Lang }) {
  const a = getCopy(lang).admission;
  return (
    <Section id="admission" theme="white" labelledBy="admission-title">
      <Reveal className="max-w-2xl">
        <Eyebrow tone="light">{a.eyebrow}</Eyebrow>
        <H2 id="admission-title" tone="light" start={a.titleStart} em={a.titleEm} end={a.titleEnd} />
        <p className="mt-4 text-lg text-muted">{a.intro}</p>
      </Reveal>
      <Body lang={lang} headingLevel={2} />
    </Section>
  );
}

/** Compact version for /enquire (under the page h1). */
export function AdmissionBlock({ lang }: { lang: Lang }) {
  const a = getCopy(lang).admission;
  return (
    <section id="admission" aria-labelledby="admission-title" className="mb-12 scroll-mt-24">
      <h2 id="admission-title" className="text-2xl font-bold text-forest">
        {a.titleStart} {a.titleEm}
      </h2>
      <p className="mt-1 text-muted">{a.intro}</p>
      <Body lang={lang} headingLevel={3} />
    </section>
  );
}
