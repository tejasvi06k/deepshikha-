import { statSync } from "node:fs";
import path from "node:path";
import { contactInfo, getCopy, type Lang } from "@/content/site";
import Reveal from "../Reveal";
import LetterLightbox from "./LetterLightbox";

/** Files in /public/verification (single pages only: no enrolment number, no fee). */
const FILES = {
  letter: "/verification/deepshikha-completion-letter.pdf",
  abstract: "/verification/internship-report-abstract.pdf",
  preview: { src: "/verification/completion-letter-preview.jpg", width: 765, height: 990 },
};

function sizeOf(publicPath: string): string {
  try {
    const bytes = statSync(path.join(process.cwd(), "public", publicPath)).size;
    return bytes >= 1024 * 1024 ? `${(bytes / 1024 / 1024).toFixed(1)} MB` : `${Math.round(bytes / 1024)} KB`;
  } catch {
    return "PDF";
  }
}

function DocRow({ href, label, size, openLabel, downloadLabel, newTab }: { href: string; label: string; size: string; openLabel: string; downloadLabel: string; newTab: string }) {
  const file = href.split("/").pop();
  return (
    <li className="flex items-stretch gap-2">
      <a
        href={href}
        target="_blank"
        rel="noopener"
        className="flex min-h-14 flex-1 items-center gap-3 rounded-2xl border border-line bg-white px-4 py-2 text-left hover:bg-cream"
      >
        <span aria-hidden="true" className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-lime text-forest">
          <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round">
            <path d="M14 3H6a2 2 0 00-2 2v14a2 2 0 002 2h12a2 2 0 002-2V9z" />
            <path d="M14 3v6h6M8 13h8M8 17h5" strokeLinecap="round" />
          </svg>
        </span>
        <span>
          <span className="block font-bold leading-snug text-forest">{label}</span>
          <span className="block text-sm text-muted">
            {size} · {openLabel}
            <span className="sr-only"> ({newTab})</span>
          </span>
        </span>
      </a>
      <a
        href={href}
        download={file}
        aria-label={`${downloadLabel}: ${label}, ${size}`}
        className="grid min-h-14 w-14 shrink-0 place-items-center rounded-2xl border border-line bg-white text-forest hover:bg-cream"
      >
        <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M12 4v11M7 10l5 5 5-5M5 20h14" />
        </svg>
      </a>
    </li>
  );
}

/**
 * Verification card: a short statement in our own words, the letter preview (lightbox),
 * links to the two PDFs, how to confirm with Deepshikha, and a clear "student project" note.
 * Does NOT claim Deepshikha endorses the website.
 */
export default function VerificationCard({ lang, id = "verification" }: { lang: Lang; id?: string }) {
  const t = getCopy(lang);
  const v = t.verification;
  const school = contactInfo.offices[1];

  return (
    <section id={id} aria-labelledby={`${id}-title`} className="rounded-[2rem] border border-line bg-cream p-6 sm:p-9">
      <div className="flex flex-wrap items-center gap-3">
        <h2 id={`${id}-title`} className="text-[clamp(1.8rem,4vw,2.4rem)] font-medium leading-tight tracking-[-0.02em] text-forest">
          {v.title}
        </h2>
        <span className="rounded-full bg-lime px-3 py-1 text-[13px] font-bold text-ink">{v.badge}</span>
      </div>
      <p className="mt-4 max-w-3xl text-lg leading-relaxed text-ink">{v.statement}</p>

      <div className="mt-7 grid items-start gap-7 md:grid-cols-[minmax(0,22rem)_1fr]">
        <Reveal>
          <LetterLightbox
            src={FILES.preview.src}
            width={FILES.preview.width}
            height={FILES.preview.height}
            alt={v.previewAlt}
            openLabel={v.openPreview}
            closeLabel={v.close}
          />
        </Reveal>

        <div>
          <ul className="space-y-3">
            <DocRow href={FILES.letter} label={v.letter} size={sizeOf(FILES.letter)} openLabel={v.open} downloadLabel={v.download} newTab={t.ui.newTab} />
            <DocRow href={FILES.abstract} label={v.abstract} size={sizeOf(FILES.abstract)} openLabel={v.open} downloadLabel={v.download} newTab={t.ui.newTab} />
          </ul>
          <p className="mt-3 text-[15px] text-muted">{v.fullReport}</p>

          <p className="mt-6 rounded-2xl bg-white p-4 text-[15px] leading-relaxed text-ink">
            {(() => {
              const [before, rest] = v.confirm.split("{phones}");
              const [mid, after] = rest.split("{email}");
              return (
                <>
                  {before}
                  {school.phones.map((p, i) => (
                    <span key={p.tel}>
                      {i > 0 && " / "}
                      <a href={`tel:${p.tel}`} className="font-semibold text-forest underline underline-offset-4">
                        {p.display}
                      </a>
                    </span>
                  ))}
                  {mid}
                  <a href={`mailto:${contactInfo.email}`} className="font-semibold text-forest underline underline-offset-4">
                    {contactInfo.email}
                  </a>
                  {after}
                </>
              );
            })()}
          </p>

          <p className="mt-4 text-sm leading-relaxed text-muted">{v.note}</p>
        </div>
      </div>
    </section>
  );
}
