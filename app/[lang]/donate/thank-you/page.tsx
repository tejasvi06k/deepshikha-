import type { Metadata } from "next";
import Button from "@/components/Button";
import FeedbackWidget from "@/components/forms/FeedbackWidget";
import { Em } from "@/components/Section";
import { LampIllustration } from "@/components/illustrations";
import { getCopy, href, type Lang } from "@/content/site";

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const lang = (await params).lang as Lang;
  return { title: getCopy(lang).thanks.metaTitle, robots: { index: false, follow: false } };
}

export default async function ThankYou({ params }: { params: Promise<{ lang: string }> }) {
  const lang = (await params).lang as Lang;
  const t = getCopy(lang);
  return (
    <section data-theme="dark" className="bg-forest text-white">
      <div className="mx-auto flex min-h-[80vh] max-w-3xl flex-col items-center justify-center px-5 pb-20 pt-36 text-center sm:px-8">
        <div className="float-a mb-8 grid h-32 w-32 place-items-center rounded-full bg-lime p-6">
          <LampIllustration className="h-full w-full" />
        </div>
        <h1 className="text-[clamp(2.5rem,7vw,4.5rem)] font-normal leading-[1.05] tracking-[-0.03em]">
          {t.thanks.title} <Em tone="dark" mode="load">{t.thanks.em}</Em>
        </h1>
        <p className="mt-6 max-w-xl text-lg leading-relaxed text-ondark">{t.thanks.text}</p>
        <div className="mt-10">
          <Button href={href(lang, "/")} variant="primary" size="lg">
            {t.ui.back}
          </Button>
        </div>
        <div className="mt-12 w-full max-w-sm rounded-3xl border border-white/15 p-5 text-left">
          <FeedbackWidget tone="dark" />
        </div>
      </div>
    </section>
  );
}
