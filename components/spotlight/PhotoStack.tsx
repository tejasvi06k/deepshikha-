"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { iconMap } from "../icons";
import type { IconName } from "@/content/types";

export interface Frame {
  id: string;
  src: string;
  alt: string;
  caption: string;
  month: string;
  area: number;
  intern: boolean;
}

interface Labels {
  gallery: string;
  pause: string;
  play: string;
  prev: string;
  next: string;
  slide: string;
  area: string;
  areasTitle: string;
  internLabel: string;
  privacy: string;
}

const AREA_ICONS: IconName[] = ["shapes", "heart", "book", "sensory", "megaphone", "users"];
const INTERVAL = 3500;

/**
 * Auto-advancing photo stack (crossfade + gentle Ken Burns zoom) with a six-area ticker.
 * WCAG 2.2.2: visible pause/play; pauses on hover and keyboard focus; no autoplay under
 * reduced motion. Prev/next buttons, arrow keys and swipe. Only frames that have been
 * shown (plus the next one) are mounted, so only the first photo loads up front.
 */
export default function PhotoStack({ frames, areas, labels }: { frames: Frame[]; areas: string[]; labels: Labels }) {
  const [idx, setIdx] = useState(0);
  const [userPaused, setUserPaused] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [reduced, setReduced] = useState(false);
  const [mounted, setMounted] = useState<Set<number>>(() => new Set([0, 1]));
  const startX = useRef<number | null>(null);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduced(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  const go = useCallback(
    (to: number) => {
      const next = (to + frames.length) % frames.length;
      setIdx(next);
      setMounted((m) => {
        const s = new Set(m);
        s.add(next);
        s.add((next + 1) % frames.length);
        return s;
      });
    },
    [frames.length],
  );

  const playing = !userPaused && !hovered && !focused && !reduced;

  useEffect(() => {
    if (!playing) return;
    const t = window.setTimeout(() => go(idx + 1), INTERVAL);
    return () => window.clearTimeout(t);
  }, [playing, idx, go]);

  const current = frames[idx];
  const counter = labels.slide.replace("{n}", String(idx + 1)).replace("{total}", String(frames.length));

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocusCapture={() => setFocused(true)}
      onBlurCapture={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node)) setFocused(false);
      }}
    >
      <section
        aria-roledescription="carousel"
        aria-label={labels.gallery}
        className="relative"
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") go(idx + 1);
          if (e.key === "ArrowLeft") go(idx - 1);
        }}
      >
        <div
          className="relative aspect-[4/3] w-full touch-pan-y overflow-hidden rounded-[2rem] bg-ink shadow-[0_40px_90px_-40px_rgba(0,0,0,0.7)] ring-1 ring-white/10 sm:aspect-[5/4]"
          onPointerDown={(e) => {
            startX.current = e.clientX;
          }}
          onPointerUp={(e) => {
            if (startX.current === null) return;
            const dx = e.clientX - startX.current;
            startX.current = null;
            if (Math.abs(dx) > 40) go(idx + (dx < 0 ? 1 : -1));
          }}
        >
          {frames.map((f, i) =>
            mounted.has(i) ? (
              <div
                key={f.id}
                aria-hidden={i !== idx}
                className={`absolute inset-0 transition-opacity duration-[900ms] ease-out ${i === idx ? "opacity-100" : "opacity-0"}`}
              >
                <div className={`absolute inset-0 ${i === idx && !reduced ? "kenburns" : ""}`}>
                  <Image
                    src={f.src}
                    alt={f.alt}
                    fill
                    sizes="(min-width: 1024px) 44vw, 92vw"
                    priority={i === 0}
                    fetchPriority={i === 0 ? "high" : "auto"}
                    className="object-cover"
                    draggable={false}
                  />
                </div>
              </div>
            ) : null,
          )}

          {current.intern && (
            <span className="absolute left-3 top-3 rounded-full bg-white/95 px-3 py-1 text-xs font-bold text-forest shadow-sm">
              {labels.internLabel}
            </span>
          )}

          {/* caption + area chips (static text; announced only when paused) */}
          <div className="absolute inset-x-3 bottom-3 flex flex-wrap items-end gap-2">
            <p className="rounded-2xl bg-white/95 px-3 py-1.5 text-[13px] font-semibold leading-snug text-ink shadow-sm">
              {current.caption} <span className="text-muted">· {current.month}</span>
            </p>
            <p className="rounded-full bg-lime px-3 py-1 text-xs font-bold text-ink">
              {labels.area} {current.area}
            </p>
          </div>
        </div>

        <div className="mt-3 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => go(idx - 1)}
              aria-label={labels.prev}
              className="grid h-11 w-11 place-items-center rounded-full border border-white/30 text-white hover:bg-white/10"
            >
              <span aria-hidden="true">←</span>
            </button>
            <button
              type="button"
              onClick={() => setUserPaused((p) => !p)}
              aria-label={userPaused || reduced ? labels.play : labels.pause}
              aria-pressed={userPaused}
              className="grid h-11 w-11 place-items-center rounded-full bg-lime text-ink"
            >
              {userPaused || reduced ? (
                <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
                  <path d="M8 5v14l11-7z" fill="currentColor" />
                </svg>
              ) : (
                <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
                  <path d="M7 5h4v14H7zM13 5h4v14h-4z" fill="currentColor" />
                </svg>
              )}
            </button>
            <button
              type="button"
              onClick={() => go(idx + 1)}
              aria-label={labels.next}
              className="grid h-11 w-11 place-items-center rounded-full border border-white/30 text-white hover:bg-white/10"
            >
              <span aria-hidden="true">→</span>
            </button>
          </div>
          <p aria-live={playing ? "off" : "polite"} className="text-sm font-semibold text-ondark">
            {counter}
          </p>
        </div>
        <p className="mt-1 text-[13px] text-ondark">{labels.privacy}</p>
      </section>

      {/* six-area ticker: all six always readable; the current photo's area is highlighted */}
      <div className="mt-5">
        <p className="mb-2 text-xs font-bold uppercase tracking-[0.14em] text-lime">{labels.areasTitle}</p>
        <ol className="grid gap-1.5 sm:grid-cols-2">
          {areas.map((a, i) => {
            const Icon = iconMap[AREA_ICONS[i]];
            const active = current.area === i + 1;
            return (
              <li
                key={a}
                aria-current={active ? "true" : undefined}
                className={`typein flex items-center gap-2.5 rounded-xl px-3 py-2 text-[14px] font-semibold leading-snug transition-colors duration-500 ${
                  active ? "bg-lime text-ink" : "bg-white/[0.06] text-white"
                }`}
                style={{ ["--d" as string]: `${0.9 + i * 0.35}s` }}
              >
                <Icon className="h-4 w-4 shrink-0" />
                <span>
                  <span className="sr-only">{i + 1}. </span>
                  {a}
                </span>
              </li>
            );
          })}
        </ol>
      </div>
    </div>
  );
}
