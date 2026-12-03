# PLACEHOLDERS: everything Deepshikha (or you) still need to supply or confirm

Nothing below has been invented. Each item is a visible `[Add …]` placeholder, an illustrative draft that is clearly
labelled on the page, or content that needs a human to review it. Copy lives in **`content/`**
(`site.ts` for facts, `copy.en.ts` and `copy.hi.ts` for words).

## 1. Must be supplied before launch

| # | What | Where | Notes |
|---|------|-------|-------|
| 1 | **Donation details**: UPI ID, account name, account number, IFSC | `donate.modal.fields` in both `copy.en.ts` and `copy.hi.ts` | Shown as `[Add UPI ID]` etc. Never commit unverified bank details. |
| 2 | **Confirmed impact costs** for ₹250 / ₹500 / ₹1,500 / ₹2,500 | `donate.tiers` in both copy files; `TODO(impact-copy)` | **Illustrative.** The page says "Indicative impact" and "Actual costs may vary". Replace with real costs. |
| 3 | **"Every rupee goes toward…" claim** | `donateConfig.everyRupeeConfirmed` in `content/site.ts` (now `false`) | Flip only if confirmed. |
| 4 | **80G receipt information** | `donate.taxNote` (`80G receipt: [Add if applicable]`) | Nothing asserted. |
| 5 | **Payment gateway** (Razorpay) | `lib/payments.ts`, `app/api/create-order/route.ts` | Stub only. See README. |
| 6 | **Where form submissions are stored in production** | `lib/store.ts` (`TODO(storage)`) | Works locally and on a server with a disk. **Vercel's filesystem is read-only/ephemeral**, so before deploying there switch to Supabase or Google Sheets. Until then the forms show a "call us" message instead of failing silently. |
| 7 | **Admin password** | `ADMIN_PASSWORD` in `.env.local` / Vercel settings | A random local test password was generated in `.env.local`. **Replace it.** Never commit `.env.local`. |
| 8 | **Final website address** | `NEXT_PUBLIC_SITE_URL` | Used by canonical links, sitemap, Open Graph, JSON-LD and the **QR codes on the poster**. Set it before printing posters. |
| 9 | **Who responds to enquiries, and how fast** | `help.text` and `enquire.successText` | The site says "We will use your phone number to get back to you." Confirm that this is true, and add a time frame only if Deepshikha agrees. |
| 10 | **WhatsApp number** | `contactInfo.whatsappNumber` in `content/site.ts` | The "WhatsApp us" button uses the Special School mobile number (6203837172). Confirm WhatsApp is active on that number (or give another). |
| 11 | **Data retention period** | `privacy.sections` ("[Deepshikha to confirm how long]") in both copy files | |

## 2. Needs review by Deepshikha

| What | Where | Notes |
|------|-------|-------|
| **[Deepshikha to review this content]: early-signs guide** | `early.*` in both copy files, `app/[lang]/early-signs/page.tsx` | Deliberately general and non-diagnostic, no statistics or sources. Please check every line. |
| **[Deepshikha to review these sheets]: Home Learning Corner** | `learn.*` in both copy files, `components/sheets/SheetArt.tsx` | Numbers, colour matching, shape matching, pre-writing tracing. Labelled "General activity ideas, not therapy or diagnosis." |
| **Programme descriptions** (11 cards) | `work.programmes` in both copy files | Short, general descriptions based on the programme names and the existing site. Please correct or extend. |
| **Privacy and child-safeguarding text** | `privacy.*` in both copy files | Plain-language draft in the spirit of India's DPDP Act, 2023. Has the statement that submissions are "seen only by authorised staff": make sure that is true in practice. Have it checked locally before launch. |
| **How-we-help steps** | `how.steps` | Wording for the five steps was written from your list. Confirm they match real practice. |

## 3. Hindi: [Needs native-speaker review]

**All Hindi text** (`content/copy.hi.ts`) was written carefully but must be reviewed by a native Hindi speaker, ideally someone at
Deepshikha who knows the families. In particular please check: the hero line, programme names and descriptions,
the early-signs sentences, the consent sentences on every form, the privacy page, the donation "Indicative impact" text and the
activity-sheet instructions. Names such as "सेंसरी इंटीग्रेशन यूनिट", "स्नैक (SNAC)" and "मैनपावर ट्रेनिंग यूनिट" may have preferred spellings.

## 4. Logo, images and links

| What | Detail |
|------|--------|
| **Logo** | `public/logo.png` was fetched from the existing site (634×169). Replace the file, keeping the name, if a higher-resolution or SVG version is available. |
| **Open Graph image** | Currently the logo. A 1200×630 image can be added at `public/og.png` and referenced in `app/[lang]/layout.tsx` and `lib/meta.ts`. |
| **Photographs** | **None are used.** Real photos only after written consent from parents or guardians, and never with names, diagnoses or individual profiles. |
| **Social links** | Facebook `DeepshikhaRanchi` and Instagram `deepshikha_ranchi` were copied from the links on deepshikhaindia.org on 2 Dec 2026 (tracking parameters removed). Please confirm these are the official, current accounts. No other platforms were found. |

## 5. Numbers and claims intentionally left out

No figures for children supported, donors, funds raised, years active, staff or volunteer counts, testimonials, registration numbers,
12A/80G claims, or awards other than **Best NGO Award, 2009**. The existing website states a founding year and a number of children
served; these were **not** copied because they were not in the supplied facts. Add figures only with their source and date, in the
format `[Add: children supported]`.

