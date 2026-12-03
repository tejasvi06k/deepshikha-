"use client";

import { useId, useState } from "react";
import { feedbackSchema } from "@/lib/schemas";
import Button from "../Button";
import { useI18n } from "../I18nProvider";
import { Consent, ErrorText, FailureNote, Field, Honeypot, RadioPills, inputCls, useRevealOnSent, useSubmit } from "./FormKit";

/** 1-5 scale as native radios with a legend and end labels. */
function Scale({
  legend,
  value,
  onChange,
  error,
  low,
  high,
}: {
  legend: string;
  value: number;
  onChange: (n: number) => void;
  error?: string;
  low: string;
  high: string;
}) {
  const uid = useId();
  return (
    <fieldset aria-describedby={error ? `${uid}-err` : undefined}>
      <legend className="mb-2 text-[15px] font-bold text-forest">
        {legend} <span aria-hidden="true">*</span>
      </legend>
      <div className="flex flex-wrap gap-2">
        {[1, 2, 3, 4, 5].map((n) => {
          const id = `${uid}-${n}`;
          const on = value === n;
          return (
            <div key={n} className="relative">
              <input type="radio" id={id} name={uid} checked={on} onChange={() => onChange(n)} className="peer sr-only-input" />
              <label
                htmlFor={id}
                className={`grid h-12 w-12 cursor-pointer place-items-center rounded-full border-2 text-lg font-bold transition-colors peer-focus-visible:outline peer-focus-visible:outline-[3px] peer-focus-visible:outline-offset-2 peer-focus-visible:outline-forest ${
                  on ? "border-forest bg-lime text-ink" : "border-forest/30 bg-white text-forest hover:bg-forest/5"
                }`}
              >
                {n}
              </label>
            </div>
          );
        })}
      </div>
      <p className="mt-2 flex flex-wrap justify-between gap-x-6 text-sm text-muted">
        <span>{low}</span>
        <span>{high}</span>
      </p>
      <ErrorText id={`${uid}-err`} error={error} />
    </fieldset>
  );
}

export default function FeedbackForm() {
  const { t, lang } = useI18n();
  const q = t.feedbackPage;
  const [v, setV] = useState({
    role: "",
    ease: 0,
    clarity: 0,
    language: "",
    missing: "",
    wouldShare: "",
    comment: "",
    consent: false,
    website: "",
  });
  const { status, errors, submit } = useSubmit("/api/feedback", feedbackSchema);
  const doneRef = useRevealOnSent(status);
  const set = <K extends keyof typeof v>(k: K, val: (typeof v)[K]) => setV((s) => ({ ...s, [k]: val }));

  if (status === "sent") {
    return (
      <div ref={doneRef} tabIndex={-1} role="status" className="scroll-mt-28 rounded-[2rem] bg-forest p-8 text-white outline-none sm:p-10">
        <h2 className="text-3xl font-semibold leading-tight">{q.successTitle}</h2>
        <p className="mt-3 text-lg text-ondark">{q.successText}</p>
      </div>
    );
  }

  return (
    <form
      noValidate
      className="relative space-y-7 rounded-[2rem] border border-line bg-white p-6 sm:p-9"
      onSubmit={(e) => {
        e.preventDefault();
        void submit({
          type: "structured",
          ...v,
          ease: v.ease || undefined,
          clarity: v.clarity || undefined,
          lang,
        });
      }}
    >
      <p className="text-sm text-muted">{t.ui.required}</p>
      <RadioPills
        legend={q.role}
        name="role"
        required
        value={v.role}
        onChange={(x) => set("role", x)}
        error={errors.role}
        options={(["parent", "staff", "volunteer", "community"] as const).map((k) => ({ value: k, label: q.roles[k] }))}
      />
      <Scale legend={q.ease} value={v.ease} onChange={(n) => set("ease", n)} error={errors.ease} low={q.scaleLow} high={q.scaleHigh} />
      <Scale legend={q.clarity} value={v.clarity} onChange={(n) => set("clarity", n)} error={errors.clarity} low={q.scaleLow} high={q.scaleHigh} />
      <RadioPills
        legend={q.language}
        name="language"
        required
        value={v.language}
        onChange={(x) => set("language", x)}
        error={errors.language}
        options={(["good", "ok", "poor"] as const).map((k) => ({ value: k, label: q.languages[k] }))}
      />
      <Field name="missing" label={`${q.missing} ${t.ui.optional}`} error={errors.missing}>
        {(p) => <textarea {...p} name="missing" rows={3} maxLength={1000} value={v.missing} onChange={(e) => set("missing", e.target.value)} className={`${inputCls(errors.missing)} resize-y`} />}
      </Field>
      <RadioPills
        legend={q.wouldShare}
        name="wouldShare"
        required
        value={v.wouldShare}
        onChange={(x) => set("wouldShare", x)}
        error={errors.wouldShare}
        options={[
          { value: "yes", label: q.yes },
          { value: "no", label: q.no },
        ]}
      />
      <Field name="comment" label={`${q.comment} ${t.ui.optional}`} error={errors.comment}>
        {(p) => <textarea {...p} name="comment" rows={3} maxLength={1000} value={v.comment} onChange={(e) => set("comment", e.target.value)} className={`${inputCls(errors.comment)} resize-y`} />}
      </Field>
      <Consent text={q.consent} checked={v.consent} onChange={(x) => set("consent", x)} error={errors.consent} />
      <Honeypot value={v.website} onChange={(x) => set("website", x)} />
      <Button type="submit" variant="forest" size="lg" disabled={status === "sending"}>
        {status === "sending" ? t.ui.sending : q.submit}
      </Button>
      <FailureNote status={status} />
    </form>
  );
}
