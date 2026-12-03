# Deepshikha website

A bilingual (English / हिंदी) website for **Deepshikha – Institute for Child Development and Mental Health** (a unit of Purshree),
Ranchi, Jharkhand. Built so that **a parent can take a first step in under a minute, on a phone**.

**Stack:** Next.js (App Router) · TypeScript · Tailwind CSS v4 · Framer Motion (donation panel only) · Lenis smooth scroll ·
zod · `next/font` (Nunito Sans, Fraunces, Noto Sans Devanagari).

## Run it

```bash
npm install
cp .env.example .env.local     # then set ADMIN_PASSWORD (see below)
npm run dev                    # http://localhost:3000
npm run build && npm run start # production build
npm run lint
```

Requires Node 20+. The `/admin` page is switched off until `ADMIN_PASSWORD` is set in `.env.local`.

## Pages

| URL (English) | Hindi | What it is |
|---------------|-------|------------|
| `/` | `/hi` | One long home page: hero, About + "How we help" steps, Our Work (11 programmes), Who we support, Get help, Spread the word, Donate, Volunteer, Contact |
| `/enquire` | `/hi/enquire` | **Two-minute enquiry form** for parents/guardians, with a warm confirmation and share button |
| `/early-signs` | `/hi/early-signs` | Gentle, general, **non-diagnostic** "when to seek support" guide |
| `/volunteer` | `/hi/volunteer` | Volunteer and intern signup |
| `/feedback` | `/hi/feedback` | Structured feedback form (also a 1 to 5 widget in the footer) |
| `/poster` | `/hi/poster` | Printable A4 poster with QR codes (site and call) |
| `/learn`, `/learn/[sheet]` | `/hi/learn…` | **Home Learning Corner**: printable A4 sheets (numbers, colours, shapes, pre-writing tracing) |
| `/privacy` | `/hi/privacy` | Privacy and child-safeguarding note |
| `/donate/thank-you` | `/hi/donate/thank-you` | Thank-you page |
| `/our-journey` | `/hi/our-journey` | "Internship at Deepshikha: what was done": six contribution areas with photos, timeline, aggregate outcomes |
| `/survey` | `/hi/survey` | Community survey (Google Form embed from `NEXT_PUBLIC_SURVEY_EMBED_URL`; "Survey opening soon" until set) |
| `/survey-results` | `/hi/survey-results` | "What the community told us": pilot survey results (n = 13) with accessible CSS bar charts, "You said, we built" and an open "About this data" panel |
| `/admin` | (English only) | Password-protected list of submissions, **Export CSV** |

English is served from clean URLs (`/enquire`) and Hindi from `/hi/…`. Under the hood every page lives in `app/[lang]/`, and
`next.config.ts` rewrites English paths to `/en/…` (and redirects `/en/…` back, so there are no duplicates). Each page has
canonical and `hreflang` (en, hi, x-default) alternates, and the sitemap lists both languages.

## Internship Spotlight (top of the home page)

A full-screen, auto-playing showcase of the 2026 rural internship sits above the NGO's own hero: intern card,
count-up stats, an auto-advancing photo stack (pause/play, arrows, swipe; no autoplay under reduced motion),
a six-area ticker, a Problem → Solution → Evidence strip and credits. A slim "Internship Journey" pill appears
after scrolling past it. The full case study is at `/our-journey`.

- **Hide it** (e.g. after the evaluation): set `SHOW_INTERNSHIP_SPOTLIGHT = false` in `content/config.ts`.
  Nothing else needs to change; the NGO hero becomes the page's `h1` again.
- **Facts and results** live in `internship` in `content/config.ts`. Results (`surveyResponses`, `feedbackResponses`,
  `enquiries`, `evidenceLine`) stay `null` until real data exists; they then appear automatically with their source.
- Words are in `spotlight.*` and `journey.*` in the copy files.

## Where things are

