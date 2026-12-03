"use client";

import { useEffect, useRef, type ReactNode } from "react";

/**
 * Fade + 24px rise when scrolled into view.
 * Pure CSS transition + one IntersectionObserver (no animation library),
 * so it costs almost no JavaScript. Styles live in globals.css ([data-reveal]).
 */
export default function Reveal({
  children,
  delay = 0,
  className,
  as = "div",
  variant,
}: {
  children?: ReactNode;
  delay?: number;
  className?: string;
  as?: "div" | "li";
  /** "line" draws a horizontal rule in from the left instead of fading */
  variant?: "line";
}) {
  const ref = useRef<HTMLDivElement>(null);
  const Tag = as as "div"; // "div" | "li" share the props used here

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (!("IntersectionObserver" in window)) {
      el.dataset.in = "true";
      return;
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.dataset.in = "true";
          io.disconnect();
        }
      },
      { rootMargin: "0px 0px -60px 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <Tag
      ref={ref}
      data-reveal={variant ?? ""}
      style={delay ? { transitionDelay: `${delay}s` } : undefined}
      className={className}
    >
      {children}
    </Tag>
  );
}
