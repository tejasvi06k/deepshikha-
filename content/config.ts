/**
 * FACTS, settings and helpers with NO copy (words) in them, so client components can import
 * this file without shipping every English and Hindi string to the browser.
 * Words live in copy.en.ts / copy.hi.ts; content/site.ts re-exports everything here plus getCopy().
 */
import type { Lang } from "./types";

export type { Lang, IconName } from "./types";
export const LANGS: Lang[] = ["en", "hi"];
export const isLang = (v: string): v is Lang => v === "en" || v === "hi";


/** English lives at "/", Hindi at "/hi". */
export function href(lang: Lang, path = "/"): string {
  if (lang === "en") return path;
  return path === "/" ? "/hi" : `/hi${path}`;
}

/** Replace {tokens} in a copy string. */
export function fmt(s: string, vars: Record<string, string | number>): string {
  return s.replace(/\{(\w+)\}/g, (_, k) => String(vars[k] ?? `{${k}}`));
}

export const site = {
  name: "Deepshikha",
  fullName: "Deepshikha – Institute for Child Development and Mental Health",
  unitOf: "Purshree",
  /** TODO(url): set NEXT_PUBLIC_SITE_URL in Vercel to the final domain. */
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  existingSite: "https://www.deepshikhaindia.org",
  logo: {
    src: "/logo.png",
    width: 634,
    height: 169,
    alt: "Deepshikha logo: an institute for child development and mental health, a unit of Purshree",
  },
  /** Copied from the links on deepshikhaindia.org (tracking parameters removed). */
  social: {
    facebook: "https://www.facebook.com/DeepshikhaRanchi",
    instagram: "https://www.instagram.com/deepshikha_ranchi/",
  },
};

export interface Office {
  id: "head" | "school";
  lines: string[];
  phones: { display: string; tel: string }[];
  mapQuery: string;
  postalCode: string;
}

export const contactInfo = {
  email: "deepshikhainfo@gmail.com",
  /** TODO(whatsapp): confirm this number is active on WhatsApp. Digits only, with country code. */
  whatsappNumber: "916203837172",
  offices: [
    {
      id: "head",
      lines: ["Shradhanand Road, Upper Bazar", "Ranchi – 834001"],
      phones: [{ display: "0651-2214203", tel: "+916512214203" }],
      mapQuery: "Shradhanand Road, Upper Bazar, Ranchi 834001",
      postalCode: "834001",
    },
    {
      id: "school",
      lines: [
        "Tiji Devi Charitable Trust Complex",
        "Ara Gate Railway Flyover, PO-Mahilong, PS-Tatisilway",
        "Ranchi – 835103",
      ],
      phones: [
        { display: "6203837172", tel: "+916203837172" },
        { display: "0651-2911480", tel: "+916512911480" },
      ],
      mapQuery:
        "Tiji Devi Charitable Trust Complex, Ara Gate Railway Flyover, Mahilong, Ranchi 835103",
      postalCode: "835103",
    },
  ] as Office[],
};

export const mapsUrl = (q: string) =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(q)}`;

export const whatsappUrl = (text?: string) =>
  `https://wa.me/${contactInfo.whatsappNumber}${text ? `?text=${encodeURIComponent(text)}` : ""}`;

/** Donation settings that are not words. */
export const donateConfig = {
  customMin: 50,
  customMax: 1000000,
  progressReference: 2500,
  /**
   * TODO(impact-copy): set to true ONLY once Deepshikha confirms that gifts go
   * entirely to the described work. While false, custom amounts use neutral wording.
   */
  everyRupeeConfirmed: false,
};

export { concernKeys, ageBandKeys } from "./types";

/**
 * Web-safe photos (faces blurred, GPS stamps cropped, metadata stripped on build).
 * Dates are from each photo's original GPS stamp. Captions and alt text live in the copy files.
 * Never add photos from photos-originals-PRIVATE/.
 */
export const photos = {
  "tlm-june": { src: "/photos/tlm-june.jpg", width: 576, height: 536, date: "2026-06-12" },
  "writing-support": { src: "/photos/writing-support.jpg", width: 1024, height: 516, date: "2026-06-15" },
  "one-to-one-reading": { src: "/photos/one-to-one-reading.jpg", width: 576, height: 536, date: "2026-06-17" },
  "number-activity": { src: "/photos/number-activity.jpg", width: 434, height: 536, date: "2026-06-24" },
  "tlm-july": { src: "/photos/tlm-july.jpg", width: 576, height: 536, date: "2026-07-04" },
  "sensory-board-work": { src: "/photos/sensory-board-work.jpg", width: 434, height: 536, date: "2026-07-07" },
  "birthday-celebration": { src: "/photos/birthday-celebration.jpg", width: 576, height: 536, date: "2026-07-07" },
  "awareness-video-session": { src: "/photos/awareness-video-session.jpg", width: 960, height: 424, date: "2026-07-15" },
} as const;
export type PhotoId = keyof typeof photos;

/**
 * Google Form embed for /survey, from NEXT_PUBLIC_SURVEY_EMBED_URL (read at build time).
 * Only https Google Forms URLs are accepted; anything else counts as "not set".
 */
export function surveyEmbedUrl(): string | null {
  const raw = process.env.NEXT_PUBLIC_SURVEY_EMBED_URL?.trim();
  if (!raw) return null;
  try {
    const u = new URL(raw);
    const ok = u.protocol === "https:" && (u.hostname === "docs.google.com" || u.hostname === "forms.gle");
    return ok ? u.toString() : null;
  } catch {
    return null;
  }
}

/**
 * INTERNSHIP SPOTLIGHT: the full-screen showcase at the top of the home page.
 * Set to false to hide it (for example after the university evaluation). Nothing else needs to change.
 */
export const SHOW_INTERNSHIP_SPOTLIGHT = true;

/**
 * Internship facts used by the spotlight and /our-journey. Only verified facts; anything unknown is an
 * "[Add: …]" placeholder listed in PLACEHOLDERS.md. Results stay null until real data exists (never fake them).
 */
export const internship = {
  internName: "Tejasvi Katkar",
  /** Credited as "Website design and development". */
  developerName: "Tejasvi Katkar",
  days: 25,
  areas: 6,
  /** [CHECK] the latest brief says 16 questions; an earlier brief said the Google Form has 13. Set the real number. */
  surveyQuestionCount: 16,
  /** Real results only, with their source. Leave null until collected. */
  results: {
    surveyResponses: null as number | null,
    surveySource: "", // e.g. "Google Form, 1 to 10 Dec 2026"
    feedbackResponses: null as number | null,
    feedbackSource: "",
    enquiries: null as number | null,
    enquiriesSource: "",
    /** one line for the spotlight's EVIDENCE step, e.g. "42 survey responses: 7 in 10 ..." */
    evidenceLine: null as string | null,
  },
  /** Spotlight photo order (intern shown first) and the contribution area (1 to 6) each photo illustrates. */
  spotlightPhotos: [
    { id: "tlm-june", area: 1 },
    { id: "number-activity", area: 3 },
    { id: "one-to-one-reading", area: 3 },
    { id: "writing-support", area: 3 },
    { id: "tlm-july", area: 1 },
    { id: "sensory-board-work", area: 4 },
    { id: "awareness-video-session", area: 5 },
    { id: "birthday-celebration", area: 6 },
  ] as { id: PhotoId; area: number }[],
};
