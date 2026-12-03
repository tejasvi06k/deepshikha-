"use client";

import Link from "next/link";
import { useCallback, useEffect, useId, useRef, useState, type ReactNode } from "react";
import type { ZodType } from "zod";
import { contactInfo, fmt } from "@/content/config";
import { useI18n } from "../I18nProvider";
import { Check } from "../icons";

export type Status = "idle" | "sending" | "sent" | "failed" | "limited";
export type Errors = Record<string, string>;

/** Validate on the client, post JSON, map server errors back to fields. */
export function useSubmit(url: string, schema: ZodType) {
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<Errors>({});

  const submit = useCallback(
    async (data: Record<string, unknown>): Promise<boolean> => {
      const parsed = schema.safeParse(data);
      if (!parsed.success) {
        const e: Errors = {};
        for (const i of parsed.error.issues) {
          const k = String(i.path[0] ?? "form");
          if (!(k in e)) e[k] = i.message.length < 16 && !i.message.includes(" ") ? i.message : "invalid";
        }
        setErrors(e);
        return false;
      }
      setErrors({});
      setStatus("sending");
      try {
        const res = await fetch(url, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(data),
        });
        if (res.ok) {
          setStatus("sent");
          return true;
        }
        if (res.status === 422) {
          const body = (await res.json()) as { errors?: Errors };
          setErrors(body.errors ?? {});
          setStatus("idle");
        } else setStatus(res.status === 429 ? "limited" : "failed");
      } catch {
        setStatus("failed");
      }
      return false;
    },
    [url, schema],
  );

  return { status, errors, submit, setStatus, setErrors };
}

/** After a successful submit the form is replaced by a confirmation: bring it into view and focus it. */
export function useRevealOnSent(status: Status) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (status === "sent") {
      ref.current?.scrollIntoView({ block: "start" });
      ref.current?.focus({ preventScroll: true });
    }
  }, [status]);
  return ref;
}

export const inputCls = (error?: string) =>
  `w-full rounded-2xl border bg-white px-4 py-3 text-base text-ink placeholder:text-muted/80 outline-none transition-shadow focus:ring-2 focus:ring-forest ${
    error ? "border-2 border-ink" : "border-forest/30"
  }`;

export function ErrorText({ id, error }: { id: string; error?: string }) {
  const { t } = useI18n();
  if (!error) return null;
  return (
    <p id={id} role="alert" className="mt-1.5 text-sm font-semibold text-ink">
      <span aria-hidden="true">⚠ </span>
      {t.forms.errors[error] ?? t.forms.errors.invalid}
    </p>
  );
}

/** Label + control + hint + error, wired up for assistive technology. */
export function Field({
  name,
  label,
  hint,
  error,
  required,
  children,
}: {
  name: string;
  label: string;
  hint?: string;
  error?: string;
  required?: boolean;
  children: (p: { id: string; "aria-invalid"?: true; "aria-describedby"?: string }) => ReactNode;
}) {
  const uid = useId();
  const id = `${uid}-${name}`;
  const describedBy = [hint ? `${id}-hint` : "", error ? `${id}-err` : ""].filter(Boolean).join(" ") || undefined;
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-[15px] font-bold text-forest">
        {label}
        {required && <span aria-hidden="true"> *</span>}
      </label>
      {hint && (
        <p id={`${id}-hint`} className="mb-1.5 text-sm text-muted">
          {hint}
        </p>
      )}
      {children({ id, "aria-invalid": error ? true : undefined, "aria-describedby": describedBy })}
      <ErrorText id={`${id}-err`} error={error} />
    </div>
  );
}

/** Pill-style single choice (native radios, so arrow keys work). */
export function RadioPills({
  legend,
  name,
  options,
  value,
  onChange,
  error,
  required,
  hint,
}: {
  legend: string;
  name: string;
  options: { value: string; label: string }[];
  value: string;
  onChange: (v: string) => void;
  error?: string;
  required?: boolean;
  hint?: string;
}) {
  const uid = useId();
  return (
    <fieldset aria-describedby={error ? `${uid}-err` : undefined}>
      <legend className="mb-1.5 text-[15px] font-bold text-forest">
        {legend}
        {required && <span aria-hidden="true"> *</span>}
      </legend>
      {hint && <p className="mb-1.5 text-sm text-muted">{hint}</p>}
      <div className="flex flex-wrap gap-2">
        {options.map((o) => {
          const on = value === o.value;
          const id = `${uid}-${name}-${o.value}`;
          return (
            <div key={o.value} className="relative">
              <input
                type="radio"
                id={id}
                name={`${uid}-${name}`}
                value={o.value}
                checked={on}
                onChange={() => onChange(o.value)}
                className="peer sr-only-input"
              />
              <label
                htmlFor={id}
                className={`flex min-h-11 cursor-pointer items-center gap-2 rounded-full border-2 px-5 text-[15px] font-semibold transition-colors peer-focus-visible:outline peer-focus-visible:outline-[3px] peer-focus-visible:outline-offset-2 peer-focus-visible:outline-forest ${
                  on ? "border-forest bg-lime text-ink" : "border-forest/30 bg-white text-forest hover:bg-forest/5"
                }`}
              >
                {on && <Check className="h-4 w-4" />}
                {o.label}
              </label>
            </div>
          );
        })}
      </div>
      <ErrorText id={`${uid}-err`} error={error} />
    </fieldset>
  );
}

