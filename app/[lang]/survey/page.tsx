import type { Metadata } from "next";
import Link from "next/link";
import PageHeader from "@/components/PageHeader";
import { getCopy, href, surveyEmbedUrl, type Lang } from "@/content/site";
import { pageMetadata } from "@/lib/meta";

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const lang = (await params).lang as Lang;
  const s = getCopy(lang).survey;
  return pageMetadata(lang, "/survey", s.metaTitle, s.metaDescription);
}

/**
 * Community survey (Google Form embed). The URL comes from NEXT_PUBLIC_SURVEY_EMBED_URL at
 * build time; without it (or with a non-Google-Forms URL) the page shows "Survey opening soon".
 * This is separate from /feedback, which is about the website itself.
 */
export default async function Survey({ params }: { params: Promise<{ lang: string }> }) {
  const lang = (await params).lang as Lang;
  const s = getCopy(lang).survey;
  const url = surveyEmbedUrl();

  return (
    <div className="mx-auto max-w-4xl px-5 pb-24 pt-32 sm:px-8 sm:pt-40">
      <PageHeader eyebrow={s.eyebrow} start={s.titleStart} em={s.titleEm} end={s.titleEnd}>
        <div className="mt-5 max-w-2xl space-y-1 text-lg leading-relaxed text-muted">
          {s.why.map((w) => (
            <p key={w}>{w}</p>
          ))}
        </div>
      </PageHeader>

      <p role="note" className="mb-6 rounded-2xl border-2 border-forest bg-lime/40 p-4 font-semibold leading-snug text-ink">
        {s.privacy}
      </p>

      {url ? (
        <>
          <div className="mb-4 flex flex-wrap items-center gap-3">
            <a
              href={url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-12 items-center rounded-full bg-forest px-6 font-semibold text-white"
            >
              {s.openNewTab}
              <span className="sr-only"> ({getCopy(lang).ui.newTab})</span> ↗
            </a>
            <span className="text-sm text-muted">{s.phoneTip}</span>
          </div>
          <div className="overflow-hidden rounded-[2rem] border border-line bg-cream p-2 sm:p-4">
            <iframe
              src={url}
              width="100%"
              height="1400"
              loading="lazy"
              title={s.iframeTitle}
              className="block w-full rounded-[1.5rem] bg-white"
            />
          </div>
        </>
      ) : (
        <div role="status" className="rounded-[2rem] border border-line bg-cream p-8 text-center sm:p-12">
          <h2 className="text-2xl font-bold text-forest">{s.soonTitle}</h2>
          <p className="mx-auto mt-3 max-w-md text-lg text-muted">{s.soonText}</p>
          <Link href={href(lang, "/feedback")} className="mt-6 inline-block font-semibold text-forest underline underline-offset-4">
            {s.feedbackLink}
          </Link>
        </div>
      )}
    </div>
  );
}
