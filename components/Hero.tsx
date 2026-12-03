import { getCopy, href, type Lang } from "@/content/site";
import Button from "./Button";
import { Em } from "./Section";
import { BookIllustration, HandsIllustration, LampIllustration, ShapesIllustration } from "./illustrations";

/** headingLevel 2 when the Internship Spotlight above it holds the page's h1. */
export default function Hero({ lang, headingLevel = 1 }: { lang: Lang; headingLevel?: 1 | 2 }) {
  const hero = getCopy(lang).hero;
  const Heading = headingLevel === 1 ? "h1" : "h2";
  return (
    <section
      id="deepshikha"
      data-theme="dark"
      aria-labelledby="hero-title"
      className="relative overflow-hidden bg-forest text-white"
    >
      {/* soft background glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 top-10 h-[34rem] w-[34rem] rounded-full"
        style={{ background: "radial-gradient(closest-side, rgba(200,241,105,0.14), rgba(200,241,105,0) 100%)" }}
      />
      <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-5 pb-20 pt-32 sm:px-8 lg:grid-cols-[1.25fr_0.75fr] lg:gap-6 lg:pb-28 lg:pt-40">
        <div>
          <p className="mb-7 inline-flex items-center gap-3 rounded-full border border-white/20 bg-white/[0.06] py-2 pl-4 pr-5 text-sm font-semibold text-white">
            <span className="relative flex h-2.5 w-2.5" aria-hidden="true">
              <span className="pulse-ring absolute inset-0 rounded-full bg-lime" />
              <span className="relative h-2.5 w-2.5 rounded-full bg-lime" />
            </span>
            {hero.badge}
          </p>

          <Heading
            id="hero-title"
            className="text-[clamp(2.9rem,6.4vw,5.5rem)] font-normal leading-[1.05] tracking-[-0.035em] text-white"
          >
            {hero.titleStart} <Em tone="dark" mode="load">{hero.titleEm}</Em> {hero.titleEnd}
          </Heading>

          <p className="mt-7 max-w-xl text-lg leading-relaxed text-ondark sm:text-xl">{hero.mission}</p>

          <div className="mt-10 flex flex-wrap items-center gap-4">
            <Button href={href(lang, "/enquire")} variant="primary" size="lg">
              {hero.primaryCta}
            </Button>
            <Button href="#donate" variant="outline-dark" icon={false} size="lg">
              {hero.secondaryCta}
            </Button>
          </div>
        </div>

        {/* Illustration cluster: lamp / book / hands / shapes */}
        <div className="relative mx-auto aspect-square w-full max-w-[26rem] lg:max-w-none">
          <div className="float-a absolute left-[34%] top-[2%] grid aspect-square w-[60%] place-items-center rounded-full bg-lime p-[9%] shadow-xl">
            <LampIllustration className="h-full w-full" />
          </div>
          <div className="float-b absolute left-[0%] top-[42%] grid aspect-square w-[40%] place-items-center rounded-[2rem] bg-cream p-[7%] shadow-lg">
            <BookIllustration className="h-full w-full" />
          </div>
          <div className="float-a absolute left-[50%] top-[58%] grid aspect-square w-[38%] place-items-center rounded-full bg-white/90 p-[7%] shadow-lg">
            <HandsIllustration className="h-full w-full" />
          </div>
          <div className="float-b absolute left-[4%] top-[12%] grid h-[18%] w-[18%] place-items-center rounded-2xl bg-white/90 p-[3%]">
            <ShapesIllustration className="h-full w-full" />
          </div>

          <div className="absolute right-[2%] top-[30%] rounded-full bg-white/92 px-4 py-2 text-[13px] font-bold text-forest shadow-lg [background-color:rgba(255,255,255,0.92)]">
            {hero.award}
          </div>
          <div className="absolute bottom-[2%] left-[2%] rounded-full bg-white/92 px-4 py-2 text-[13px] font-bold text-forest shadow-lg [background-color:rgba(255,255,255,0.92)]">
            {hero.approach}
          </div>
        </div>
      </div>
    </section>
  );
}
