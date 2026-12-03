import { contactInfo, getCopy, mapsUrl, whatsappUrl, type Lang } from "@/content/site";
import { PhoneIcon, PinIcon, WhatsAppIcon } from "./icons";

/**
 * Survey-driven: 11 of 13 respondents preferred a phone call or a visit for first contact,
 * so calling, WhatsApp and visiting come before the (secondary) call-back form.
 */
export default function ContactTiles({ lang }: { lang: Lang }) {
  const t = getCopy(lang);
  const c = t.contactTiles;
  const school = contactInfo.offices[1];
  const tile = "flex h-full flex-col gap-3 rounded-[28px] border border-line bg-white p-6";
  const icon = "grid h-12 w-12 place-items-center rounded-2xl bg-lime text-forest";

  return (
    <section aria-labelledby="talk-title" className="mb-10">
      <h2 id="talk-title" className="mb-4 text-2xl font-bold text-forest">{c.title}</h2>
      <ul className="grid gap-4 sm:grid-cols-3">
        <li className={tile}>
          <span className={icon}>
            <PhoneIcon className="h-6 w-6" />
          </span>
          <p className="text-lg font-bold text-forest">{c.call}</p>
          <div className="flex flex-col gap-2">
            {school.phones.map((p) => (
              <a key={p.tel} href={`tel:${p.tel}`} className="inline-flex min-h-11 items-center justify-center rounded-full bg-forest px-4 font-semibold text-white">
                {p.display}
              </a>
            ))}
          </div>
        </li>
        <li className={tile}>
          <span className={icon}>
            <WhatsAppIcon className="h-6 w-6" />
          </span>
          <p className="text-lg font-bold text-forest">{c.whatsapp}</p>
          <a
            href={whatsappUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-auto inline-flex min-h-11 items-center justify-center rounded-full bg-forest px-4 font-semibold text-white"
          >
            {school.phones[0].display}
            <span className="sr-only"> ({t.ui.newTab})</span>
          </a>
        </li>
        <li className={tile}>
          <span className={icon}>
            <PinIcon className="h-6 w-6" />
          </span>
          <p className="text-lg font-bold text-forest">
            {c.visit}: <span className="font-semibold">{t.contact.school}</span>
          </p>
          <p className="text-[15px] leading-snug text-ink/85">{school.lines.join(", ")}</p>
          <a
            href={mapsUrl(school.mapQuery)}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-auto inline-flex min-h-11 items-center justify-center rounded-full border border-forest/50 px-4 font-semibold text-forest"
          >
            {c.directions} ↗<span className="sr-only"> ({t.ui.newTab})</span>
          </a>
        </li>
      </ul>
    </section>
  );
}