Details also deliberately **not** repeated from the old site: school hours, teacher ratios and course names/affiliations (add with Deepshikha's confirmation if wanted).

## 6. For the university submission (you)

Everything marked `[FILL: …]` in `docs/OUTCOME_REPORT.md`, `docs/SURVEY_QUESTIONNAIRE.md` and `docs/DEMO_AND_FEEDBACK_PLAN.md`:
observations, interview summaries, survey results, demonstration details, consented photographs, stakeholder feedback, repository link and
supervisor details. Also verify the gaps marked "[FILL: verify]" on the old website and screenshot them with dates.

> **Check:** 1 June to 15 July 2026 is 45 calendar days, but the completion letter says 25 days. Use the letter's exact wording in the report.

## 7. Optional extras

- Event dates or booking for awareness sessions.
- Newsletter sending (the sign-up list is collected, but no email is sent from this site).
- Google Maps embed or exact map pins (currently "Open in Maps" links built from the addresses).

## 8. Our Journey page, survey and photos (addendum)

| What | Where | Notes |
|------|-------|-------|
| **Verification letter published with Deepshikha's permission: [Add: confirm]** | `public/verification/`, `components/verification/VerificationCard.tsx` | The completion letter (signed by the Principal, with the institute seal) and the report abstract are published on `/our-journey` and below the home-page spotlight. Get Deepshikha's OK to publish the letter. Only single pages were extracted: no enrolment number, no fee, no offer letter, cover or declaration. The files carry `X-Robots-Tag: noindex`. |
| **Google Form embed URL** | `NEXT_PUBLIC_SURVEY_EMBED_URL` in `.env.local` / Vercel | Until set, `/survey` shows "Survey opening soon". Only `https://docs.google.com/...` or `forms.gle` URLs are accepted. It is read at build time, so rebuild or redeploy after setting it. |
| **Children's artwork or products** | not on the site | The site does **not** claim children made artwork or products. Add such a claim only with `[Add: confirmed by Deepshikha]`. |
| **Internship dates** | `docs/OUTCOME_REPORT.md` | The completion letter says 1 June to 15 July 2026 (25 days); the internship report says 8 June to 10 July. Reconcile with the coordinator. |
| **Report section numbers** | `docs/OUTCOME_REPORT.md` | The mapping of the six areas to sections 5.1 to 5.6 assumes the same order. Check it. |
| **Photos: intern unblurred?** | `public/photos/` | The brief says the intern appears unblurred in tlm-june, tlm-july, number-activity, one-to-one-reading and writing-support. In the supplied files her face is unblurred **only in writing-support**; in the other four it is blurred. The site uses the files exactly as supplied. To show her face, supply new versions (children must stay blurred). |
| **Group photo blurring** | `public/photos/awareness-video-session.jpg` | The supplied file had unblurred adult side profiles visible in the dark room. They were pixelated for the website copy so that all faces in group photos stay blurred. The zip was not changed. |
| **Hindi for the new pages** | `journey.*`, `photos.*`, `survey.*` in `copy.hi.ts` | [Needs native-speaker review], including how the intern's and supervisor's names are written in Devanagari. |

## 9. Internship Spotlight and case study (`content/config.ts` → `internship`)

| What | Where | Notes |
|------|-------|-------|
| **Report section for each problem** | `journey.problems[].ref` in both copy files | Each of the five problem cards shows "[Add: report section]". |
| **Real results** | `internship.results`, and `verification.evidence` in both copy files | `surveyResponses`, `feedbackResponses`, `enquiries` (+ their `…Source`) and `evidenceLine` stay `null` until collected. The spotlight's EVIDENCE step already cites the completion letter, with "Survey and feedback results: [Add: results]"; /our-journey shows "[Add: results]" on the evidence cards. Never enter estimates. |
| **Intern unblurred photos** | `public/photos/` | The brief says Tejasvi is unblurred in tlm-june, number-activity, one-to-one-reading, writing-support and tlm-july. In the supplied files she is unblurred only in **writing-support**. The site leads with those five as asked and labels them "Tejasvi Katkar, Intern", but uses the files exactly as supplied. |
| **Hiding the spotlight later** | `SHOW_INTERNSHIP_SPOTLIGHT` in `content/config.ts` | Set to `false` when Deepshikha wants the NGO page first again. |
| **Hindi for the spotlight and case study** | `spotlight.*`, `journey.*` in `copy.hi.ts` | [Needs native-speaker review]. |

## 10. Community survey results and survey-driven changes

| What | Where | Notes |
|------|-------|-------|
| **Survey collection dates** | `meta.collectedFrom` / `meta.collectedTo` in `content/survey-results.json` | Shown as "[Add: first response date] to [Add: last response date]" on `/survey-results` and in the report. |
| **How the form was shared** | `docs/OUTCOME_REPORT.md` (a.4), `docs/SURVEY_FINDINGS.md` | "[FILL: WhatsApp / in person / other]". |
| **Admission steps** | `admission.steps` in both copy files | Steps 2 to 4 are "[Add: confirm admission steps with Deepshikha]", "[Add: assessment details]" and "[Add: next steps]". Shown on the home page and `/enquire`. The real process is not invented. |
| **Timings** | `admission.timings` | "[Add: timings]". |
| **Which services are free** | `admission.fees` | "[Add: which services are free, confirm]". **Fees are never stated on the site**; it says "Please ask us about fees." |
| **Survey question count** | `internship.surveyQuestionCount` (16) | Now confirmed by the survey file ("Anonymous Google Form, 16 questions"). |
| **Updating results** | `content/survey-results.json` | Edit only this file. `npm run build` runs `npm run test:survey` first and **fails** if single-choice totals are not 13, a headline does not match its options, or the q8 mean is not 3.38. |
| **Chart answer labels in Hindi** | `/hi/survey-results` | Headings, sentences, chips and headlines are translated; chart answer options stay in English, as in the form. [Needs native-speaker review] for the Hindi. |

