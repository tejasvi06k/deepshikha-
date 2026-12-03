import { getCopy, href, type Lang } from "@/content/site";
import Button from "./Button";
import Reveal from "./Reveal";
import { Eyebrow, H2, Section } from "./Section";

export default function VolunteerSection({ lang }: { lang: Lang }) {
  const v = getCopy(lang).volunteerSection;
  return (
    <Section id="volunteer" theme="cream" labelledBy="volunteer-title">
      <Reveal>
        <div className="grid items-center gap-8 rounded-[2rem] border border-line bg-white p-8 sm:p-12 lg:grid-cols-[1.4fr_1fr] lg:gap-12">
          <div>
            <Eyebrow tone="light">{v.eyebrow}</Eyebrow>
            <H2 id="volunteer-title" tone="light" start={v.titleStart} em={v.titleEm} end={v.titleEnd} />
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted">{v.text}</p>
          </div>
          <div className="flex flex-col items-start gap-4 lg:justify-self-end">
            <Button href={href(lang, "/volunteer")} variant="forest" size="lg">
              {v.cta}
            </Button>
            <a href={href(lang, "/our-journey")} className="font-semibold text-forest underline underline-offset-4">
              {v.journeyLink}
            </a>
          </div>
        </div>
      </Reveal>
    </Section>
  );
}
