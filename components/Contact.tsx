import { contactInfo, getCopy, href, mapsUrl, type Lang } from "@/content/site";
import Button from "./Button";
import { MailIcon, PhoneIcon, PinIcon } from "./icons";
import Reveal from "./Reveal";
import { Eyebrow, H2, Section } from "./Section";

export default function Contact({ lang }: { lang: Lang }) {
  const t = getCopy(lang);
  const c = t.contact;
  return (
    <Section id="contact" theme="white" labelledBy="contact-title">
      <div className="grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-14">
        <Reveal>
          <Eyebrow tone="light">{c.eyebrow}</Eyebrow>
          <H2 id="contact-title" tone="light" start={c.titleStart} em={c.titleEm} end={c.titleEnd} />
          <p className="mt-5 text-lg leading-relaxed text-muted">{c.intro}</p>

          <div className="mt-10 grid gap-5 sm:grid-cols-2">
            {contactInfo.offices.map((o) => {
              const label = o.id === "head" ? c.headOffice : c.school;
              return (
                <address key={o.id} className="rounded-3xl border border-line bg-cream p-6 not-italic">
                  <h3 className="text-lg font-bold text-forest">{label}</h3>
                  <p className="mt-2 flex gap-3 leading-relaxed text-ink/85">
                    <PinIcon className="mt-1 h-5 w-5 shrink-0 text-forest" />
                    <span>
                      {o.lines.map((l) => (
                        <span key={l} className="block">
                          {l}
                        </span>
                      ))}
                    </span>
                  </p>
                  <p className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1">
                    <PhoneIcon className="h-5 w-5 shrink-0 text-forest" />
                    {o.phones.map((p) => (
                      <a key={p.tel} href={`tel:${p.tel}`} className="font-semibold text-forest underline underline-offset-4">
                        {p.display}
                      </a>
                    ))}
                  </p>
                  <a
                    href={mapsUrl(o.mapQuery)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 inline-block text-[15px] font-bold text-forest underline underline-offset-4"
                  >
                    {t.ui.openInMaps}
                    <span className="sr-only">
                      {" "}
                      ({label}, {t.ui.newTab})
                    </span>{" "}
                    ↗
                  </a>
                </address>
              );
            })}
          </div>

          <p className="mt-6 flex items-center gap-3 px-1">
            <MailIcon className="h-5 w-5 shrink-0 text-forest" />
            <a href={`mailto:${contactInfo.email}`} className="font-semibold text-forest underline underline-offset-4">
              {contactInfo.email}
            </a>
          </p>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="rounded-[2rem] bg-forest p-8 text-white sm:p-10" data-theme="dark">
            <h3 className="text-2xl font-semibold">{c.writeTitle}</h3>
            <p className="mt-2 text-ondark">{c.writeText}</p>
            <div className="mt-6">
              <Button href={href(lang, "/enquire")} variant="primary">
                {c.writeCta}
              </Button>
            </div>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