| You want to change… | Edit |
|---------------------|------|
| **Facts**: addresses, phones, email, social links, donation limits, photos, internship facts and flags | `content/config.ts` (re-exported by `content/site.ts`; client components import `config` so no copy is shipped to the browser) |
| **English words** | `content/copy.en.ts` |
| **Hindi words** (`[Needs native-speaker review]`) | `content/copy.hi.ts` (must keep the same shape as the English file; TypeScript checks this) |
| Colours and type | `app/globals.css` (`--forest`, `--lime`, `--ink`, `--muted`, `--cream`) |
| Sections | `components/` (`Hero`, `About`, `HowWeHelp`, `Work`, `Support`, `GetHelp`, `Spread`, `Donate`, `VolunteerSection`, `Contact`, `Footer`) |
| Forms | `components/forms/` (`EnquiryForm`, `VolunteerForm`, `FeedbackForm`, `SubscribeForm`, `FeedbackWidget`, shared `FormKit`) |
| Validation rules (client **and** server) | `lib/schemas.ts` |
| Activity sheets | `components/sheets/SheetArt.tsx` |
| Payments (stub) | `lib/payments.ts`, `app/api/create-order/route.ts` |

Anything shown as `[Add …]` on the site is a placeholder. The full list is in **[PLACEHOLDERS.md](PLACEHOLDERS.md)**.

## Forms, data and the admin page

Four route handlers (`/api/enquiry`, `/api/volunteer`, `/api/feedback`, `/api/subscribe`) all go through `lib/formApi.ts`:

