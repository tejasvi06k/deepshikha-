import { getCopy, type Lang } from "@/content/site";
import Reveal from "./Reveal";
import { Eyebrow, H2, Section } from "./Section";

export default function Support({ lang }: { lang: Lang }) {
  const support = getCopy(lang).support;
  return (
    <Section id="support" theme="white" labelledBy="support-title">
      <div className="mx-auto max-w-4xl text-center">
        <Reveal>
          <div className="flex justify-center">
            <Eyebrow tone="light">{support.eyebrow}</Eyebrow>
          </div>
          <H2 id="support-title" tone="light" start={support.titleStart} em={support.titleEm} />
        </Reveal>

        <Reveal delay={0.1}>
          <ul className="mt-12 flex flex-wrap justify-center gap-3">
            {support.tags.map((t) => (
              <li
                key={t}
                className="rounded-full border border-forest/25 bg-cream px-5 py-2.5 text-[15px] font-semibold text-forest transition-colors hover:bg-lime"
              >
                {t}
              </li>
            ))}
          </ul>
          <p className="mx-auto mt-10 max-w-2xl text-lg leading-relaxed text-muted">{support.line}</p>
        </Reveal>
      </div>
    </Section>
  );
}
