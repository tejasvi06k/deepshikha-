import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import PrintButton from "@/components/PrintButton";
import SheetArt, { SHEET_IDS, type SheetId } from "@/components/sheets/SheetArt";
import { LANGS, getCopy, href, site, type Lang } from "@/content/site";
import { pageMetadata } from "@/lib/meta";

export const dynamicParams = false;
export function generateStaticParams() {
  return LANGS.flatMap((lang) => SHEET_IDS.map((sheet) => ({ lang, sheet })));
}

type Props = { params: Promise<{ lang: string; sheet: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang, sheet } = await params;
  const l = getCopy(lang as Lang).learn;
  const s = l.sheets[sheet];
  if (!s) return {};
  return pageMetadata(lang as Lang, `/learn/${sheet}`, s.title, l.label);
}

/** A4 printable activity sheet. TODO(review): [Deepshikha to review these sheets]. */
export default async function Sheet({ params }: Props) {
  const { lang: rawLang, sheet } = await params;
  const lang = rawLang as Lang;
  if (!(SHEET_IDS as readonly string[]).includes(sheet)) notFound();
  const l = getCopy(lang).learn;
  const s = l.sheets[sheet];

  return (
    <div className="bg-cream px-0 pb-16 pt-28 print:bg-white print:p-0">
      <div className="no-print mx-auto mb-6 flex max-w-[210mm] flex-wrap items-center justify-between gap-4 px-5">
        <Link href={href(lang, "/learn")} className="font-semibold text-forest underline underline-offset-4">
          ← {l.backToAll}
        </Link>
        <PrintButton label={l.print} />
      </div>

      <article className="a4-sheet mx-auto flex flex-col border border-line p-[14mm] shadow-xl">
        <div className="flex items-center justify-between">
          <Image src={site.logo.src} width={site.logo.width} height={site.logo.height} alt={site.logo.alt} className="h-[13mm] w-auto" />
          <p className="rounded-full border-[0.4mm] border-ink px-3 py-1 text-[9pt] font-bold">{l.label}</p>
        </div>

        <h1 className="mt-[6mm] text-[26pt] font-extrabold leading-tight text-forest">{s.title}</h1>
        <p className="mt-[1mm] text-[13pt] leading-snug text-ink">{s.text}</p>

        <div className="my-[5mm] min-h-0 flex-1">
          <SheetArt id={sheet as SheetId} t={l} />
        </div>

        <p className="rounded-[4mm] border-[0.4mm] border-ink p-[4mm] text-[11pt] leading-snug">
          <strong>{l.tipLabel}: </strong>
          {s.tip}
        </p>
        <p className="mt-[3mm] text-center text-[9pt] text-ink/70">{l.sheetFooter}</p>
      </article>
    </div>
  );
}