1. size limit, **rate limit** (6 tries per 10 minutes per visitor), **honeypot** field for bots;
2. **zod validation** (the same schema runs in the browser, so errors appear in the visitor's language);
3. a **consent tick-box is required** on every form that collects personal data, with a plain-language privacy note;
4. data is **minimised**: no child's name, no diagnosis (the forms ask parents not to write them);
5. saved to `./data/*.jsonl` (gitignored). **No seed or fake data exists.** A missing file simply means no entries.

**/admin** is protected by one password, `ADMIN_PASSWORD` (set it in `.env.local`, never commit it). The cookie holds an HMAC, not the password. The
page lists each kind of submission and offers **Export CSV** (cells that start with `= + - @` are neutralised so spreadsheets never run them as formulas).

> **Important for Vercel:** Vercel functions have a read-only/ephemeral filesystem, so saving to `./data` will **not** work there
> (the forms will show a friendly "please call us" message instead of failing silently). Before deploying to Vercel, replace `append()` and
> `readAll()` in `lib/store.ts` with **Supabase** (Postgres) or **Google Sheets**. Nothing else needs to change.
> Alternatively run the site on a small server with a disk and set `DATA_DIR`.

## The donation feature

Selectable ₹250 / ₹500 / ₹1,500 / ₹2,500 or a custom amount, plus One-time / Monthly. The impact panel animates between tiers with count-up numbers and a
progress bar. Custom amounts show the **closest tier** with neutral wording. All impact text is **illustrative** and labelled "Indicative impact"
(`TODO(impact-copy)`). **No payment gateway is live.** "Donate" opens a "Payment coming soon" modal with placeholder UPI/bank fields.

### Plugging in Razorpay later
1. Add `RAZORPAY_KEY_ID`, `RAZORPAY_KEY_SECRET`, `NEXT_PUBLIC_RAZORPAY_KEY_ID` as environment variables (never commit them).
2. In `app/api/create-order/route.ts` create an order (or a subscription for monthly gifts) and return `{ orderId, amount, currency, keyId }`.
3. In `lib/payments.ts` set `PAYMENTS_ENABLED = true` and fill in the `TODO(razorpay)` block, then redirect to `/donate/thank-you`.
4. Verify the payment signature server-side before confirming any gift.

## Design, motion and accessibility

Forest `#0C4A3B` and lime `#C8F169` on cream and white (the logo's red-orange appears only inside the logo, on a white badge). Pill buttons, large rounded cards,
Nunito Sans with one Fraunces *italic* highlight word per headline (Hindi uses Noto Sans Devanagari, bold instead of italic).
Smooth scroll, staggered reveals, count-up, nav morph on scroll. **All motion is disabled under `prefers-reduced-motion`.**
Skip link, focus rings, semantic landmarks, native radios/checkboxes/dialog, 16px+ text, a text-size and high-contrast toggle, real alt text on images,
and floating **Call / WhatsApp** chips on mobile (hidden on form and printable pages).

## Survey results data

`content/survey-results.json` is the only source of survey numbers (typed in `content/survey-results.ts`). The headline
derivations live in `content/survey-derivations.mjs`. `npm run test:survey` (also run automatically before every build)
fails the build if single-choice answers do not add up to 13, a headline does not match its options, the q8 mean is not
3.38, or "not knowing it exists" is not the top barrier. The page shows counts first ("7 of 13"), percentages in small
type, a sample note beside the charts, and never quotes free-text answers.

## Photos

Only the 8 web-safe photos in `public/photos/` are used (children's faces blurred, GPS stamps cropped). `npm run build` first runs
`scripts/strip-photo-metadata.mjs` (`prebuild`), which strips any EXIF / XMP / IPTC data (including GPS location) from files in that folder.
Captions and alt text live in the copy files (`photos.*`). Alt text describes the activity; children are never named or described.
**Never** add files from `photos-originals-PRIVATE/` (gitignored, as are `*.zip` archives).

## Print

The poster and the activity sheets are A4 with print CSS (`@media print` in `globals.css`). Each prints as exactly one page. Print from the browser
("Print the poster" / "Print this sheet"). The QR code uses `NEXT_PUBLIC_SITE_URL`, so **set it before printing posters**.

## Deploy

Push to a Git repository and import it in Vercel, or run `npx vercel`. Set `NEXT_PUBLIC_SITE_URL` (and read the storage note above first). Static pages are pre-rendered
for both languages; the API routes and `/admin` run as functions.

## Documents for the university submission (`/docs`)

`OUTCOME_REPORT.md` · `SURVEY_QUESTIONNAIRE.md` · `DEMO_AND_FEEDBACK_PLAN.md` · `PLACEHOLDERS.md` (pointer) · `screenshots/` (generated during testing).

## Tested

`npm run build` and `npm run lint` pass. Tested in a browser at 375px and desktop widths: language toggle, enquiry (validation, Hindi errors, success, rate limit),
volunteer, feedback, newsletter, share links, floating chips, donation tiers / custom / monthly / modal, poster and sheet print-to-PDF (one A4 page each), and
admin login, empty state and CSV export.

**Lighthouse** (local production build, headless Chrome, 2 Dec 2026). Accessibility, Best Practices and SEO were **100 on every page and device tested**.
Performance varies between runs on this machine:

| Page | Desktop | Mobile (throttled) |
|------|---------|--------------------|
| `/` | 88 to 99 | 61 to 73 |
| `/hi` | 95 | 53 |
| `/enquire` | 100 | 62 |
| `/early-signs` | 97 | 64 |

After the Internship Spotlight was added (3 Dec 2026): home 83 to 84 desktop and 52 to 70 mobile; `/our-journey` 80 to 95 desktop and 51 to 74
mobile. Accessibility, Best Practices and SEO are 100 on both. LCP ranged from 0.7 to 4.6 s between runs on this machine.

`/survey-results` and `/enquire` (3 Dec 2026): Accessibility, Best Practices and SEO 100; performance 75 to 77 desktop and
59 to 71 mobile in this lab setup.

Mobile performance is **below the 90 target** in this lab setup (a slow machine under 4× CPU throttling; the main costs are style/layout work and React hydration).
Please re-test the deployed site with PageSpeed Insights. Likely further gains: replace Framer Motion in the donation panel, and reduce the number of Tailwind `@property` registrations.
