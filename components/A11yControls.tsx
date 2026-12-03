"use client";

import { useEffect, useRef, useState } from "react";
import { useI18n } from "./I18nProvider";
import { AccessIcon, CloseIcon } from "./icons";

const SIZES = ["100%", "112.5%", "125%"] as const;
const KEY = "ds-a11y";

interface State {
  size: 0 | 1 | 2;
  contrast: boolean;
}

/** Only touches the DOM when something actually changes (avoids a needless full-page relayout on load). */
function apply(s: State) {
  const root = document.documentElement;
  const size = s.size === 0 ? "" : SIZES[s.size];
  if (root.style.fontSize !== size) root.style.fontSize = size;
  const hasContrast = root.getAttribute("data-contrast") === "high";
  if (s.contrast && !hasContrast) root.setAttribute("data-contrast", "high");
  else if (!s.contrast && hasContrast) root.removeAttribute("data-contrast");
}

/** Small text-size and high-contrast toggle. Remembers the choice. */
export default function A11yControls() {
  const { t } = useI18n();
  const a = t.a11y;
  const [open, setOpen] = useState(false);
  const [state, setState] = useState<State>({ size: 0, contrast: false });
  const panelRef = useRef<HTMLDivElement>(null);
  const btnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    // Restore the saved choice after hydration (reading localStorage during render would mismatch the server HTML).
    try {
      const saved = JSON.parse(localStorage.getItem(KEY) ?? "null") as State | null;
      // eslint-disable-next-line react-hooks/set-state-in-effect
      if (saved && [0, 1, 2].includes(saved.size)) setState({ size: saved.size, contrast: !!saved.contrast });
    } catch {
      /* ignore */
    }
  }, []);

  useEffect(() => {
    apply(state);
    try {
      localStorage.setItem(KEY, JSON.stringify(state));
    } catch {
      /* ignore */
    }
  }, [state]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        btnRef.current?.focus();
      }
    };
    const onDown = (e: MouseEvent) => {
      if (!panelRef.current?.contains(e.target as Node) && !btnRef.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onDown);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onDown);
    };
  }, [open]);

  const sizeBtn = (i: 0 | 1 | 2, label: string, aria: string) => (
    <button
      type="button"
      aria-pressed={state.size === i}
      aria-label={aria}
      onClick={() => setState((s) => ({ ...s, size: i }))}
      className={`h-11 min-w-11 rounded-xl border px-3 font-bold transition-colors ${
        state.size === i ? "border-forest bg-forest text-white" : "border-forest/40 bg-white text-forest hover:bg-forest/5"
      }`}
      style={{ fontSize: `${0.9 + i * 0.2}rem` }}
    >
      {label}
    </button>
  );

  return (
    <div className="no-print fixed bottom-4 left-4 z-40 text-ink">
      {open && (
        <div
          ref={panelRef}
          role="dialog"
          aria-label={a.title}
          className="mb-3 w-[17.5rem] rounded-3xl border border-line bg-white p-5 shadow-[0_20px_60px_-20px_rgba(12,74,59,0.45)]"
        >
          <div className="mb-3 flex items-center justify-between">
            <p className="font-bold text-forest">{a.title}</p>
            <button
              type="button"
              onClick={() => {
                setOpen(false);
                btnRef.current?.focus();
              }}
              aria-label={a.close}
              className="grid h-9 w-9 place-items-center rounded-full text-forest hover:bg-forest/5"
            >
              <CloseIcon className="h-5 w-5" />
            </button>
          </div>
          <p className="mb-2 text-sm font-semibold text-muted">{a.textSize}</p>
          <div className="mb-4 flex gap-2">
            {sizeBtn(0, "A", a.normal)}
            {sizeBtn(1, "A+", a.larger)}
            {sizeBtn(2, "A++", a.largest)}
          </div>
          <button
            type="button"
            role="switch"
            aria-checked={state.contrast}
            onClick={() => setState((s) => ({ ...s, contrast: !s.contrast }))}
            className="flex w-full items-center justify-between gap-3 rounded-xl border border-forest/40 px-4 py-3 text-left font-semibold text-forest hover:bg-forest/5"
          >
            {a.contrast}
            <span
              aria-hidden="true"
              className={`relative h-6 w-11 rounded-full transition-colors ${state.contrast ? "bg-forest" : "bg-forest/25"}`}
            >
              <span
                className={`absolute top-0.5 h-5 w-5 rounded-full bg-white transition-transform ${state.contrast ? "translate-x-[1.375rem]" : "translate-x-0.5"}`}
              />
            </span>
            <span className="sr-only">{state.contrast ? a.on : a.off}</span>
          </button>
          <button
            type="button"
            onClick={() => setState({ size: 0, contrast: false })}
            className="mt-3 text-sm font-semibold text-muted underline underline-offset-4 hover:text-ink"
          >
            {a.reset}
          </button>
        </div>
      )}
      <button
        ref={btnRef}
        type="button"
        aria-expanded={open}
        aria-label={a.button}
        onClick={() => setOpen((o) => !o)}
        className="grid h-12 w-12 place-items-center rounded-full border border-forest/20 bg-white text-forest shadow-lg hover:bg-cream"
      >
        <AccessIcon className="h-6 w-6" />
      </button>
    </div>
  );
}
