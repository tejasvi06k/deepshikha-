"use client";

import { useEffect, useState } from "react";
import { useI18n } from "./I18nProvider";
import { CopyIcon, ShareIcon, WhatsAppIcon } from "./icons";

/** One-tap sharing: WhatsApp, the Web Share API (where available) and copy-link. */
export default function ShareButtons({ tone = "light", path = "/" }: { tone?: "light" | "dark"; path?: string }) {
  const { t, l } = useI18n();
  const [canShare, setCanShare] = useState(false);
  const [copied, setCopied] = useState(false);
  const [origin, setOrigin] = useState("");

  useEffect(() => {
    setOrigin(window.location.origin); // eslint-disable-line react-hooks/set-state-in-effect
    setCanShare(typeof navigator.share === "function");
  }, []);

  const url = `${origin}${l(path)}`;
  const text = t.spread.shareText;

  const btn =
    tone === "dark"
      ? "border border-lime/70 text-white hover:bg-white/10"
      : "border border-forest/50 text-forest hover:bg-forest/5";
  const cls = `inline-flex min-h-11 items-center gap-2 rounded-full px-5 text-[15px] font-semibold ${btn}`;

  async function copy() {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      window.prompt(url, url);
    }
  }

  return (
    <div className="flex flex-wrap items-center gap-3">
      <a
        href={`https://wa.me/?text=${encodeURIComponent(`${text} ${url}`)}`}
        target="_blank"
        rel="noopener noreferrer"
        className={cls}
      >
        <WhatsAppIcon className="h-5 w-5" />
        {t.spread.whatsapp}
        <span className="sr-only"> ({t.ui.newTab})</span>
      </a>
      {canShare && (
        <button
          type="button"
          className={cls}
          onClick={() => navigator.share({ title: t.spread.shareTitle, text, url }).catch(() => {})}
        >
          <ShareIcon className="h-5 w-5" />
          {t.spread.native}
        </button>
      )}
      <button type="button" className={cls} onClick={copy}>
        <CopyIcon className="h-5 w-5" />
        {t.spread.copy}
      </button>
      <span role="status" className={`text-sm font-semibold ${tone === "dark" ? "text-lime" : "text-forest"}`}>
        {copied ? t.spread.copied : ""}
      </span>
    </div>
  );
}
