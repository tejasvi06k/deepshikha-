/**
 * FACTS and shared settings live in content/config.ts; words in content/copy.en.ts and
 * content/copy.hi.ts. Together, /content is the single place to edit text. Anything in
 * [square brackets] is a placeholder (see /PLACEHOLDERS.md).
 * Server code imports from here; client components import from "@/content/config".
 */
import { en, type Copy } from "./copy.en";
import { hi } from "./copy.hi";
import type { Lang } from "./types";

export * from "./config";

export function getCopy(lang: Lang): Copy {
  return lang === "hi" ? hi : en;
}
