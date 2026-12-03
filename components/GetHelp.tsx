import { contactInfo, getCopy, href, type Lang } from "@/content/site";
import Button from "./Button";
import { Check, PhoneIcon } from "./icons";
import Reveal from "./Reveal";
import { Eyebrow, H2, Section } from "./Section";

/** Home-page outreach block: the fastest route to the enquiry form. */
export default function GetHelp({ lang }: { lang: Lang }) {
  const h = getCopy(lang).help;
  const phone = contactInfo.offices[1].phones[0];
  return (
    <Section id="get-help" theme="forest" labelledBy="help-title">
      <div className="grid items-center gap-10 lg:grid-cols-[1.2fr_0.8fr]">
        <Reveal>
          <Eyebrow tone="dark">{h.eyebrow}</Eyebrow>
          <H2 id="help-title" tone="dark" start={h.titleStart} em={h.titleEm} end={h.titleEnd} />
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-ondark">{h.text}</p>
          <div className="mt-9 flex flex-wrap items-center gap-4">
            <Button href={href(lang, "/enquire")} variant="primary" size="lg">
              {h.cta}
            </Button>
            <a
              href={`tel:${phone.tel}`}
              className="inline-flex min-h-12 items-center gap-2 rounded-full border border-lime/70 px-6 font-semibold text-white hover:bg-white/10"
            >
              <PhoneIcon className="h-5 w-5" />
              {h.call}: {phone.display}
            </a>
          </div>
          <p className="mt-6">
            <a href={href(lang, "/early-signs")} className="font-semibold text-lime underline underline-offset-4">
              {h.early}
            </a>
          </p>
        </Reveal>

        <Reveal delay={0.1}>
          <ul className="space-y-4 rounded-[2rem] bg-white p-7 text-ink sm:p-9">
            {h.points.map((p) => (
              <li key={p} className="flex gap-3 text-[17px] leading-snug">
                <span className="mt-0.5 grid h-7 w-7 shrink-0 place-items-center rounded-full bg-forest text-lime">
                  <Check className="h-4 w-4" />
                </span>
                {p}
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </Section>
  );
}
