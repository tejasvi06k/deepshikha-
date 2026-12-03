import Image from "next/image";
import Link from "next/link";
import { contactInfo, getCopy, href, site, type Lang } from "@/content/site";
import Button from "./Button";
import { Em } from "./Section";
import FeedbackWidget from "./forms/FeedbackWidget";
import { FacebookIcon, InstagramIcon } from "./icons";

export default function Footer({ lang }: { lang: Lang }) {
  const t = getCopy(lang);
  const f = t.footer;
  const link = "text-ondark hover:text-white hover:underline underline-offset-4";
  const home = (h: string) => `${href(lang, "/")}${h}`;
  return (
    <footer data-site-footer data-theme="dark" className="bg-forest text-white">
      <div className="mx-auto max-w-6xl px-5 pt-20 sm:px-8">
        <div className="flex flex-col items-start justify-between gap-8 border-b border-white/15 pb-14 md:flex-row md:items-end">
          <h2 className="max-w-xl text-[clamp(2.25rem,5.2vw,3.5rem)] font-medium leading-[1.08] tracking-[-0.025em]">
            {f.ctaStart} <Em tone="dark">{f.ctaEm}</Em>
          </h2>
          <Button href={home("#donate")} variant="primary" size="lg">
            {t.ui.donateNow}
          </Button>
        </div>

        <div className="grid gap-10 py-14 md:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1fr_1.2fr]">
          <div>
            <Link href={href(lang, "/")} aria-label={t.ui.home} className="inline-block rounded-2xl bg-white px-3 py-2">
              <Image src={site.logo.src} width={site.logo.width} height={site.logo.height} alt={site.logo.alt} className="h-10 w-auto" />
            </Link>
            <p className="mt-5 max-w-sm leading-relaxed text-ondark">{f.blurb}</p>
            <p className="mt-4 text-[15px] text-ondark">
              {t.ui.chiefPatron}: <span className="font-semibold text-white">{t.about.facts[0].value}</span>
            </p>
            <p className="mt-2 inline-block rounded-full bg-lime px-4 py-1 text-sm font-bold text-ink">{t.hero.award}</p>
          </div>

          <nav aria-label={t.ui.footerNav}>
            <h3 className="mb-4 text-sm font-bold uppercase tracking-[0.14em] text-lime">{f.explore}</h3>
            <ul className="space-y-2">
              <li><a href={home("#about")} className={link}>{t.nav.about}</a></li>
              <li><a href={home("#work")} className={link}>{t.nav.work}</a></li>
              <li><Link href={href(lang, "/enquire")} className={link}>{t.nav.help}</Link></li>
              <li><Link href={href(lang, "/early-signs")} className={link}>{f.earlySigns}</Link></li>
              <li><Link href={href(lang, "/learn")} className={link}>{f.learn}</Link></li>
              <li><a href={home("#donate")} className={link}>{t.nav.donate}</a></li>
              <li><Link href={href(lang, "/volunteer")} className={link}>{t.nav.volunteer}</Link></li>
              <li><a href={home("#contact")} className={link}>{t.nav.contact}</a></li>
              <li><Link href={href(lang, "/poster")} className={link}>{f.poster}</Link></li>
              <li><Link href={href(lang, "/our-journey")} className={link}>{f.journey}</Link></li>
              <li><Link href={href(lang, "/survey")} className={link}>{f.survey}</Link></li>
              <li><Link href={href(lang, "/survey-results")} className={link}>{f.results}</Link></li>
              <li><Link href={href(lang, "/feedback")} className={link}>{f.feedback}</Link></li>
              <li><Link href={href(lang, "/privacy")} className={link}>{f.privacy}</Link></li>
            </ul>
          </nav>

          <div>
            <h3 className="mb-4 text-sm font-bold uppercase tracking-[0.14em] text-lime">{f.reach}</h3>
            <ul className="space-y-2 text-ondark">
              <li>
                <a href={`mailto:${contactInfo.email}`} className={link}>{contactInfo.email}</a>
              </li>
              <li>
                {t.contact.headOffice}:{" "}
                <a href={`tel:${contactInfo.offices[0].phones[0].tel}`} className={link}>{contactInfo.offices[0].phones[0].display}</a>
              </li>
              <li>
                {t.contact.school}:{" "}
                {contactInfo.offices[1].phones.map((p, i) => (
                  <span key={p.tel}>
                    {i > 0 && " / "}
                    <a href={`tel:${p.tel}`} className={link}>{p.display}</a>
                  </span>
                ))}
              </li>
            </ul>
            <h3 className="mb-3 mt-7 text-sm font-bold uppercase tracking-[0.14em] text-lime">{f.follow}</h3>
            <ul className="flex gap-3">
              <li>
                <a
                  href={site.social.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${f.facebook} (${t.ui.newTab})`}
                  className="grid h-11 w-11 place-items-center rounded-full border border-white/40 hover:bg-white/10"
                >
                  <FacebookIcon className="h-5 w-5" />
                </a>
              </li>
              <li>
                <a
                  href={site.social.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${f.instagram} (${t.ui.newTab})`}
                  className="grid h-11 w-11 place-items-center rounded-full border border-white/40 hover:bg-white/10"
                >
                  <InstagramIcon className="h-5 w-5" />
                </a>
              </li>
            </ul>
          </div>

          <div className="rounded-3xl border border-white/15 p-5">
            <FeedbackWidget tone="dark" />
          </div>
        </div>

        <div className="border-t border-white/15 py-6 text-sm text-ondark">
          © {new Date().getFullYear()} {site.fullName}, {f.rights}
        </div>
      </div>
    </footer>
  );
}
