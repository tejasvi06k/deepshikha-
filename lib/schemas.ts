import { z } from "zod";
import { ageBandKeys, concernKeys } from "@/content/types";

/**
 * Shared by the forms (client) and the API routes (server).
 * Error "messages" are short codes ("required", "phone", ...) that the UI
 * translates using copy.forms.errors, so errors appear in the visitor's language.
 */
export const PHONE_RE = /^[+\d][\d\s-]{7,15}$/;
export const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const lang = z.enum(["en", "hi"]).catch("en");
const name = z.string().trim().min(2, { message: "required" }).max(100, { message: "invalid" });
const phone = z.string().trim().regex(PHONE_RE, { message: "phone" });
const consent = z.literal(true, { message: "consent" });
const optionalText = (max: number) =>
  z
    .string()
    .trim()
    .max(max, { message: "invalid" })
    .optional()
    .transform((v) => v ?? "");
const rating = z.number({ message: "rating" }).int({ message: "rating" }).min(1, { message: "rating" }).max(5, { message: "rating" });
const contactField = z
  .string()
  .trim()
  .max(160, { message: "invalid" })
  .refine((v) => EMAIL_RE.test(v) || PHONE_RE.test(v), { message: "contact" });

/** Minimal data: no child name, no diagnosis. */
export const enquirySchema = z.object({
  parentName: name,
  phone,
  language: z.enum(["hindi", "english", "other"], { message: "required" }),
  ageBand: z.enum(ageBandKeys, { message: "required" }),
  area: z.string().trim().min(2, { message: "required" }).max(120, { message: "invalid" }),
  concerns: z.array(z.enum(concernKeys)).min(1, { message: "concerns" }),
  message: optionalText(1000),
  consent,
  lang,
});

export const volunteerSchema = z.object({
  name,
  contact: contactField,
  interest: z.enum(["volunteering", "internship", "notsure"], { message: "required" }),
  availability: z.enum(["weekdays", "weekends", "flexible"], { message: "required" }),
  message: optionalText(1000),
  consent,
  lang,
});

export const subscribeSchema = z.object({
  contact: contactField,
  consent,
  lang,
});

export const feedbackSchema = z.discriminatedUnion("type", [
  z.object({
    type: z.literal("widget"),
    rating,
    comment: optionalText(500),
    page: z.string().trim().max(120).optional().transform((v) => v ?? ""),
    lang,
  }),
  z.object({
    type: z.literal("structured"),
    role: z.enum(["parent", "staff", "volunteer", "community"], { message: "required" }),
    ease: rating,
    clarity: rating,
    language: z.enum(["good", "ok", "poor"], { message: "required" }),
    missing: optionalText(1000),
    wouldShare: z.enum(["yes", "no"], { message: "required" }),
    comment: optionalText(1000),
    consent,
    lang,
  }),
]);

/** Turn zod issues into { field: code } (first issue per field). */
export function issuesToErrors(issues: { path: PropertyKey[]; message: string }[]): Record<string, string> {
  const out: Record<string, string> = {};
  for (const i of issues) {
    const key = String(i.path[0] ?? "form");
    if (!(key in out)) out[key] = i.message.length < 16 && !i.message.includes(" ") ? i.message : "invalid";
  }
  return out;
}
