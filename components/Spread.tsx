import { getCopy, href, type Lang } from "@/content/site";
import Button from "./Button";
import Reveal from "./Reveal";
import { Eyebrow, H2, Section } from "./Section";
import ShareButtons from "./ShareButtons";
import SubscribeForm from "./forms/SubscribeForm";

/** Helps people reach more children: share, printable poster, optional updates. */
export default function Spread({ lang }: { lang: Lang }) {
  const s = getCopy(lang).spread;
  return (
    <Section id="spread" theme="cream" labelledBy="spread-title">
      <Reveal className="max-w-2xl">
        <Eyebrow tone="light">{s.eyebrow}</Eyebrow>
        <H2 id="spread-title" tone="light" start={s.titleStart} em={s.titleEm} end={s.titleEnd} />
        <p className="mt-5 text-lg leading-relaxed text-muted">{s.text}</p>
      </Reveal>

      <div className="mt-12 grid gap-6 lg:grid-cols-2">
        <Reveal className="space-y-6">
          <div className="rounded-[2rem] border border-line bg-white p-7 sm:p-9">
            <h3 className="mb-5 text-xl font-bold text-forest">{s.shareTitle}</h3>
            <ShareButtons />
          </div>
          <div className="rounded-[2rem] border border-line bg-white p-7 sm:p-9">
            <h3 className="text-xl font-bold text-forest">{s.posterTitle}</h3>
            <p className="mt-2 text-muted">{s.posterText}</p>
            <div className="mt-5">
              <Button href={href(lang, "/poster")} variant="forest">
                {s.posterCta}
              </Button>
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="h-full rounded-[2rem] border border-line bg-white p-7 sm:p-9">
            <SubscribeForm />
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
