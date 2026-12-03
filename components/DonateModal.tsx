"use client";

import { useEffect, useRef } from "react";
import { contactInfo, fmt } from "@/content/config";
import type { Frequency, PaymentResult } from "@/lib/payments";
import { formatRupees } from "@/lib/payments";
import { useI18n } from "./I18nProvider";
import { CloseIcon, MailIcon, PhoneIcon } from "./icons";

/**
 * Donation modal (native <dialog>: focus trap, Esc to close and focus
 * return come from the browser). Shows the "Payment coming soon" state
 * with placeholder details until a gateway is plugged into lib/payments.ts.
 */
export default function DonateModal({
  open,
  onClose,
  amount,
  frequency,
  result,
}: {
  open: boolean;
  onClose: () => void;
  amount: number | null;
  frequency: Frequency;
  result: PaymentResult | null;
}) {
  const { t } = useI18n();
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (open && !d.open) d.showModal();
    if (!open && d.open) d.close();
  }, [open]);

  const m = t.donate.modal;
  const phone = contactInfo.offices[0].phones[0];
  const title =
    amount !== null
      ? fmt(frequency === "monthly" ? m.yourGiftMonthly : m.yourGiftOnce, { amount: formatRupees(amount) })
      : m.yourGift;

  return (
    <dialog
      ref={ref}
      data-lenis-prevent
      data-theme="light"
      aria-labelledby="donate-modal-title"
      onClose={onClose}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="ds-dialog m-auto w-[calc(100%-2rem)] max-w-lg overscroll-contain rounded-[2rem] bg-white p-0 text-ink shadow-[0_40px_100px_-30px_rgba(0,0,0,0.7)]"
    >
      <div className="max-h-[calc(100dvh-2rem)] overflow-y-auto p-7 sm:p-9">
        <div className="flex items-start justify-between gap-4">
          <span className="inline-flex items-center gap-2 rounded-full bg-lime px-4 py-1.5 text-[13px] font-bold uppercase tracking-[0.1em] text-ink">
            <span aria-hidden="true" className="h-2 w-2 rounded-full bg-forest" />
            {m.status}
          </span>
          <button
            type="button"
            onClick={onClose}
            aria-label={m.close}
            className="grid h-11 w-11 shrink-0 place-items-center rounded-full text-forest hover:bg-forest/5"
          >
            <CloseIcon />
          </button>
        </div>

        <h3 id="donate-modal-title" className="mt-5 text-3xl font-bold tracking-tight text-forest">
          {title}
        </h3>
        <p className="mt-3 leading-relaxed text-muted">{m.body}</p>
        {result?.status === "error" && (
          <p role="alert" className="mt-3 font-semibold text-ink">
            {result.message}
          </p>
        )}

        <dl className="mt-6 divide-y divide-line rounded-2xl border border-dashed border-forest/40 bg-cream/60">
          {m.fields.map((f) => (
            <div key={f.label} className="flex items-center justify-between gap-4 px-5 py-3">
              <dt className="text-sm font-bold uppercase tracking-[0.1em] text-muted">{f.label}</dt>
              <dd className="text-right font-semibold text-forest">{f.value}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-3 text-sm text-muted">{t.donate.taxNote}</p>

        <div className="mt-7 rounded-2xl bg-forest p-5 text-white">
          <p className="font-semibold">{m.help}</p>
          <div className="mt-3 flex flex-wrap gap-x-6 gap-y-2 text-[15px]">
            <a
              href={`tel:${phone.tel}`}
              data-theme="dark"
              className="inline-flex items-center gap-2 font-semibold underline-offset-4 hover:underline"
            >
              <PhoneIcon className="h-4 w-4" /> {phone.display}
            </a>
            <a
              href={`mailto:${contactInfo.email}?subject=${encodeURIComponent(m.emailSubject)}`}
              data-theme="dark"
              className="inline-flex items-center gap-2 font-semibold underline-offset-4 hover:underline"
            >
              <MailIcon className="h-4 w-4" /> {contactInfo.email}
            </a>
          </div>
        </div>

        <button
          type="button"
          onClick={onClose}
          className="mt-6 min-h-11 rounded-full border border-forest/50 px-6 font-semibold text-forest hover:bg-forest/5"
        >
          {m.close}
        </button>
      </div>
    </dialog>
  );
}
