import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import { AdmissionBlock } from "@/components/AdmissionSection";
import ContactTiles from "@/components/ContactTiles";
import EnquiryForm from "@/components/forms/EnquiryForm";
import { getCopy, type Lang } from "@/content/site";
import { pageMetadata } from "@/lib/meta";

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const lang = (await params).lang as Lang;
  const q = getCopy(lang).enquire;
  return pageMetadata(lang, "/enquire", q.metaTitle, q.metaDescription);
}

export default async function Enquire({ params }: { params: Promise<{ lang: string }> }) {
  const lang = (await params).lang as Lang;
  const t = getCopy(lang);
  const q = t.enquire;
  return (
    <div className="mx-auto max-w-5xl px-5 pb-24 pt-32 sm:px-8 sm:pt-40">
      <PageHeader eyebrow={q.eyebrow} start={q.titleStart} em={q.titleEm} end={q.titleEnd} intro={q.intro} />
      {/* survey-driven order: talk first, then how admission works, then the call-back form */}
      <ContactTiles lang={lang} />
      <AdmissionBlock lang={lang} />
      <section aria-labelledby="callback-title" className="max-w-3xl">
        <h2 id="callback-title" className="text-2xl font-bold text-forest">{t.contactTiles.formTitle}</h2>
        <p className="mb-5 mt-1 text-muted">{t.contactTiles.formNote}</p>
        <EnquiryForm />
      </section>
    </div>
  );
}
