"use client";

import { useState } from "react";
import { volunteerSchema } from "@/lib/schemas";
import Button from "../Button";
import { useI18n } from "../I18nProvider";
import FeedbackWidget from "./FeedbackWidget";
import { Consent, FailureNote, Field, Honeypot, RadioPills, inputCls, useRevealOnSent, useSubmit } from "./FormKit";

export default function VolunteerForm() {
  const { t, lang } = useI18n();
  const q = t.volunteerPage;
  const [v, setV] = useState({ name: "", contact: "", interest: "", availability: "", message: "", consent: false, website: "" });
  const { status, errors, submit } = useSubmit("/api/volunteer", volunteerSchema);
  const doneRef = useRevealOnSent(status);
  const set = <K extends keyof typeof v>(k: K, val: (typeof v)[K]) => setV((s) => ({ ...s, [k]: val }));

  if (status === "sent") {
    return (
      <div ref={doneRef} tabIndex={-1} role="status" className="scroll-mt-28 space-y-6 outline-none">
        <div className="rounded-[2rem] bg-forest p-8 text-white sm:p-10">
          <h2 className="text-3xl font-semibold leading-tight">{q.successTitle}</h2>
          <p className="mt-3 text-lg text-ondark">{q.successText}</p>
        </div>
        <div className="rounded-[2rem] bg-forest p-6 sm:p-8" data-theme="dark">
          <FeedbackWidget tone="dark" />
        </div>
      </div>
    );
  }

  return (
    <form
      noValidate
      className="relative space-y-7 rounded-[2rem] border border-line bg-white p-6 sm:p-9"
      onSubmit={(e) => {
        e.preventDefault();
        void submit({ ...v, lang });
      }}
    >
      <p className="text-sm text-muted">{t.ui.required}</p>
      <div className="grid gap-6 sm:grid-cols-2">
        <Field name="name" label={q.name} error={errors.name} required>
          {(p) => <input {...p} name="name" autoComplete="name" value={v.name} onChange={(e) => set("name", e.target.value)} className={inputCls(errors.name)} />}
        </Field>
        <Field name="contact" label={q.contact} hint={q.contactHint} error={errors.contact} required>
          {(p) => <input {...p} name="contact" autoComplete="email" value={v.contact} onChange={(e) => set("contact", e.target.value)} className={inputCls(errors.contact)} />}
        </Field>
      </div>
      <RadioPills
        legend={q.interest}
        name="interest"
        required
        value={v.interest}
        onChange={(x) => set("interest", x)}
        error={errors.interest}
        options={[
          { value: "volunteering", label: q.interests.volunteering },
          { value: "internship", label: q.interests.internship },
          { value: "notsure", label: q.interests.notsure },
        ]}
      />
      <RadioPills
        legend={q.availability}
        name="availability"
        required
        value={v.availability}
        onChange={(x) => set("availability", x)}
        error={errors.availability}
        options={[
          { value: "weekdays", label: q.availabilities.weekdays },
          { value: "weekends", label: q.availabilities.weekends },
          { value: "flexible", label: q.availabilities.flexible },
        ]}
      />
      <Field name="message" label={`${q.message} ${t.ui.optional}`} hint={q.messageHint} error={errors.message}>
        {(p) => <textarea {...p} name="message" rows={4} maxLength={1000} value={v.message} onChange={(e) => set("message", e.target.value)} className={`${inputCls(errors.message)} resize-y`} />}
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
