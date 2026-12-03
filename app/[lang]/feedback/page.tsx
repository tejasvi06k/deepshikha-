import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import FeedbackForm from "@/components/forms/FeedbackForm";
import { getCopy, type Lang } from "@/content/site";
import { pageMetadata } from "@/lib/meta";

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const lang = (await params).lang as Lang;
  const q = getCopy(lang).feedbackPage;
  return pageMetadata(lang, "/feedback", q.metaTitle, q.metaDescription);
}

export default async function FeedbackPage({ params }: { params: Promise<{ lang: string }> }) {
  const lang = (await params).lang as Lang;
  const q = getCopy(lang).feedbackPage;
  return (
    <div className="mx-auto max-w-3xl px-5 pb-24 pt-32 sm:px-8 sm:pt-40">
      <PageHeader eyebrow={q.eyebrow} start={q.titleStart} em={q.titleEm} end={q.titleEnd} intro={q.intro} />
      <FeedbackForm />
    </div>
  );
}
