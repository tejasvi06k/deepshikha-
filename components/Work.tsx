import { getCopy, type Lang } from "@/content/site";
import { iconMap } from "./icons";
import Reveal from "./Reveal";
import { Eyebrow, H2, Section } from "./Section";

export default function Work({ lang }: { lang: Lang }) {
  const w = getCopy(lang).work;
  return (
    <Section id="work" theme="cream" labelledBy="work-title">
      <Reveal className="max-w-2xl">
        <Eyebrow tone="light">{w.eyebrow}</Eyebrow>
        <H2 id="work-title" tone="light" start={w.titleStart} em={w.titleEm} end={w.titleEnd} />
      </Reveal>

      <ul className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {w.programmes.map((p, i) => {
          const Icon = iconMap[p.icon];
          return (
            <li key={p.id}>
              <Reveal delay={(i % 3) * 0.08} className="h-full">
                <article className="group h-full rounded-[28px] border border-line bg-white p-7 transition-shadow duration-300 hover:shadow-[0_24px_50px_-28px_rgba(12,74,59,0.45)]">
                  <span className="mb-6 grid h-14 w-14 place-items-center rounded-2xl bg-lime text-forest">
                    <Icon className="h-7 w-7" />
                  </span>
                  <h3 className="text-xl font-bold text-forest">{p.title}</h3>
                  <p className="mt-2 leading-relaxed text-muted">{p.text}</p>
                </article>
              </Reveal>
            </li>
          );
        })}
      </ul>
    </Section>
  );
}
