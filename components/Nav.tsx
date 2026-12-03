"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { site } from "@/content/config";
import Button from "./Button";
import { useI18n } from "./I18nProvider";
import { CloseIcon, MenuIcon } from "./icons";

export default function Nav() {
  const { lang, t, l } = useI18n();
  // English pages are served from "/" via a rewrite to "/en", and usePathname() can report the
  // internal "/en/..." path, so normalise it back to the public URL.
  const pathname = (usePathname() || "/").replace(/^\/en(?=\/|$)/, "") || "/";
  const isHome = pathname === "/" || pathname === "/hi";
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  const solid = scrolled || !isHome || open;
  // hash links go to the home page of the current language when we are on another page
  const home = (hash: string) => (isHome ? hash : `${l("/")}${hash}`.replace("//", "/"));

  const items = [
    { label: t.nav.about, href: home("#about") },
    { label: t.nav.work, href: home("#work") },
    { label: t.nav.help, href: l("/enquire") },
    { label: t.nav.donate, href: home("#donate") },
    { label: t.nav.volunteer, href: l("/volunteer") },
    { label: t.nav.results, href: l("/survey-results") },
    { label: t.nav.contact, href: home("#contact") },
  ];

  // same page, other language
  const other = lang === "hi" ? "en" : "hi";
  const bare = pathname === "/hi" ? "/" : pathname.replace(/^\/hi(?=\/)/, "");
  const switchHref = other === "hi" ? (bare === "/" ? "/hi" : `/hi${bare}`) : bare;

  const linkCls = `text-[15px] font-semibold transition-opacity hover:opacity-70 ${solid ? "text-ink" : "text-white"}`;

  return (
    <header
      data-site-header
      data-theme={solid ? "light" : "dark"}
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow,backdrop-filter] duration-300 ${
        solid ? "border-b border-line bg-white/85 shadow-sm backdrop-blur-md" : "border-b border-transparent bg-transparent"
      }`}
    >
      <nav
        aria-label={t.ui.mainNav}
        className={`mx-auto flex max-w-6xl items-center justify-between gap-3 px-5 transition-[height] duration-300 sm:px-8 ${
          scrolled ? "h-16" : "h-20"
        }`}
      >
        <Link href={l("/")} aria-label={t.ui.home} className="shrink-0 rounded-2xl bg-white px-3 py-1.5 shadow-sm ring-1 ring-black/5">
          <Image
            src={site.logo.src}
            width={site.logo.width}
            height={site.logo.height}
            alt={site.logo.alt}
            sizes="140px"
            loading="eager"
            priority
            className={`w-auto transition-[height] duration-300 ${scrolled ? "h-8" : "h-9"}`}
          />
        </Link>

        <ul className="hidden items-center gap-6 xl:flex">
          {items.map((n) => (
            <li key={n.href}>
              <a href={n.href} className={linkCls}>
                {n.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2 sm:gap-3">
          <a
            href={switchHref}
            hrefLang={other}
            lang={other === "hi" ? "hi" : "en"}
            aria-label={t.ui.switchTo}
            className={`grid h-11 min-w-11 place-items-center rounded-full border px-3 text-[15px] font-bold ${
              solid ? "border-forest/40 text-forest hover:bg-forest/5" : "border-white/50 text-white hover:bg-white/10"
            }`}
          >
            {t.ui.switchLabel}
          </a>
          <div className="hidden xl:block">
            <Button href={home("#donate")} variant={solid ? "forest" : "outline-dark"} icon={false}>
              {t.ui.donateNow}
            </Button>
          </div>
          <button
            type="button"
            className={`grid h-11 w-11 place-items-center rounded-full border xl:hidden ${
              solid ? "border-forest/30 text-forest" : "border-white/40 text-white"
            }`}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? t.ui.closeMenu : t.ui.menu}
            onClick={() => setOpen((o) => !o)}
          >
            {open ? <CloseIcon /> : <MenuIcon />}
          </button>
        </div>
      </nav>

      {open && (
        <div id="mobile-menu" className="border-t border-line bg-white xl:hidden">
          <ul className="mx-auto flex max-w-6xl flex-col gap-1 px-5 py-4 sm:px-8">
            {items.map((n) => (
              <li key={n.href}>
                <a
                  href={n.href}
                  onClick={() => setOpen(false)}
                  className="block rounded-xl px-3 py-3 text-lg font-semibold text-forest hover:bg-forest/5"
                >
                  {n.label}
                </a>
              </li>
            ))}
            <li className="pt-2">
              <Button href={home("#donate")} variant="forest" onClick={() => setOpen(false)} className="w-full justify-between">
                {t.ui.donateNow}
              </Button>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}
