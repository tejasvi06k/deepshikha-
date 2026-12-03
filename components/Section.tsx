import type { ReactNode } from "react";

type Theme = "forest" | "white" | "cream";

const bg: Record<Theme, string> = {
  forest: "bg-forest text-white",
  white: "bg-white text-ink",
  cream: "bg-cream text-ink",
};

export function Section({
  id,
  theme,
  children,
  className = "",
  labelledBy,
}: {
  id?: string;
  theme: Theme;
  children: ReactNode;
  className?: string;
  labelledBy?: string;
}) {  return (
    <section
      id={id}
      aria-labelledby={labelledBy}
      data-theme={theme === "forest" ? "dark" : "light"}
      className={`${bg[theme]} ${className}`}
    >
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 lg:py-28">{children}</div>
    </section>
  );
}

/** Highlighted Fraunces-italic word */
export function Em({
  children,
  tone,
  mode = "view",
}: {
  children: ReactNode;
  tone: "dark" | "light";
  mode?: "view" | "load";
}) {
  return (
    <em className={`hl ${tone === "dark" ? "hl-dark" : "hl-light"} ${mode === "load" ? "hl-load" : "hl-view"}`}>
      {children}
    </em>
  );
}

export function Eyebrow({ children, tone }: { children: ReactNode; tone: "dark" | "light" }) {
  return (
    <p
      className={`mb-4 inline-flex items-center gap-2 text-sm font-bold uppercase tracking-[0.14em] ${
        tone === "dark" ? "text-lime" : "text-forest"
      }`}
    >
      <span aria-hidden="true" className={`h-px w-8 ${tone === "dark" ? "bg-lime" : "bg-forest"}`} />
      {children}
    </p>
  );
}

export function H2({
  id,
  tone,
  start,
  em,
  end,
}: {
  id: string;
  tone: "dark" | "light";
  start: string;
  em: string;
  end?: string;
}) {
  return (
    <h2
      id={id}
      className={`text-[clamp(2.25rem,5.2vw,3.5rem)] font-medium leading-[1.08] tracking-[-0.025em] ${
        tone === "dark" ? "text-white" : "text-forest"
      }`}
    >
      {start} <Em tone={tone}>{em}</Em>
      {end ? ` ${end}` : ""}
    </h2>
  );
}
