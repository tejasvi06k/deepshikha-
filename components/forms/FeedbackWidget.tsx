"use client";

import Link from "next/link";
import { useId, useState } from "react";
import { feedbackSchema } from "@/lib/schemas";
import { usePathname } from "next/navigation";
import { useI18n } from "../I18nProvider";
import { ErrorText, Honeypot, useSubmit, inputCls } from "./FormKit";

/** "Was this site helpful?" 1-5 + optional comment. Collects no personal details. */
export default function FeedbackWidget({ tone = "dark" }: { tone?: "light" | "dark" }) {
  const { t, lang, l } = useI18n();
  const uid = useId();
  const pathname = usePathname();
  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState("");
  const [website, setWebsite] = useState("");
  const { status, errors, submit } = useSubmit("/api/feedback", feedbackSchema);
  const w = t.widget;
  const dark = tone === "dark";

  if (status === "sent") {
    return (
      <p role="status" className={`font-bold ${dark ? "text-lime" : "text-forest"}`}>
        {w.thanks}
      </p>
    );
  }

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        void submit({ type: "widget", rating: rating || undefined, comment, page: pathname, lang, website });
      }}
      noValidate
      className="relative"
    >
      <fieldset>
        <legend className={`mb-2 font-bold ${dark ? "text-white" : "text-forest"}`}>{w.title}</legend>
        <div className="flex flex-wrap gap-2" role="radiogroup" aria-label={w.rate}>
          {[1, 2, 3, 4, 5].map((n) => {
            const id = `${uid}-r${n}`;
            const on = rating === n;
            return (
              <div key={n} className="relative">
                <input
                  type="radio"
                  id={id}
                  name={`${uid}-rating`}
                  checked={on}
                  onChange={() => setRating(n)}
                  className="peer sr-only-input"
                />
                <label
                  htmlFor={id}
                  aria-label={w.star.replace("{n}", String(n))}
                  className={`grid h-11 w-11 cursor-pointer place-items-center rounded-full border-2 text-base font-bold transition-colors peer-focus-visible:outline peer-focus-visible:outline-[3px] peer-focus-visible:outline-offset-2 ${
                    dark ? "peer-focus-visible:outline-lime" : "peer-focus-visible:outline-forest"
                  } ${
                    on
                      ? "border-lime bg-lime text-ink"
                      : dark
                        ? "border-white/40 text-white hover:bg-white/10"
                        : "border-forest/40 text-forest hover:bg-forest/5"
                  }`}
                >
                  {n}
                </label>
              </div>
            );
          })}
        </div>
        <ErrorText id={`${uid}-err`} error={errors.rating} />
      </fieldset>

      {rating > 0 && (
        <div className="mt-3 space-y-3">
          <label htmlFor={`${uid}-c`} className={`block text-sm ${dark ? "text-ondark" : "text-muted"}`}>
            {w.comment}
          </label>
          <textarea
            id={`${uid}-c`}
            rows={2}
            maxLength={500}
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            className={`${inputCls()} resize-y`}
          />
          <Honeypot value={website} onChange={setWebsite} />
          <div className="flex flex-wrap items-center gap-4">
            <button
              type="submit"
              disabled={status === "sending"}
              className="min-h-11 rounded-full bg-lime px-6 font-bold text-ink disabled:opacity-60"
            >
              {status === "sending" ? t.ui.sending : w.send}
            </button>
            <Link
              href={l("/feedback")}
              className={`text-sm font-semibold underline underline-offset-4 ${dark ? "text-lime" : "text-forest"}`}
            >
              {w.more}
            </Link>
          </div>
          {(status === "failed" || status === "limited") && (
            <p role="alert" className={`text-sm font-semibold ${dark ? "text-lime" : "text-ink"}`}>
              {t.forms.errors.invalid}
            </p>
          )}
        </div>
      )}
    </form>
  );
}
