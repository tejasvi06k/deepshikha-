import type { MetadataRoute } from "next";
import { LANGS, href, site } from "@/content/site";

const PATHS = ["/", "/enquire", "/early-signs", "/volunteer", "/feedback", "/poster", "/learn", "/learn/numbers", "/learn/colours", "/learn/shapes", "/learn/tracing", "/privacy", "/our-journey", "/survey", "/survey-results"];

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return PATHS.flatMap((p) =>
    LANGS.map((lang) => ({
      url: `${site.url}${href(lang, p)}`,
      lastModified: now,
      changeFrequency: p === "/" ? ("monthly" as const) : ("yearly" as const),
      priority: p === "/" ? 1 : p === "/enquire" ? 0.9 : 0.5,
      alternates: {
        languages: { en: `${site.url}${href("en", p)}`, hi: `${site.url}${href("hi", p)}` },
      },
    })),
  );
}
