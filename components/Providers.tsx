"use client";

import type { ReactNode } from "react";
import type { Copy } from "@/content/copy.en";
import type { Lang } from "@/content/config";
import A11yControls from "./A11yControls";
import { I18nProvider } from "./I18nProvider";
import SmoothScroll from "./SmoothScroll";

export default function Providers({ lang, t, children }: { lang: Lang; t: Copy; children: ReactNode }) {
  return (
    <I18nProvider lang={lang} t={t}>
      <SmoothScroll />
      {children}
      <A11yControls />
    </I18nProvider>
  );
}
