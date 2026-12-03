import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import { contactInfo, fmt, getCopy, type Lang } from "@/content/site";
import { pageMetadata } from "@/lib/meta";

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const lang = (await params).lang as Lang;
  const p = getCopy(lang).privacy;
  return pageMetadata(lang, "/privacy", p.metaTitle, p.metaDescription);
}

/**
 * TODO(legal): plain-language DRAFT written in the spirit of India's DPDP Act, 2023.
 * Deepshikha should review it, confirm the retention period, and have it checked locally.
 */
export default async function Privacy({ params }: { params: Promise<{ lang: string }> }) {
  const lang = (await params).lang as Lang;
  const p = getCopy(lang).privacy;
  const vars = { email: contactInfo.email, phone: contactInfo.offices[1].phones[0].display };
  return (
    <article className="mx-auto max-w-3xl px-5 pb-24 pt-32 sm:px-8 sm:pt-40">
      <p className="mb-4 inline-block rounded-full bg-cream px-4 py-1.5 text-sm font-bold text-forest">{p.draft}</p>
      <PageHeader eyebrow="" start={p.title} em="" intro={p.intro} />
      {p.sections.map((s) => (
        <section key={s.title} className="mt-10">
          <h2 className="text-2xl font-bold text-forest">{s.title}</h2>
          <div className="mt-3 space-y-3 text-lg leading-relaxed text-ink/85">
            {s.paras.map((para) => (
              <p key={para}>{fmt(para, vars)}</p>
            ))}
            {s.bullets.length > 0 && (
              <ul className="list-disc space-y-2 pl-6">
                {s.bullets.map((b) => (
                  <li key={b}>{b}</li>
                ))}
              </ul>
            )}
          </div>
        </section>
      ))}
    </article>
  );
}
