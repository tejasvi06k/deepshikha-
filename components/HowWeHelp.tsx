import type { Copy } from "@/content/copy.en";
import Reveal from "./Reveal";

/** 5-step animated strip: the line draws in, steps rise in turn (CSS only). */
/** level 3 (default) under a section h2; level 2 when the strip is the first section after the page h1. */
export default function HowWeHelp({ how, level = 3 }: { how: Copy["how"]; level?: 2 | 3 }) {
  const Title = level === 2 ? "h2" : "h3";
  const Step = level === 2 ? "h3" : "h4";
  return (
    <div className="relative">
      <Title className="mb-10 text-2xl font-semibold tracking-tight text-forest">{how.title}</Title>

      <div className="relative">
        <div aria-hidden="true" className="absolute left-0 right-0 top-6 hidden h-px bg-line lg:block" />
        <Reveal
          variant="line"
          className="pointer-events-none absolute left-0 right-0 top-6 hidden h-0.5 bg-forest lg:block"
        />
        <div aria-hidden="true" className="absolute bottom-6 left-6 top-6 w-px bg-line lg:hidden" />

        <ol className="relative grid gap-8 lg:grid-cols-5 lg:gap-6">
          {how.steps.map((s, i) => (
            <Reveal key={s.title} as="li" delay={0.15 + i * 0.14} className="flex gap-5 lg:block">
              <span className="relative z-10 grid h-12 w-12 shrink-0 place-items-center rounded-full border-2 border-forest bg-lime text-lg font-bold text-ink lg:mb-5">
                {i + 1}
              </span>
              <div>
                <Step className="text-lg font-bold text-forest">{s.title}</Step>
                <p className="mt-1 text-[15px] leading-relaxed text-muted">{s.text}</p>
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </div>
  );
}
