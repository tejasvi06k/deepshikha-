"use client";

import { useState } from "react";
import { ageBandKeys, concernKeys, contactInfo, mapsUrl } from "@/content/config";
import { enquirySchema } from "@/lib/schemas";
import Button from "../Button";
import { useI18n } from "../I18nProvider";
import ShareButtons from "../ShareButtons";
import { MailIcon, PhoneIcon, PinIcon } from "../icons";
import FeedbackWidget from "./FeedbackWidget";
import { CheckGroup, Consent, FailureNote, Field, Honeypot, RadioPills, inputCls, useRevealOnSent, useSubmit } from "./FormKit";

/** The 2-minute enquiry form for parents and guardians. Minimal data, explicit consent. */
export default function EnquiryForm() {
  const { t, lang, l } = useI18n();
  const q = t.enquire;
  const [v, setV] = useState({
    parentName: "",
    phone: "",
    language: lang === "hi" ? "hindi" : "english",
    ageBand: "",
    area: "",
    concerns: [] as string[],
    message: "",
    consent: false,
    website: "",
  });
  const { status, errors, submit } = useSubmit("/api/enquiry", enquirySchema);
  const topRef = useRevealOnSent(status);
  const set = <K extends keyof typeof v>(k: K, val: (typeof v)[K]) => setV((s) => ({ ...s, [k]: val }));
  const school = contactInfo.offices[1];

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    const ok = await submit({ ...v, lang });
    if (!ok)
      requestAnimationFrame(() =>
        (document.querySelector('[aria-invalid="true"], fieldset[aria-describedby]') as HTMLElement | null)?.focus?.(),
      );
  }

  if (status === "sent") {
    return (
      <div ref={topRef} role="status" tabIndex={-1} className="scroll-mt-28 space-y-6 outline-none">
        <div className="rounded-[2rem] bg-forest p-8 text-white sm:p-10">
          <h2 className="text-3xl font-semibold leading-tight">{q.successTitle}</h2>
          <p className="mt-3 text-lg text-ondark">{q.successText}</p>
          <div className="mt-6 space-y-4 rounded-3xl bg-white p-6 text-ink">
            <h3 className="font-bold text-forest">{t.contact.school}</h3>
            <p className="flex gap-3">
              <PinIcon className="mt-1 h-5 w-5 shrink-0 text-forest" />
              <span>
                {school.lines.map((line) => (
                  <span key={line} className="block">
                    {line}
                  </span>
                ))}
              </span>
            </p>
            <p className="flex flex-wrap items-center gap-x-4 gap-y-1">
              <PhoneIcon className="h-5 w-5 shrink-0 text-forest" />
              {school.phones.map((p) => (
                <a key={p.tel} href={`tel:${p.tel}`} className="font-semibold text-forest underline underline-offset-4">
                  {p.display}
                </a>
              ))}
            </p>
            <div className="flex flex-wrap gap-3 pt-1">
              <Button href={`tel:${school.phones[0].tel}`} variant="forest" icon={false}>
                {q.callSchool}
              </Button>
              <Button href={mapsUrl(school.mapQuery)} variant="outline-light" icon={false} external>
                {q.visit}
                <span className="sr-only"> ({t.ui.newTab})</span>
              </Button>
            </div>
            <p className="flex items-center gap-3 text-[15px]">
              <MailIcon className="h-5 w-5 text-forest" />
              <a href={`mailto:${contactInfo.email}`} className="font-semibold text-forest underline underline-offset-4">
                {contactInfo.email}
              </a>
            </p>
          </div>
        </div>

        <div className="rounded-[2rem] border border-line bg-cream p-6 sm:p-8">
          <h3 className="mb-4 text-xl font-bold text-forest">{t.spread.shareFamily}</h3>
          <ShareButtons />
          <p className="mt-6 border-t border-line pt-5">
            <a href={l("/survey")} className="font-bold text-forest underline underline-offset-4">
              {q.surveyCta}
            </a>
          </p>
        </div>

        <div className="rounded-[2rem] bg-forest p-6 sm:p-8" data-theme="dark">
          <FeedbackWidget tone="dark" />
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate className="relative space-y-7 rounded-[2rem] border border-line bg-white p-6 sm:p-9">
      <p className="flex items-start gap-2 rounded-2xl bg-cream px-4 py-3 text-[15px] font-semibold text-forest">
        <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true" className="mt-0.5 shrink-0">
          <rect x="5" y="11" width="14" height="10" rx="2" />
          <path d="M8 11V8a4 4 0 018 0v3" />
        </svg>
        {t.contactTiles.private}
      </p>
      <p className="text-sm text-muted">{t.ui.required}</p>

      <div className="grid gap-6 sm:grid-cols-2">
        <Field name="parentName" label={q.parentName} error={errors.parentName} required>
          {(p) => (
            <input {...p} name="parentName" autoComplete="name" value={v.parentName} onChange={(e) => set("parentName", e.target.value)} className={inputCls(errors.parentName)} />
          )}
        </Field>
        <Field name="phone" label={q.phone} hint={q.phoneHint} error={errors.phone} required>
          {(p) => (
            <input {...p} name="phone" type="tel" inputMode="tel" autoComplete="tel" value={v.phone} onChange={(e) => set("phone", e.target.value)} className={inputCls(errors.phone)} />
          )}
        </Field>
      </div>

      <RadioPills
        legend={q.language}
        name="language"
        required
        value={v.language}
        onChange={(x) => set("language", x)}
        error={errors.language}
        options={[
          { value: "hindi", label: q.languages.hindi },
          { value: "english", label: q.languages.english },
          { value: "other", label: q.languages.other },
        ]}
      />

      <RadioPills
        legend={q.ageBand}
        name="ageBand"
        required
        value={v.ageBand}
        onChange={(x) => set("ageBand", x)}
        error={errors.ageBand}
        options={ageBandKeys.map((k) => ({ value: k, label: q.ageBands[k] }))}
      />

      <Field name="area" label={q.area} error={errors.area} required>
        {(p) => (
          <input {...p} name="area" autoComplete="address-level2" value={v.area} onChange={(e) => set("area", e.target.value)} className={inputCls(errors.area)} />
        )}
      </Field>

      <CheckGroup
        legend={q.concerns}
        hint={q.concernsHint}
        required
        values={v.concerns}
        onChange={(x) => set("concerns", x)}
        error={errors.concerns}
        options={concernKeys.map((k) => ({ value: k, label: q.concernOptions[k] }))}
      />

      <Field name="message" label={`${q.message} ${t.ui.optional}`} hint={q.messageHint} error={errors.message}>
        {(p) => (
          <textarea {...p} name="message" rows={4} maxLength={1000} value={v.message} onChange={(e) => set("message", e.target.value)} className={`${inputCls(errors.message)} resize-y`} />
        )}
      </Field>

      <Consent text={q.consent} checked={v.consent} onChange={(x) => set("consent", x)} error={errors.consent} />
      <Honeypot value={v.website} onChange={(x) => set("website", x)} />

      <div className="flex flex-wrap items-center gap-4">
        <Button type="submit" variant="forest" size="lg" disabled={status === "sending"}>
          {status === "sending" ? t.ui.sending : q.submit}
        </Button>
      </div>
      <FailureNote status={status} />
    </form>
  );
}
