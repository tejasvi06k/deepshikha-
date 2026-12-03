"use client";

import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { SHOW_INTERNSHIP_SPOTLIGHT, contactInfo, whatsappUrl } from "@/content/config";
import { useI18n } from "./I18nProvider";
import { PhoneIcon, WhatsAppIcon } from "./icons";

/** Call and WhatsApp chips, mobile only (most families use phones). */
export default function FloatingContact() {
  const { t } = useI18n();
  const pathname = usePathname() || "/";
  const phone = contactInfo.offices[1].phones[0];
  // hide while the Internship Spotlight is on screen, so the chips never cover its buttons
  const isHome = /^\/(en|hi)?$/.test(pathname);
  const [overSpotlight, setOverSpotlight] = useState(isHome && SHOW_INTERNSHIP_SPOTLIGHT);
  useEffect(() => {
    const el = document.getElementById("internship-spotlight");
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setOverSpotlight(e.isIntersecting));
    io.observe(el);
    return () => io.disconnect();
  }, [pathname]);
  // keep the chips off pages where they would cover form fields or printable pages
  if (overSpotlight || /\/(enquire|volunteer|feedback|poster|survey|learn\/[^/]+)$/.test(pathname)) return null;
  const chip =
    "inline-flex min-h-12 items-center gap-2 rounded-full px-4 text-[15px] font-bold shadow-lg ring-1 ring-black/10";
  return (
    <div className="no-print fixed bottom-4 right-4 z-40 flex flex-col items-end gap-2 lg:hidden">
      <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer" className={`${chip} bg-white text-forest`}>
        <WhatsAppIcon className="h-5 w-5" />
        {t.ui.whatsapp}
        <span className="sr-only"> ({t.ui.newTab})</span>
      </a>
      <a href={`tel:${phone.tel}`} className={`${chip} bg-lime text-ink`}>
        <PhoneIcon className="h-5 w-5" />
        {t.ui.callUs}
        <span className="sr-only">: {phone.display}</span>
      </a>
    </div>
  );
}
