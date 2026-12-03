/**
 * How each headline number is derived from the survey answers. Shared by the integrity
 * check (scripts/check-survey.mjs, run before every build) and content/survey-results.ts,
 * so a headline can never drift from the counts it summarises.
 */
export const HEADLINE_SOURCES = {
  h1: { q: "q6_barriers", labels: ["Not knowing it exists"] },
  h2: { q: "q7_firstContact", labels: ["Visit in person", "Phone call"] },
  h3: { q: "q10_travel", labels: ["Under 5 km", "5 to 15 km"] },
  h4: { q: "q12_stigma", labels: ["Very often", "Sometimes"] },
  h5: { q: "q14_wouldShare", labels: ["Yes"] },
};

/** Returns a list of problems; empty means the data is consistent. */
export function checkSurvey(data) {
  const errors = [];
  const n = data.meta.n;
  const sum = (opts) => opts.reduce((a, o) => a + o.count, 0);
  for (const [k, opts] of Object.entries(data.sample)) {
    if (sum(opts) !== n) errors.push(`sample.${k} sums to ${sum(opts)}, expected ${n}`);
  }
  for (const [k, q] of Object.entries(data.questions)) {
    if (q.themes) {
      if (sum(q.themes) !== q.responses) errors.push(`${k} themes sum to ${sum(q.themes)}, expected ${q.responses}`);
      continue;
    }
    if (!q.multi && sum(q.options) !== n) errors.push(`${k} (single choice) sums to ${sum(q.options)}, expected ${n}`);
    if (q.multi && q.options.some((o) => o.count > n)) errors.push(`${k} has an option above ${n}`);
  }
  const q8 = data.questions.q8_earlySignsKnowledge;
  const mean = q8.options.reduce((a, o) => a + Number(o.label) * o.count, 0) / sum(q8.options);
  if (Math.round(mean * 100) / 100 !== q8.mean) errors.push(`q8 mean is ${mean.toFixed(4)}, JSON says ${q8.mean}`);
  if (q8.mean !== 3.38) errors.push(`q8 mean expected 3.38, JSON says ${q8.mean}`);
  const values = q8.options.flatMap((o) => Array(o.count).fill(Number(o.label))).sort((a, b) => a - b);
  if (values[Math.floor(values.length / 2)] !== q8.median) errors.push(`q8 median mismatch`);
  for (const h of data.headlines) {
    const src = HEADLINE_SOURCES[h.id];
    if (!src) { errors.push(`headline ${h.id} has no source`); continue; }
    const q = data.questions[src.q];
    const got = src.labels.reduce((a, l) => {
      const o = q.options.find((x) => x.label === l);
      if (!o) errors.push(`headline ${h.id}: option "${l}" not found in ${src.q}`);
      return a + (o ? o.count : 0);
    }, 0);
    if (got !== h.value) errors.push(`headline ${h.id} says ${h.value}, options sum to ${got}`);
    if (h.of !== n) errors.push(`headline ${h.id} "of" is ${h.of}, expected ${n}`);
  }
  // h1 claims "the most common barrier": it must be the (joint) top option of q6
  const top = Math.max(...data.questions.q6_barriers.options.map((o) => o.count));
  const h1 = data.headlines.find((h) => h.id === "h1");
  if (h1 && h1.value !== top) errors.push(`h1 is not the most common barrier (${h1.value} vs ${top})`);
  return errors;
}
