import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import VolunteerForm from "@/components/forms/VolunteerForm";
import { getCopy, type Lang } from "@/content/site";
import { pageMetadata } from "@/lib/meta";

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const lang = (await params).lang as Lang;
  const q = getCopy(lang).volunteerPage;
  return pageMetadata(lang, "/volunteer", q.metaTitle, q.metaDescription);
}

export default async function VolunteerPage({ params }: { params: Promise<{ lang: string }> }) {
  const lang = (await params).lang as Lang;
  const q = getCopy(lang).volunteerPage;
  return (
    <div className="mx-auto max-w-3xl px-5 pb-24 pt-32 sm:px-8 sm:pt-40">
      <PageHeader eyebrow={q.eyebrow} start={q.titleStart} em={q.titleEm} end={q.titleEnd} intro={q.intro} />
      <VolunteerForm />
    </div>
  );
}
