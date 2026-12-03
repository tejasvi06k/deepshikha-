"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useI18n } from "../I18nProvider";

/** Slim sticky pill shown once the visitor scrolls past the Internship Spotlight. */
export default function JourneyPill() {
  const { t, l } = useI18n();
  const [show, setShow] = useState(false);

  useEffect(() => {
    const el = document.getElementById("internship-spotlight");
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setShow(!e.isIntersecting && e.boundingClientRect.top < 0), {
      threshold: 0,
    });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div
      className={`no-print pointer-events-none fixed inset-x-0 top-[76px] z-40 flex justify-center transition-[opacity,transform] duration-300 ${
        show ? "translate-y-0 opacity-100" : "-translate-y-2 opacity-0"
      }`}
      aria-hidden={!show}
    >
      <Link
        href={l("/our-journey")}
        tabIndex={show ? 0 : -1}
        className="pointer-events-auto inline-flex min-h-9 items-center gap-2 rounded-full bg-forest px-4 py-1.5 text-[13px] font-bold text-white shadow-lg ring-1 ring-lime/50"
      >
        <span aria-hidden="true" className="h-2 w-2 rounded-full bg-lime" />
        {t.spotlight.pill2}
        <span aria-hidden="true">→</span>
      </Link>
    </div>
  );
}
