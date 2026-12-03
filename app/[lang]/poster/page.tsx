import type { Metadata } from "next";
import Image from "next/image";
import QRCode from "qrcode";
import PrintButton from "@/components/PrintButton";
import { contactInfo, getCopy, href, site, type Lang } from "@/content/site";
import { pageMetadata } from "@/lib/meta";

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const lang = (await params).lang as Lang;
  const p = getCopy(lang).poster;
  return pageMetadata(lang, "/poster", p.metaTitle, p.metaDescription);
}

const qr = (data: string) =>
  QRCode.toString(data, { type: "svg", margin: 1, errorCorrectionLevel: "M", color: { dark: "#0C4A3B", light: "#FFFFFF" } });

/** One-page A4 poster. Prints cleanly in colour or black and white (print CSS in globals.css). */
export default async function Poster({ params }: { params: Promise<{ lang: string }> }) {
  const lang = (await params).lang as Lang;
  const t = getCopy(lang);
  const p = t.poster;
  const other = getCopy(lang === "hi" ? "en" : "hi").poster;
  const school = contactInfo.offices[1];
  const head = contactInfo.offices[0];

  const siteUrl = `${site.url}${href(lang, "/enquire")}`;
  const siteQr = await qr(siteUrl);
  const callQr = await qr(`tel:${school.phones[0].tel}`);
  const isLocal = /localhost|127\.0\.0\.1/.test(site.url);

  return (
    <div className="bg-cream px-0 pb-16 pt-28 print:bg-white print:p-0">
      <div className="no-print mx-auto mb-6 flex max-w-[210mm] flex-wrap items-center justify-between gap-4 px-5">
        <div>
          <h1 className="text-2xl font-bold text-forest">{p.metaTitle}</h1>
          <p className="text-muted">{p.hint}</p>
          {isLocal && (
            <p role="note" className="mt-2 rounded-xl bg-white p-3 text-sm font-semibold text-ink ring-1 ring-ink/30">
              Note: the QR code currently points to {site.url}. Set NEXT_PUBLIC_SITE_URL to the live address before printing.
            </p>
          )}
        </div>
        <PrintButton label={p.print} />
      </div>

      <article className="a4-sheet mx-auto flex flex-col border border-line p-[14mm] shadow-xl">
        <div className="flex items-center justify-between">
          <Image src={site.logo.src} width={site.logo.width} height={site.logo.height} alt={site.logo.alt} className="h-[16mm] w-auto" />
          <p className="rounded-full bg-lime px-4 py-1 text-[11pt] font-bold text-ink">{t.hero.award}</p>
        </div>

        <h2 className="mt-[12mm] text-[34pt] font-extrabold leading-[1.1] text-forest">{p.headline}</h2>
        <p className="mt-[3mm] text-[20pt] font-bold leading-snug text-ink/70">{other.headline}</p>
        <p className="mt-[6mm] max-w-[165mm] text-[14pt] leading-relaxed text-ink">{p.sub}</p>
        <p className="mt-[2mm] max-w-[165mm] text-[12pt] leading-relaxed text-ink/70">{other.sub}</p>

        <div className="mt-[8mm] grid grid-cols-2 gap-[8mm]">
          <div className="rounded-[6mm] border-[1.5mm] border-forest p-[5mm] text-center">
            <div className="mx-auto w-[46mm]" dangerouslySetInnerHTML={{ __html: siteQr }} aria-hidden="true" />
            <p className="mt-[2mm] text-[11pt] font-bold text-forest">{p.scan}</p>
            <p className="text-[9pt] text-ink/70">{other.scan}</p>
          </div>
          <div className="rounded-[6mm] border-[1.5mm] border-forest p-[5mm] text-center">
            <div className="mx-auto w-[46mm]" dangerouslySetInnerHTML={{ __html: callQr }} aria-hidden="true" />
            <p className="mt-[2mm] text-[11pt] font-bold text-forest">{p.scanCall}</p>
            <p className="text-[9pt] text-ink/70">{other.scanCall}</p>
          </div>
        </div>

        <div className="mt-[8mm] rounded-[6mm] bg-forest p-[6mm] text-white">
          <p className="text-[12pt] font-bold uppercase tracking-wider text-lime">
            {p.callTitle} · {other.callTitle}
          </p>
          <p className="mt-[2mm] text-[26pt] font-extrabold leading-tight">{school.phones.map((x) => x.display).join(" / ")}</p>
          <p className="text-[14pt]">
            {t.contact.headOffice}: {head.phones[0].display}
          </p>
          <p className="text-[14pt]">{contactInfo.email}</p>
        </div>

        <div className="mt-[6mm] text-[12pt] leading-snug">
          <p className="font-bold text-forest">
            {p.visitTitle} · {other.visitTitle}
          </p>
          <p className="mt-[1mm]">
            {t.contact.school}: {school.lines.join(", ")}
          </p>
          <p>
            {t.contact.headOffice}: {head.lines.join(", ")}
          </p>
        </div>

        <p className="mt-auto pt-[4mm] text-[12pt] font-semibold text-forest">
          {p.free} <span className="text-ink/70">{other.free}</span>
        </p>
      </article>
    </div>
  );
}
