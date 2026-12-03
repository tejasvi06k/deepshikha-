"use client";

import { createContext, useContext, type ReactNode } from "react";
import type { Copy } from "@/content/copy.en";
import { href as hrefFor, type Lang } from "@/content/config";

interface Ctx {
  lang: Lang;
  t: Copy;
  /** language-aware internal link, e.g. l("/enquire") -> "/hi/enquire" */
  l: (path?: string) => string;
}

const I18nContext = createContext<Ctx | null>(null);

export function I18nProvider({ lang, t, children }: { lang: Lang; t: Copy; children: ReactNode }) {
  return (
    <I18nContext.Provider value={{ lang, t, l: (p = "/") => hrefFor(lang, p) }}>{children}</I18nContext.Provider>
  );
}

export function useI18n(): Ctx {
  const c = useContext(I18nContext);
  if (!c) throw new Error("useI18n must be used inside <I18nProvider>");
  return c;
}
