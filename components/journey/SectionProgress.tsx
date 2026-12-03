"use client";

import { useEffect, useState } from "react";

/** Sticky progress list for the "What was done" sections; highlights the one in view. */
export default function SectionProgress({ items, label }: { items: { id: string; title: string }[]; label: string }) {
  const [active, setActive] = useState(items[0]?.id);

  useEffect(() => {
    const els = items.map((i) => document.getElementById(i.id)).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting);
        if (visible.length) setActive(visible[0].target.id);
      },
      { rootMargin: "-35% 0px -55% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [items]);

  return (
    <nav aria-label={label} className="sticky top-28 hidden self-start lg:block">
      <p className="mb-3 text-xs font-bold uppercase tracking-[0.14em] text-muted">{label}</p>
      <ol className="relative space-y-1 border-l-2 border-line">
        {items.map((i, n) => {
          const on = i.id === active;
          return (
            <li key={i.id}>
              <a
                href={`#${i.id}`}
                aria-current={on ? "true" : undefined}
                className={`-ml-0.5 block border-l-2 py-1.5 pl-4 text-[14px] leading-snug transition-colors ${
                  on ? "border-forest font-bold text-forest" : "border-transparent text-muted hover:text-ink"
                }`}
              >
                <span className="tabular-nums">{n + 1}.</span> {i.title}
              </a>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
