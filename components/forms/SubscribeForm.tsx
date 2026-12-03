"use client";

import { useState } from "react";
import { subscribeSchema } from "@/lib/schemas";
import Button from "../Button";
import { useI18n } from "../I18nProvider";
import { Consent, Field, FailureNote, Honeypot, inputCls, useSubmit } from "./FormKit";

/** Optional updates sign-up (email or phone). Consent required. */
export default function SubscribeForm() {
  const { t, lang } = useI18n();
  const s = t.subscribe;
  const [contact, setContact] = useState("");
  const [consent, setConsent] = useState(false);
  const [website, setWebsite] = useState("");
  const { status, errors, submit } = useSubmit("/api/subscribe", subscribeSchema);

  if (status === "sent") {
    return (
      <p role="status" className="rounded-2xl bg-lime p-4 font-bold text-ink">
        {s.success}
      </p>
    );
  }

  return (
    <form
      noValidate
      className="relative space-y-4"
      onSubmit={(e) => {
        e.preventDefault();
        void submit({ contact, consent, lang, website });
      }}
    >
      <h3 className="text-xl font-bold text-forest">{s.title}</h3>
      <p className="text-muted">{s.text}</p>
      <Field name="contact" label={s.label} error={errors.contact} required>
        {(p) => (
          <input
            {...p}
            name="contact"
            autoComplete="email"
            placeholder={s.placeholder}
            value={contact}
            onChange={(e) => setContact(e.target.value)}
            className={inputCls(errors.contact)}
          />
        )}
      </Field>
      <Consent text={s.consent} checked={consent} onChange={setConsent} error={errors.consent} />
      <Honeypot value={website} onChange={setWebsite} />
      <Button type="submit" variant="forest" disabled={status === "sending"}>
        {status === "sending" ? t.ui.sending : s.button}
      </Button>
      <FailureNote status={status} />
    </form>
  );
}