/** Tick-box group (native checkboxes). */
export function CheckGroup({
  legend,
  hint,
  options,
  values,
  onChange,
  error,
  required,
}: {
  legend: string;
  hint?: string;
  options: { value: string; label: string }[];
  values: string[];
  onChange: (v: string[]) => void;
  error?: string;
  required?: boolean;
}) {
  const uid = useId();
  const toggle = (v: string) => onChange(values.includes(v) ? values.filter((x) => x !== v) : [...values, v]);
  return (
    <fieldset aria-describedby={error ? `${uid}-err` : undefined}>
      <legend className="mb-1 text-[15px] font-bold text-forest">
        {legend}
        {required && <span aria-hidden="true"> *</span>}
      </legend>
      {hint && <p className="mb-2 text-sm text-muted">{hint}</p>}
      <div className="grid gap-2 sm:grid-cols-2">
        {options.map((o) => {
          const on = values.includes(o.value);
          const id = `${uid}-${o.value}`;
          return (
            <div key={o.value} className="relative">
              <input type="checkbox" id={id} checked={on} onChange={() => toggle(o.value)} className="peer sr-only-input" />
              <label
                htmlFor={id}
                className={`flex min-h-12 cursor-pointer items-center gap-3 rounded-2xl border-2 px-4 py-2 text-[15px] font-semibold leading-snug transition-colors peer-focus-visible:outline peer-focus-visible:outline-[3px] peer-focus-visible:outline-offset-2 peer-focus-visible:outline-forest ${
                  on ? "border-forest bg-lime text-ink" : "border-forest/30 bg-white text-ink hover:bg-forest/5"
                }`}
              >
                <span
                  aria-hidden="true"
                  className={`grid h-6 w-6 shrink-0 place-items-center rounded-md border-2 ${on ? "border-forest bg-forest text-lime" : "border-forest/50 bg-white"}`}
                >
                  {on && <Check className="h-4 w-4" />}
                </span>
                {o.label}
              </label>
            </div>
          );
        })}
      </div>
      <ErrorText id={`${uid}-err`} error={error} />
    </fieldset>
  );
}

/** Plain-language consent checkbox + privacy note. Required on every form that collects personal data. */
export function Consent({
  text,
  checked,
  onChange,
  error,
}: {
  text: string;
  checked: boolean;
  onChange: (v: boolean) => void;
  error?: string;
}) {
  const uid = useId();
  const { t, l } = useI18n();
  return (
    <div className="rounded-2xl bg-cream p-4">
      <div className="flex items-start gap-3">
        <input
          id={`${uid}-consent`}
          type="checkbox"
          checked={checked}
          onChange={(e) => onChange(e.target.checked)}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? `${uid}-err` : undefined}
          className="mt-1 h-6 w-6 shrink-0 accent-[#0C4A3B]"
        />
        <label htmlFor={`${uid}-consent`} className="text-[15px] font-semibold leading-snug text-ink">
          {text} <span aria-hidden="true">*</span>
        </label>
      </div>
      <ErrorText id={`${uid}-err`} error={error} />
      <p className="mt-3 text-sm leading-relaxed text-muted">
        {t.forms.privacyNote}{" "}
        <Link href={l("/privacy")} className="font-semibold text-forest underline underline-offset-4">
          {t.forms.privacyLink}
        </Link>
        .
      </p>
    </div>
  );
}

/** Hidden field that only bots fill in. */
export function Honeypot({ value, onChange }: { value: string; onChange: (v: string) => void }) {
  return (
    <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
      <label>
        Website
        <input tabIndex={-1} autoComplete="off" value={value} onChange={(e) => onChange(e.target.value)} />
      </label>
    </div>
  );
}

/** Shown when saving fails or the visitor is rate limited: always offers a phone number. */
export function FailureNote({ status }: { status: Status }) {
  const { t } = useI18n();
  if (status !== "failed" && status !== "limited") return null;
  const phone = contactInfo.offices[1].phones[0].display;
  const msg = status === "limited" ? t.forms.rateLimited : t.forms.failed;
  return (
    <p role="alert" className="rounded-2xl border-2 border-ink bg-white p-4 text-[15px] font-semibold text-ink">
      {fmt(msg, { phone, email: contactInfo.email })}
    </p>
  );
}
