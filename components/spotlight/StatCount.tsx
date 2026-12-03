"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Count-up number for the spotlight stat chips. The server renders the final value
 * (readable without JavaScript and under reduced motion); after load it counts up once.
 * Uses requestAnimationFrame only, no animation library.
 */
export default function StatCount({ value, delay = 0 }: { value: number; delay?: number }) {
  const [n, setN] = useState(value);
  const started = useRef(false);

  useEffect(() => {
    if (started.current) return;
    started.current = true;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    const duration = 1200;
    const timer = window.setTimeout(() => {
      const t0 = performance.now();
      const tick = (t: number) => {
        const p = Math.min(1, (t - t0) / duration);
        const eased = 1 - Math.pow(1 - p, 3);
        setN(Math.round(eased * value));
        if (p < 1) raf = requestAnimationFrame(tick);
      };
      setN(0);
      raf = requestAnimationFrame(tick);
    }, delay);
    return () => {
      window.clearTimeout(timer);
      cancelAnimationFrame(raf);
    };
  }, [value, delay]);

  return <span className="tabular-nums">{n}</span>;
}
