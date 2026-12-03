import type { Metadata } from "next";
import Button from "@/components/Button";
import PageHeader from "@/components/PageHeader";
import Reveal from "@/components/Reveal";
import { Check, iconMap } from "@/components/icons";
import { SHEET_IDS } from "@/components/sheets/SheetArt";
import { getCopy, href, type Lang } from "@/content/site";
import type { IconName } from "@/content/types";
import { pageMetadata } from "@/lib/meta";

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const lang = (await params).lang as Lang;
  const l = getCopy(lang).learn;
  return pageMetadata(lang, "/learn", l.metaTitle, l.metaDescription);
}

const ICONS: Record<string, IconName> = { numbers: "book", colours: "shapes", shapes: "shapes", tracing: "sensory" };

/** TODO(review): [Deepshikha to review these sheets]. General activity ideas, not therapy or diagnosis. */
export default async function Learn({ params }: { params: Promise<{ lang: string }> }) {
  const lang = (await params).lang as Lang;
  const l = getCopy(lang).learn;
  return (
    <div className="mx-auto max-w-5xl px-5 pb-24 pt-32 sm:px-8 sm:pt-40">
      <PageHeader eyebrow={l.eyebrow} start={l.titleStart} em={l.titleEm} end={l.titleEnd} intro={l.intro} />

      <p role="note" className="mb-10 inline-block rounded-full border-2 border-forest bg-lime/40 px-5 py-2 font-bold text-forest">
        {l.label}
      </p>

      <ul className="grid gap-5 sm:grid-cols-2">
        {SHEET_IDS.map((id, i) => {
          const s = l.sheets[id];
          const Icon = iconMap[ICONS[id]];
          return (
            <li key={id}>
              <Reveal delay={(i % 2) * 0.08} className="h-full">
                <article className="flex h-full flex-col rounded-[28px] border border-line bg-white p-7">
                  <span className="mb-5 grid h-14 w-14 place-items-center rounded-2xl bg-lime text-forest">
                    <Icon className="h-7 w-7" />
                  </span>
                  <h2 className="text-2xl font-bold text-forest">{s.title}</h2>
                  <p className="mt-2 text-muted">{s.text}</p>
                  <p className="mt-4 rounded-2xl bg-cream p-4 text-[15px] leading-snug">
                    <strong className="text-forest">{l.tipLabel}: </strong>
                    {s.tip}
                  </p>
                  <div className="mt-6 pt-2">
                    <Button href={href(lang, `/learn/${id}`)} variant="forest">
                      {l.open}
                    </Button>
                  </div>
                </article>
              </Reveal>
            </li>
          );
        })}
      </ul>

      <section className="mt-12 rounded-[2rem] bg-forest p-8 text-white sm:p-10" data-theme="dark">
        <h2 className="text-2xl font-semibold">{l.tipsTitle}</h2>
        <ul className="mt-5 grid gap-3 sm:grid-cols-2">
          {l.tips.map((tip) => (
            <li key={tip} className="flex gap-3 text-ondark">
              <span className="mt-1 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-lime text-ink">
                <Check className="h-3.5 w-3.5" />
              </span>
              {tip}
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
