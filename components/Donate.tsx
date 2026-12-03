"use client";

import { AnimatePresence, MotionConfig, motion } from "framer-motion";
import { useId, useState } from "react";
import { donateConfig, fmt } from "@/content/config";
import type { DonationTierCopy } from "@/content/types";
import { startDonation, type Frequency, type PaymentResult } from "@/lib/payments";
import Button from "./Button";
import CountUp from "./CountUp";
import DonateModal from "./DonateModal";
import { useI18n } from "./I18nProvider";
import { Check, iconMap } from "./icons";
import Reveal from "./Reveal";
import { Eyebrow, H2, Section } from "./Section";

type Selection = number | "custom";

function parseAmount(raw: string): number | null {
  const digits = raw.replace(/\D/g, "").slice(0, 7);
  return digits ? Number(digits) : null;
}

/** Closest tier by distance; ties go to the lower tier. */
function closestTier(tiers: DonationTierCopy[], amount: number): DonationTierCopy {
  let best = tiers[0];
  for (const t of tiers) {
    if (Math.abs(t.amount - amount) < Math.abs(best.amount - amount)) best = t;
  }
  return best;
}

const inr = (n: number) => "₹" + new Intl.NumberFormat("en-IN").format(n);

export default function Donate() {
  const { t } = useI18n();
  const donate = t.donate;
  const uid = useId();
  const [sel, setSel] = useState<Selection>(500);
  const [custom, setCustom] = useState("");
  const [freq, setFreq] = useState<Frequency>("once");
  const [modal, setModal] = useState<{ open: boolean; result: PaymentResult | null }>({ open: false, result: null });
  const [busy, setBusy] = useState(false);

  const customValue = parseAmount(custom);
  const amount = sel === "custom" ? customValue : sel;
  const valid = amount !== null && amount >= donateConfig.customMin && amount <= donateConfig.customMax;
  const isCustom = sel === "custom";

  const tier = valid && amount !== null ? closestTier(donate.tiers, amount) : null;
  const pct = valid && amount !== null ? Math.min(100, Math.round((amount / donateConfig.progressReference) * 100)) : 0;
  const customError =
    isCustom && custom !== "" && !valid
      ? fmt(donate.customError, { min: inr(donateConfig.customMin), max: inr(donateConfig.customMax) })
      : "";

  async function onDonate() {
    if (!valid || amount === null) return;
    setBusy(true);
    const result = await startDonation({ amount, frequency: freq });
    setBusy(false);
    if (result.status === "redirect") {
      window.location.href = result.url;
      return;
    }
    setModal({ open: true, result });
  }

  const Icon = tier ? iconMap[tier.icon] : null;
  const caption =
    !valid || !isCustom ? null : donateConfig.everyRupeeConfirmed ? donate.everyRupeeLine : donate.neutralLine;

  return (
    <MotionConfig reducedMotion="user">
    <Section id="donate" theme="forest" labelledBy="donate-title">
      <Reveal className="max-w-2xl">
        <Eyebrow tone="dark">{donate.eyebrow}</Eyebrow>
        <H2 id="donate-title" tone="dark" start={donate.titleStart} em={donate.titleEm} end={donate.titleEnd} />
        <p className="mt-5 text-lg leading-relaxed text-ondark">{donate.intro}</p>
      </Reveal>

      <div className="mt-12 grid gap-8 lg:grid-cols-2 lg:gap-x-10 lg:gap-y-6">
        {/* ---------- Controls ---------- */}
        <Reveal className="lg:col-start-1 lg:row-start-1">
          <div className="space-y-8">
            <fieldset>
              <legend className="mb-3 text-sm font-bold uppercase tracking-[0.12em] text-lime">
                {donate.frequencyLegend}
              </legend>
              <div className="inline-flex rounded-full border border-white/25 bg-white/[0.06] p-1">
                {(["once", "monthly"] as const).map((f) => {
                  const on = freq === f;
                  return (
                    <div key={f} className="relative">
                      <input
                        type="radio"
                        id={`${uid}-freq-${f}`}
                        name={`${uid}-freq`}
                        value={f}
                        checked={on}
                        onChange={() => setFreq(f)}
                        className="peer sr-only-input"
                      />
                      <label
                        htmlFor={`${uid}-freq-${f}`}
                        className={`flex min-h-11 cursor-pointer items-center gap-2 rounded-full px-5 text-[15px] font-bold transition-colors peer-focus-visible:outline peer-focus-visible:outline-[3px] peer-focus-visible:outline-offset-2 peer-focus-visible:outline-lime ${
                          on ? "bg-lime text-ink" : "text-white hover:bg-white/10"
                        }`}
                      >
                        {on && <Check className="h-4 w-4" />}
                        {donate[f]}
                      </label>
                    </div>
                  );
                })}
              </div>
            </fieldset>

            <fieldset>
              <legend className="mb-3 text-sm font-bold uppercase tracking-[0.12em] text-lime">
                {donate.amountLegend}
              </legend>
              <div className="grid grid-cols-2 gap-3">
                {donate.tiers.map((t) => {
                  const on = sel === t.amount;
                  return (
                    <div key={t.amount} className="relative">
                      <input
                        type="radio"
                        id={`${uid}-amt-${t.amount}`}
                        name={`${uid}-amt`}
                        value={t.amount}
                        checked={on}
                        onChange={() => setSel(t.amount)}
                        className="peer sr-only-input"
                      />
                      <label
                        htmlFor={`${uid}-amt-${t.amount}`}
                        className={`relative flex h-full min-h-28 cursor-pointer flex-col justify-between rounded-3xl border-2 p-5 transition-[transform,background-color,border-color] duration-200 peer-focus-visible:outline peer-focus-visible:outline-[3px] peer-focus-visible:outline-offset-4 peer-focus-visible:outline-lime ${
                          on
                            ? "border-white bg-lime text-ink"
                            : "border-white/25 bg-white/[0.06] text-white hover:bg-white/10"
                        }`}
                      >
                        <span className="text-[1.9rem] font-bold leading-none tracking-tight">{inr(t.amount)}</span>
                        <span className={`mt-3 text-sm font-semibold ${on ? "text-ink" : "text-ondark"}`}>{t.label}</span>
                        {on && (
                          <span className="absolute right-3 top-3 grid h-7 w-7 place-items-center rounded-full bg-forest text-lime">
                            <Check className="h-4 w-4" />
                            <span className="sr-only">{donate.selected}</span>
                          </span>
                        )}
                      </label>
                    </div>
                  );
                })}

                {/* Custom amount */}
                <div className="relative col-span-2">
                  <input
                    type="radio"
                    id={`${uid}-amt-custom`}
                    name={`${uid}-amt`}
                    value="custom"
                    checked={isCustom}
                    onChange={() => setSel("custom")}
                    className="peer sr-only-input"
                  />
                  <label
                    htmlFor={`${uid}-amt-custom`}
                    className={`relative flex cursor-pointer flex-wrap items-center justify-between gap-4 rounded-3xl border-2 p-5 transition-colors peer-focus-visible:outline peer-focus-visible:outline-[3px] peer-focus-visible:outline-offset-4 peer-focus-visible:outline-lime ${
                      isCustom ? "border-white bg-lime text-ink" : "border-white/25 bg-white/[0.06] text-white hover:bg-white/10"
                    }`}
                  >
                    <span className="flex items-center gap-3 text-lg font-bold">
                      {isCustom && (
                        <span className="grid h-7 w-7 place-items-center rounded-full bg-forest text-lime">
                          <Check className="h-4 w-4" />
                          <span className="sr-only">{donate.selected}</span>
                        </span>
                      )}
                      {donate.customLabel}
                    </span>
                    <span className="flex items-center rounded-2xl bg-white px-4 text-ink ring-1 ring-black/10 focus-within:ring-[3px] focus-within:ring-forest">
                      <span aria-hidden="true" className="pr-1 text-lg font-bold">₹</span>
                      <input
                        type="text"
                        inputMode="numeric"
                        autoComplete="off"
                        value={custom}
                        placeholder={donate.customPlaceholder}
                        aria-label={donate.customAria}
                        aria-invalid={customError ? true : undefined}
                        aria-describedby={customError ? `${uid}-custom-err` : undefined}
                        onFocus={() => setSel("custom")}
                        onChange={(e) => {
                          setSel("custom");
                          setCustom(e.target.value.replace(/\D/g, "").slice(0, 7));
                        }}
                        className="h-12 w-36 bg-transparent text-lg font-bold outline-none focus-visible:outline-none placeholder:font-normal placeholder:text-muted"
                      />
                    </span>
                  </label>
                  {customError && (
                    <p id={`${uid}-custom-err`} role="alert" className="mt-2 px-2 text-sm font-semibold text-lime">
                      {customError}
                    </p>
                  )}
                </div>
              </div>
            </fieldset>
          </div>
        </Reveal>

        {/* ---------- Impact panel ---------- */}
        <Reveal delay={0.1} className="lg:col-start-2 lg:row-span-2 lg:row-start-1">
          <div
            aria-live="polite"
            className="relative overflow-hidden rounded-[2rem] bg-white p-7 text-ink shadow-[0_40px_90px_-40px_rgba(0,0,0,0.6)] sm:p-9"
          >
            <div className="flex flex-wrap items-center justify-between gap-3">
              <span className="inline-flex items-center gap-2 rounded-full bg-cream px-4 py-1.5 text-[13px] font-bold uppercase tracking-[0.1em] text-forest">
                {donate.indicativeLabel}
              </span>
              {freq === "monthly" && (
                <span className="rounded-full bg-lime px-4 py-1.5 text-[13px] font-bold text-ink">{donate.everyMonth}</span>
              )}
            </div>

            {/* amount: persistent so the numbers count between values */}
            <p className="mt-6 text-[clamp(2.75rem,6vw,3.75rem)] font-bold leading-none tracking-tight text-forest">
              {valid && amount !== null ? (
                <CountUp value={amount} prefix="₹" />
              ) : (
                <span className="text-muted">₹ —</span>
              )}
              {valid && freq === "monthly" && <span className="ml-2 text-xl font-semibold text-muted">{donate.perMonth}</span>}
            </p>

            <div className="mt-6 min-h-[18.5rem]">
              <AnimatePresence mode="wait" initial={false}>
                {tier && Icon ? (
                  <motion.div
                    key={tier.amount}
                    initial={{ opacity: 0, y: 18 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.35, ease: [0.2, 0.7, 0.2, 1] }}
                  >
                    <div className="flex items-start gap-4">
                      <motion.span
                        initial={{ scale: 0.6, rotate: -12 }}
                        animate={{ scale: 1, rotate: 0 }}
                        transition={{ type: "spring", stiffness: 260, damping: 16 }}
                        className="grid h-16 w-16 shrink-0 place-items-center rounded-2xl bg-lime text-forest"
                      >
                        <span className="float-a block">
                          <Icon className="h-8 w-8" />
                        </span>
                      </motion.span>
                      <div>
                        {isCustom && tier.amount !== amount && (
                          <p className="text-sm font-semibold text-muted">{fmt(donate.closestTier, { amount: inr(tier.amount) })}</p>
                        )}
                        <h3 className="text-2xl font-bold leading-tight text-forest">{tier.headline}</h3>
                      </div>
                    </div>

                    <ul className="mt-5 space-y-3">
                      {tier.bullets.map((b, i) => (
                        <motion.li
                          key={b}
                          initial={{ opacity: 0, x: -10 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: 0.12 + i * 0.08, duration: 0.4 }}
                          className="flex gap-3 text-[17px] leading-snug"
                        >
                          <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-forest text-lime">
                            <Check className="h-3.5 w-3.5" />
                          </span>
                          {b}
                        </motion.li>
                      ))}
                    </ul>
                  </motion.div>
                ) : (
                  <motion.p
                    key="empty"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="text-lg text-muted"
                  >
                    {fmt(donate.emptyPanel, { min: inr(donateConfig.customMin) })}
                  </motion.p>
                )}
              </AnimatePresence>
            </div>

            {/* progress-style visual (persistent so it animates between tiers) */}
            <div className="mt-2">
              <div className="mb-2 flex items-baseline justify-between gap-4 text-sm font-semibold text-muted">
                <span>{donate.progressLabel}</span>
                <span className="text-lg font-bold text-forest">
                  <CountUp value={pct} suffix="%" />
                </span>
              </div>
              <div
                role="progressbar"
                aria-label={donate.progressLabel}
                aria-valuemin={0}
                aria-valuemax={100}
                aria-valuenow={pct}
                className="h-3.5 overflow-hidden rounded-full bg-cream"
              >
                <motion.div
                  className="h-full origin-left rounded-full bg-forest"
                  initial={false}
                  animate={{ width: `${pct}%` }}
                  transition={{ duration: 0.9, ease: [0.2, 0.7, 0.2, 1] }}
                />
              </div>
            </div>

            {freq === "monthly" && valid && <p className="mt-5 text-[15px] text-muted">{donate.monthlyLine}</p>}
            {caption && <p className="mt-3 text-[15px] text-muted">{caption}</p>}
            <p className="mt-5 border-t border-line pt-4 text-sm text-muted">{donate.indicativeNote}</p>
          </div>
        </Reveal>

        {/* ---------- Donate button (after the impact panel on mobile) ---------- */}
        <Reveal className="lg:col-start-1 lg:row-start-2">
          <Button
            variant="primary"
            size="lg"
            disabled={!valid || busy}
            onClick={onDonate}
            aria-haspopup="dialog"
            className="w-full justify-between sm:w-auto"
          >
            {valid && amount !== null
              ? fmt(freq === "monthly" ? donate.donateBtnMonthly : donate.donateBtn, { amount: inr(amount) })
              : donate.donateBtnEmpty}
          </Button>
          <p className="mt-4 text-sm leading-relaxed text-ondark">{donate.taxNote}</p>
        </Reveal>
      </div>

      <DonateModal
        open={modal.open}
        onClose={() => setModal((m) => ({ ...m, open: false }))}
        amount={valid && amount !== null ? amount : null}
        frequency={freq}
        result={modal.result}
      />
    </Section>
    </MotionConfig>
  );
}
