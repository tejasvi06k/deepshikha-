import type { ReactNode } from "react";
import { Em, Eyebrow } from "./Section";

/** Standard header for the inner pages (the page's single h1). */
export default function PageHeader({
  eyebrow,
  start,
  em,
  end,
  intro,
  children,
}: {
  eyebrow: string;
  start: string;
  em: string;
  end?: string;
  intro?: string;
  children?: ReactNode;
}) {
  return (
    <header className="mb-10">
      {eyebrow && <Eyebrow tone="light">{eyebrow}</Eyebrow>}
      <h1 className="text-[clamp(2.5rem,6.5vw,4rem)] font-medium leading-[1.06] tracking-[-0.03em] text-forest">
        {start}
        {em && (
          <>
            {" "}
            <Em tone="light" mode="load">{em}</Em>
          </>
        )}
        {end ? ` ${end}` : ""}
      </h1>
      {intro && <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted">{intro}</p>}
      {children}
    </header>
  );
}
