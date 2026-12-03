import type { Metadata } from "next";
import { href, site, type Lang } from "@/content/site";

/** Per-page metadata with canonical + hreflang alternates (en, hi, x-default). */
export function pageMetadata(lang: Lang, path: string, title: string, description: string): Metadata {
  return {
    title,
    description,
    alternates: {
      canonical: href(lang, path),
      languages: {
        en: href("en", path),
        hi: href("hi", path),
        "x-default": href("en", path),
      },
    },
    openGraph: {
      type: "website",
      siteName: site.name,
      title,
      description,
      locale: lang === "hi" ? "hi_IN" : "en_IN",
      url: href(lang, path),
      images: [{ url: "/logo.png", width: site.logo.width, height: site.logo.height, alt: site.logo.alt }],
    },
  };
}
