"use client";

import { useEffect } from "react";

/**
 * Lenis smooth scrolling with the anchor offset coming from CSS scroll-padding-top. Disabled for reduced motion.
 * Lenis is loaded after first paint so it never blocks the initial render.
 */
export default function SmoothScroll() {
  useEffect(() => {
    // ambient hero motion (floating tiles, flame) starts once the page has settled
    const ready = window.setTimeout(() => document.documentElement.classList.add("motion-ready"), 2000);

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return () => window.clearTimeout(ready);

    let cancelled = false;
    let cleanup: (() => void) | undefined;

    const start = async () => {
      const { default: Lenis } = await import("lenis");
      if (cancelled) return;
      const lenis = new Lenis({ lerp: 0.1, smoothWheel: true });
      let raf = 0;
      const loop = (t: number) => {
        lenis.raf(t);
        raf = requestAnimationFrame(loop);
      };
      raf = requestAnimationFrame(loop);

      const onClick = (e: MouseEvent) => {
        if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
        const a = (e.target as Element | null)?.closest?.("a[href*='#']") as HTMLAnchorElement | null;
        if (!a || a.target === "_blank") return;
        const url = new URL(a.href, window.location.href);
        if (url.origin !== window.location.origin || url.pathname !== window.location.pathname) return;
        const id = decodeURIComponent(url.hash.slice(1));
        const el = id ? document.getElementById(id) : null;
        if (!el) return;
        e.preventDefault();
        lenis.scrollTo(el, { duration: 1.2 }); // lands below the sticky nav via CSS scroll-padding-top
        history.pushState(null, "", url.hash);
      };
      document.addEventListener("click", onClick);

      cleanup = () => {
        document.removeEventListener("click", onClick);
        cancelAnimationFrame(raf);
        lenis.destroy();
      };
    };

    // wait until the browser is idle (or 1.2s) so hydration and first paint stay fast
    const idle = (window as unknown as { requestIdleCallback?: (cb: () => void, o?: { timeout: number }) => number })
      .requestIdleCallback;
    const handle = idle ? idle(start, { timeout: 1200 }) : window.setTimeout(start, 600);

    return () => {
      window.clearTimeout(ready);
      cancelled = true;
      cleanup?.();
      if (!idle) window.clearTimeout(handle);
    };
  }, []);

  return null;
}
