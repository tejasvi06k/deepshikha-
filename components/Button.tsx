"use client";

import Link from "next/link";
import type { ReactNode, MouseEventHandler } from "react";
import { ArrowRight } from "./icons";

type Variant = "primary" | "forest" | "outline-dark" | "outline-light" | "text";

interface Props {
  variant?: Variant;
  href?: string;
  onClick?: MouseEventHandler<HTMLElement>;
  children: ReactNode;
  className?: string;
  type?: "button" | "submit";
  disabled?: boolean;
  icon?: boolean;
  size?: "md" | "lg";
  external?: boolean;
  "aria-haspopup"?: "dialog";
}

const base =
  "group relative inline-flex items-center justify-center gap-3 rounded-full font-semibold leading-none whitespace-nowrap select-none transition-[background-color,box-shadow,color] duration-300 disabled:cursor-not-allowed disabled:opacity-50";

const styles: Record<Variant, string> = {
  primary: "bg-lime text-ink hover:shadow-[0_8px_30px_-8px_rgba(200,241,105,0.7)]",
  forest: "bg-forest text-white hover:shadow-[0_8px_26px_-10px_rgba(12,74,59,0.7)]",
  "outline-dark": "border border-lime/70 text-white hover:bg-white/10",
  "outline-light": "border border-forest/60 text-forest hover:bg-forest/5",
  text: "text-muted underline underline-offset-4 decoration-1 hover:text-ink",
};

const circle: Record<Variant, string> = {
  primary: "bg-forest text-lime",
  forest: "bg-lime text-forest",
  "outline-dark": "bg-lime text-forest",
  "outline-light": "bg-forest text-lime",
  text: "",
};

export default function Button({
  variant = "primary",
  href,
  onClick,
  children,
  className = "",
  type = "button",
  disabled,
  icon,
  size = "md",
  external,
  ...rest
}: Props) {
  const showIcon = icon ?? (variant !== "text");
  const hasCircle = showIcon && variant !== "text";

  const pad =
    variant === "text"
      ? "py-2 text-[15px]"
      : hasCircle
        ? size === "lg"
          ? "pl-7 pr-2 py-2 text-base"
          : "pl-6 pr-2 py-2 text-[15px]"
        : "px-6 py-3.5 text-[15px]";

  const cls = `${base} ${styles[variant]} ${pad} ${className}`;

  const inner = (
    <>
      <span>{children}</span>
      {hasCircle && (
        <span
          className={`grid h-9 w-9 shrink-0 place-items-center rounded-full ${circle[variant]} ${size === "lg" ? "h-10 w-10" : ""}`}
        >
          <ArrowRight className="h-[18px] w-[18px]" />
        </span>
      )}
    </>
  );

  // Buttons stay still: no magnetic pull, scaling or sliding. Hover only changes colour/shadow.
  const common = { className: cls };

  if (href) {
    const isInternalPath = href.startsWith("/") && !href.includes("#");
    if (isInternalPath) {
      return (
        <Link
          href={href}
          onClick={onClick}
          {...common}
        >
          {inner}
        </Link>
      );
    }
    return (
      <a
        href={href}
        onClick={onClick}
        {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
        {...common}
      >
        {inner}
      </a>
    );
  }

  return (
    <button
      type={type}
      disabled={disabled}
      onClick={onClick}
      aria-haspopup={rest["aria-haspopup"]}
      {...common}
    >
      {inner}
    </button>
  );
}
