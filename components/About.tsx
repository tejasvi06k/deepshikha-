import { getCopy, type Lang } from "@/content/site";
import HowWeHelp from "./HowWeHelp";
import Reveal from "./Reveal";
import { Eyebrow, H2, Section } from "./Section";

export default function About({ lang }: { lang: Lang }) {
  const t = getCopy(lang);
  const about = t.about;
  return (
    <Section id="about" theme="white" labelledBy="about-title">
      <div className="grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
        <Reveal>
          <Eyebrow tone="light">{about.eyebrow}</Eyebrow>
          <H2 id="about-title" tone="light" start={about.titleStart} em={about.titleEm} end={about.titleEnd} />
          <div className="mt-7 space-y-4 text-lg leading-relaxed text-ink/85">
            {about.paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <dl className="grid gap-3 self-start">
            {about.facts.map((f) => (
              <div key={f.label} className="rounded-3xl border border-line bg-cream px-6 py-5">
                <dt className="text-sm font-bold uppercase tracking-[0.12em] text-muted">{f.label}</dt>
                <dd className="mt-1 text-xl font-semibold text-forest">{f.value}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>

      <div className="mt-20 border-t border-line pt-14">
        <HowWeHelp how={t.how} />
      </div>
    </Section>
  );
}
