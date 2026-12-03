import type { Metadata } from "next";
import Button from "@/components/Button";
import PageHeader from "@/components/PageHeader";
import Reveal from "@/components/Reveal";
import ShareButtons from "@/components/ShareButtons";
import { Check, PhoneIcon } from "@/components/icons";
import { contactInfo, getCopy, href, type Lang } from "@/content/site";
import { pageMetadata } from "@/lib/meta";

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const lang = (await params).lang as Lang;
  const e = getCopy(lang).early;
  return pageMetadata(lang, "/early-signs", e.metaTitle, e.metaDescription);
}

/**
 * TODO(review): [Deepshikha to review this content]. It is deliberately general and
 * non-diagnostic, and cites no statistics or sources.
 */
export default async function EarlySigns({ params }: { params: Promise<{ lang: string }> }) {
  const lang = (await params).lang as Lang;
  const t = getCopy(lang);
  const e = t.early;
  const phone = contactInfo.offices[1].phones[0];
  return (
    <div className="mx-auto max-w-4xl px-5 pb-24 pt-32 sm:px-8 sm:pt-40">
      <PageHeader eyebrow={e.eyebrow} start={e.titleStart} em={e.titleEm} end={e.titleEnd} />

      <div role="note" className="rounded-[2rem] border-2 border-forest bg-lime/40 p-6 sm:p-8">
        <p className="text-xl font-bold text-forest">{e.notDiagnosis}</p>
        <p className="mt-2 text-lg leading-relaxed text-ink">{e.disclaimer}</p>
      </div>

      <h2 className="mb-6 mt-14 text-3xl font-semibold tracking-tight text-forest">{e.bandsTitle}</h2>
      <ul className="grid gap-5 md:grid-cols-2">
        {e.bands.map((b, i) => (
          <li key={b.label} className={i === e.bands.length - 1 && e.bands.length % 2 === 1 ? "md:col-span-2" : ""}>
            <Reveal className="h-full">
              <section className="h-full rounded-[28px] border border-line bg-white p-7">
                <h3 className="mb-4 inline-block rounded-full bg-lime px-4 py-1 text-lg font-bold text-ink">{b.label}</h3>
                <ul className="space-y-3">
                  {b.signs.map((s) => (
                    <li key={s} className="flex gap-3 leading-snug">
                      <span className="mt-1 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-forest text-lime">
                        <Check className="h-3 w-3" />
                      </span>
                      {s}
                    </li>
                  ))}
                </ul>
              </section>
            </Reveal>
          </li>
        ))}
      </ul>

      <section className="mt-14 rounded-[2rem] bg-forest p-8 text-white sm:p-10" data-theme="dark">
        <h2 className="text-3xl font-semibold tracking-tight">{e.nextTitle}</h2>
        <ol className="mt-6 grid gap-4 sm:grid-cols-2">
          {e.next.map((n, i) => (
            <li key={n} className="flex gap-4">
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-lime font-bold text-ink">{i + 1}</span>
              <span className="pt-1 leading-snug text-ondark">{n}</span>
            </li>
          ))}
        </ol>
        <div className="mt-8 flex flex-wrap items-center gap-4">
          <Button href={href(lang, "/enquire")} variant="primary" size="lg">
            {e.cta}
          </Button>
          <a
            href={`tel:${phone.tel}`}
            className="inline-flex min-h-12 items-center gap-2 rounded-full border border-lime/70 px-6 font-semibold text-white hover:bg-white/10"
          >
            <PhoneIcon className="h-5 w-5" />
            {e.callCta}: {phone.display}
          </a>
        </div>
      </section>

      <section className="mt-8 rounded-[2rem] border border-line bg-cream p-8">
        <h2 className="text-2xl font-semibold text-forest">{e.communityTitle}</h2>
        <p className="mb-5 mt-2 max-w-2xl text-lg leading-relaxed text-ink/85">{e.community}</p>
        <ShareButtons path="/early-signs" />
      </section>
    </div>
  );
}
