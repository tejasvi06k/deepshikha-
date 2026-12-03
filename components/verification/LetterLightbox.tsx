"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

/**
 * Completion-letter preview that opens a full-screen lightbox (native <dialog>: focus trap,
 * Esc to close, focus returns to the preview). Without JavaScript the preview is a plain link
 * to the image, so it still opens.
 */
export default function LetterLightbox({
  src,
  width,
  height,
  alt,
  openLabel,
  closeLabel,
}: {
  src: string;
  width: number;
  height: number;
  alt: string;
  openLabel: string;
  closeLabel: string;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (open && !d.open) d.showModal();
    if (!open && d.open) d.close();
  }, [open]);

  return (
    <>
      <a
        href={src}
        onClick={(e) => {
          e.preventDefault();
          setOpen(true);
        }}
        aria-haspopup="dialog"
        aria-label={openLabel}
        className="group block overflow-hidden rounded-3xl border border-line bg-white p-3 shadow-[0_24px_60px_-30px_rgba(12,74,59,0.55)] transition-shadow hover:shadow-[0_30px_70px_-30px_rgba(12,74,59,0.7)]"
      >
        <Image src={src} width={width} height={height} alt={alt} sizes="(min-width: 768px) 360px, 92vw" className="h-auto w-full rounded-2xl" />
        <span className="mt-2 flex items-center justify-center gap-2 pb-1 text-sm font-semibold text-forest">
          <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
            <path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7" />
          </svg>
          {openLabel}
        </span>
      </a>

      <dialog
        ref={ref}
        data-lenis-prevent
        data-theme="light"
        aria-label={alt}
        onClose={() => setOpen(false)}
        onClick={(e) => {
          if (e.target === e.currentTarget) setOpen(false);
        }}
        className="ds-dialog m-auto max-h-[calc(100dvh-1rem)] w-[min(100%-1rem,900px)] overflow-y-auto overscroll-contain rounded-3xl bg-white p-0"
      >
        <div className="sticky top-0 z-10 flex justify-end bg-white/95 p-2">
          <button
            type="button"
            autoFocus
            onClick={() => setOpen(false)}
            className="inline-flex min-h-11 items-center gap-2 rounded-full bg-forest px-5 font-semibold text-white"
          >
            {closeLabel}
            <span aria-hidden="true">✕</span>
          </button>
        </div>
        <Image src={src} width={width} height={height} alt={alt} sizes="900px" className="h-auto w-full" />
      </dialog>
    </>
  );
}
