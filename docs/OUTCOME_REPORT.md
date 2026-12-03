# Outcome Report: Deepshikha Website

**Project:** A bilingual (English/Hindi) website for *Deepshikha – Institute for Child Development and Mental Health* (a unit of Purshree), Ranchi, Jharkhand
**Internship period:** 1 June to 15 July 2026, 25 days, as stated in the completion letter
**Institution:** Deepshikha, Ranchi
**Intern:** Tejasvi Katkar, B.Tech Computer Science and Engineering, D Y Patil International University, Akurdi, Pune · [FILL: roll number]
**Supervisor at Deepshikha:** Mrs. Anupa Gupta · **University guide:** [FILL]
**Completion letter:** signed, dated 14 July 2026

> **How to use this file.** Everything marked `[FILL: …]` needs real evidence from you. Nothing in this report is
> invented: no survey numbers, quotes, names or photographs. Delete this box before submitting.
>
> **Check the dates.** This report uses the **completion-letter dates: 1 June to 15 July 2026 (25 days)**.
> The internship report text says **8 June to 10 July**, so the two must be **reconciled with the internship coordinator**
> before submission: `[FILL: outcome of the check with the coordinator]`. Also note that 1 June to 15 July is 45 calendar
> days; use the letter's exact wording for "25 days" (perhaps working days).
>
> **Individual child observations from the internship report are deliberately not reproduced anywhere in this project.**

---

## (a) Real-life problems identified at the grassroots level

### a.1 Problems identified (website gaps)

The brief for this project listed the gaps below. Where I could check them myself I say so; the rest are marked for
you to verify and screenshot **before** the report is submitted.

| ID | Problem (plain language) | What was found on deepshikhaindia.org | Checked how |
|----|--------------------------|----------------------------------------|-------------|
| **P1** | A parent cannot easily make a **first contact**. | No online enquiry form. Some menu items ("Rehabilitation Courses", "Participate") link to `#` (nowhere). One phone link in the footer is malformed (`tel:062038 37172`, with a space), while the header link is correct (`tel:+916203837172`). The Special School page *does* describe a six-step admission process (initial interaction, parent counselling, assessment and case history, IEP, observation, admission), but its "Enroll Now" button leads to a general contact page rather than to an enquiry. | Seen when the site was read on 2 Dec 2026 `[FILL: date you re-checked + screenshots]`. Contact page not read: `[FILL: verify]`. |
| **P2** | Families and communities cannot **understand or use the information** in a language and form they can access. | A Hindi option exists in the brief's description but its content is `[FILL: verify]`. No guidance for parents on early signs or what to do next `[FILL: verify]`. No home-learning resources for families `[FILL: verify]`. Images have empty alt text (a barrier for screen-reader users) `[FILL: verify with screenshots of the page source]`. | From the brief. `[FILL: verify]` |
| **P3** | There is **no clear way to give or to help**. | No clear donation process `[FILL: verify]`. No volunteer or intern signup form (the volunteering pages were not read by me) `[FILL: verify]`. | From the brief. `[FILL: verify]` |
| **P4** | **Trust gaps**: impact counters show placeholder values. | Counters read "00+" (for example "00+ Years of Experience"). | Seen on 2 Dec 2026 `[FILL: screenshot]`. |
| **P5** | **Limited reach and no feedback loop**. | No newsletter or updates signup `[FILL: verify]`. Only two social platforms are linked (Facebook and Instagram); five other social icons in the footer link to nothing (`javascript:void`). No way to share the site or collect feedback `[FILL: verify]`. | Social links seen on 2 Dec 2026. Rest from the brief. |

### a.2 Observations from the internship
[FILL: general observations at Deepshikha during 1 June to 15 July 2026, written about the institution and its processes. **Do not include any child's name, photo, diagnosis or individual observation.**]

### a.3 Interview summaries
[FILL: summaries of conversations with staff and parents/community members, using `SURVEY_QUESTIONNAIRE.md`. Quote only with permission. Keep respondents anonymous unless they agree to be named.]

### a.4 Survey findings

A **pilot community survey**: Anonymous Google Form, 16 questions, voluntary, consent required. **n = 13** responses. Pilot survey (convenience sample). Indicative, not representative. Collected [Add: first response date] to [Add: last response date]; shared via [FILL: WhatsApp / in person / other]. Live results page: `/survey-results`. Full write-up: `docs/SURVEY_FINDINGS.md`. All figures below are generated from `content/survey-results.json` (checked by `npm run test:survey`).

**Sample.** 9 of 13 respondents were volunteers or students and 1 was a parent of a child with special needs. Location: Ranchi city 9; Outside Jharkhand 4. Preferred language: English 8; Both are fine 4; Hindi 1.

**Headlines** (counts of 13):

- **7 of 13** named not knowing Deepshikha exists as a barrier: the most common barrier.
- **11 of 13** prefer to make first contact by phone call or in-person visit; only 1 chose an online form.
- **9 of 13** said a family could travel 15 km or less regularly.
- **8 of 13** said families face stigma or misunderstanding very often or sometimes.
- **10 of 13** would share information about Deepshikha with a family who may need support.

**What makes it hard to reach a special school or NGO?** *(select all that apply; totals exceed 13)*

| Answer | Respondents |
|---|---|
| Not knowing it exists | 7 of 13 (53.8%) |
| Distance and travel cost | 6 of 13 (46.2%) |
| Not knowing how to start or who to call | 5 of 13 (38.5%) |
| Fear of stigma / what people will say | 5 of 13 (38.5%) |
| Cost of services | 4 of 13 (30.8%) |
| No clear information online | 4 of 13 (30.8%) |
| Not sure the child needs help | 3 of 13 (23.1%) |
| Information not available in my language | 2 of 13 (15.4%) |

**Before today, had you heard of Deepshikha?**

| Answer | Respondents |
|---|---|
| Yes, and I know what it does | 7 of 13 (53.8%) |
| No, this is the first time | 5 of 13 (38.5%) |
| Yes, but I am not sure what it does | 1 of 13 (7.7%) |

**Preferred way to make first contact**

| Answer | Respondents |
|---|---|
| Visit in person | 6 of 13 (46.2%) |
| Phone call | 5 of 13 (38.5%) |
| Online form on a website | 1 of 13 (7.7%) |
| Through a teacher / health worker | 1 of 13 (7.7%) |
| WhatsApp message | 0 of 13 (0.0%) |

**How far could a family realistically travel regularly?**

| Answer | Respondents |
|---|---|
| Under 5 km | 6 of 13 (46.2%) |
| 5 to 15 km | 3 of 13 (23.1%) |
| 15 to 30 km | 2 of 13 (15.4%) |
| More than 30 km | 1 of 13 (7.7%) |
| Only if transport is provided | 1 of 13 (7.7%) |

**What people want to know before contacting an NGO** *(select all that apply; totals exceed 13)*

| Answer | Respondents |
|---|---|
| How admission works | 7 of 13 (53.8%) |
| Timings and location | 6 of 13 (46.2%) |
| Fees, and which services are free | 5 of 13 (38.5%) |
| Which conditions they support | 5 of 13 (38.5%) |
| Real stories from other families | 5 of 13 (38.5%) |
| Help with government schemes and certificates | 4 of 13 (30.8%) |

**How well do you know the early signs a child may need support? (1 = not at all, 5 = very well)**

| Rating | Respondents |
|---|---|
| 1 | 0 of 13 (0.0%) |
| 2 | 1 of 13 (7.7%) |
| 3 | 7 of 13 (53.8%) |
| 4 | 4 of 13 (30.8%) |
| 5 | 1 of 13 (7.7%) |

Mean 3.38 out of 5, median 3.

**How often do families of children with disabilities face stigma or misunderstanding?**

| Answer | Respondents |
|---|---|
| Very often | 7 of 13 (53.8%) |
| Rarely | 2 of 13 (15.4%) |
| I am not sure | 2 of 13 (15.4%) |
| Sometimes | 1 of 13 (7.7%) |
| Never | 1 of 13 (7.7%) |

**Would you share information about Deepshikha with a family who may need support?**

| Answer | Respondents |
|---|---|
| Yes | 10 of 13 (76.9%) |
| Maybe | 2 of 13 (15.4%) |
| No | 1 of 13 (7.7%) |

**What would make you more likely to support Deepshikha?** *(select all that apply; totals exceed 13)*

| Answer | Respondents |
|---|---|
| Volunteering my time | 6 of 13 (46.2%) |
| Hearing real stories of change | 6 of 13 (46.2%) |
| Seeing clearly how my donation is used | 5 of 13 (38.5%) |
| Spreading the word on WhatsApp / social media | 5 of 13 (38.5%) |
| Attending an awareness event | 3 of 13 (23.1%) |

**Awareness channels that would work best locally** *(select all that apply; totals exceed 13)*

| Answer | Respondents |
|---|---|
| WhatsApp groups | 6 of 13 (46.2%) |
| Social media | 6 of 13 (46.2%) |
| Local radio or TV | 4 of 13 (30.8%) |
| Community events and camps | 4 of 13 (30.8%) |
| Posters in clinics and health centres | 2 of 13 (15.4%) |
| Talks at schools and anganwadis | 1 of 13 (7.7%) |
| Through community or religious leaders | 0 of 13 (0.0%) |

**Where would you look first if a child needed extra help?** *(select all that apply; totals exceed 13)*

| Answer | Respondents |
|---|---|
| Ask family or neighbours | 6 of 13 (46.2%) |
| An NGO or special school | 6 of 13 (46.2%) |
| School teacher | 5 of 13 (38.5%) |
| Doctor / hospital | 4 of 13 (30.8%) |
| Search on the internet | 4 of 13 (30.8%) |
| Anganwadi / ASHA / health worker | 1 of 13 (7.7%) |
| WhatsApp / Facebook / Instagram | 1 of 13 (7.7%) |
| I would not know where to go | 1 of 13 (7.7%) |

**Kinds of support hardest to find nearby** *(select all that apply; totals exceed 13)*

| Answer | Respondents |
|---|---|
| Special education / special school | 7 of 13 (53.8%) |
| Speech therapy | 5 of 13 (38.5%) |
| Occupational or sensory therapy | 4 of 13 (30.8%) |
| Early screening and detection | 4 of 13 (30.8%) |
| Counselling and guidance for parents | 4 of 13 (30.8%) |
| Assistive devices | 4 of 13 (30.8%) |
| Skill training for older children and adults | 3 of 13 (23.1%) |
| Help with government schemes and certificates | 3 of 13 (23.1%) |

**One thing that would help families most (themes of 7 free-text answers)**: themes only, answers are not quoted.

| Theme | Answers |
|---|---|
| Financial support / donations | 2 of 7 |
| Social support / trusted people sharing the daily load | 2 of 7 |
| Early detection by a trained person | 1 of 7 |
| Awareness | 1 of 7 |
| Nothing | 1 of 7 |

**Limitations** (state these with the results):

- Pilot survey with 13 anonymous responses; a convenience sample, so results are indicative, not statistically representative.
- 9 of 13 respondents were volunteers or students and only 1 was a parent of a child with special needs; 4 of 13 live outside Jharkhand.
- 7 of 13 already knew Deepshikha, so awareness of the institute is likely overstated compared with the wider community.
- Language preference (8 of 13 English) reflects this sample; Hindi and English support is kept because families in Ranchi may differ.
- Multi-select questions add to more than 13 because people could choose several options.
- One free-text answer repeated the question text and added little; it is counted only as an answer, not quoted.

**You said, we built**

| What respondents said | What changed on the website | Status |
|---|---|---|
| Not knowing it exists; no clear information online | Clear what-we-do pages, Hindi and English, share tools and a printable poster | Built |
| Prefer phone or visit, not online forms | Call, WhatsApp and Visit-us tiles above the form; form reframed as "Request a call back" | Built |
| Want to know how admission works, timings and fees | "How admission works", timings and fees / free-services sections | Needs Deepshikha's confirmation |
| Travel limited to short distances | Map and directions; local camps and outreach | Built (map) · Planned (camps) |
| Moderate early-signs knowledge | Early-signs guide with a clear "talk to us" next step (not a diagnosis) | Built |
| Stigma | Respectful language, private-enquiry notice, no child photos or details | Built |
| Want real stories and clear donation use | Donation tiers with indicative impact; consented stories | Built (donation) · Planned (stories) |
| Willing to volunteer and share | Volunteer sign-up and one-tap sharing | Built |

**Next step:** repeat the survey with 30 or more parents and caregivers connected to Deepshikha and nearby communities, in Hindi, to test whether these early signals hold.


### a.5 Photographs
[FILL: photographs taken **with written consent**. Never include identifiable children. Photographs of the demonstration (staff and consenting adults) or of a printed poster on a notice board are fine.]

---

## Internship contributions

The six contribution areas below come from the signed completion letter and the internship report. They are also
published on the website at `/our-journey` ("Internship at Deepshikha: what was done").
**No individual child observations are included here or anywhere on the site.**

Focus: hands-on learning in special needs education across five connected areas.

| # | Contribution area | What was done | Internship report reference | Photo evidence |
|---|-------------------|---------------|-----------------------------|----------------|
| 1 | Teaching-learning materials (TLM) | Designed colourful, hands-on aids on numbers, colours, shapes and matching, adapted to each child's abilities and attention. These materials inspired the website's free **Home Learning Corner** (`/learn`), which addresses problem **P2**. | Section 5.1; Table 4.1 | tlm-june.jpg, tlm-july.jpg |
| 2 | Observation | Systematically noted behaviour, triggers, strengths and needs, and learned to read non-verbal cues from children with limited or no speech. | Section 5.2; Table 4.1 | (none, deliberately) |
| 3 | Teaching and engagement | Assisted teachers and guided children through number, reading and writing practice using small steps, patience and positive reinforcement. | Section 5.3; Table 4.1 | number-activity.jpg, one-to-one-reading.jpg, writing-support.jpg |
| 4 | Sensory and classroom activities | Tactile and board activities, and sensory-based support for children with autism, ADHD and sensory needs. | Section 5.4; Table 4.1 | sensory-board-work.jpg |
| 5 | Technical and media support | Recorded and edited videos of activities, sessions and events for the institute's documentation and awareness. | Section 5.5; Table 4.1 | awareness-video-session.jpg |
| 6 | Events, upkeep and rapport | Helped with a child's birthday celebration, kept the learning space clean and organised daily, supported routines and built trusting relationships. | Section 5.6; Table 4.1 | birthday-celebration.jpg |

`[CHECK: this table assumes sections 5.1 to 5.6 of the internship report follow the same order as the six areas. Correct the numbers if not.]`

**What the children achieved (aggregate only):** children engaged with colourful hands-on materials, recognised numbers and
completed matching tasks; responded well to patience, routine and positive reinforcement and took part at their own pace; and warm,
trusting bonds formed over the month. To protect the children's privacy, faces are blurred and no individual details are shared.

### Photo evidence list

All photos are the web-safe versions: GPS stamps cropped, children's faces blurred, metadata stripped automatically on every build.
Dates are taken from each photo's original GPS stamp.

| File | Date (GPS stamp) | Activity |
|------|------------------|----------|
| tlm-june.jpg | 12 Jun 2026 | Preparing number-and-shape teaching-learning material |
| writing-support.jpg | 15 Jun 2026 | Supporting writing and tracing practice (intern shown with consent; child blurred) |
| one-to-one-reading.jpg | 17 Jun 2026 | One-to-one reading session |
| number-activity.jpg | 24 Jun 2026 | Guiding a number-matching activity |
| tlm-july.jpg | 04 Jul 2026 | Making a colourful learning aid |
| sensory-board-work.jpg | 07 Jul 2026 | Classroom board activity |
| birthday-celebration.jpg | 07 Jul 2026 | Celebrating a child's birthday with staff and families |
| awareness-video-session.jpg | 15 Jul 2026 | Group awareness / video session (additional blurring applied to side profiles for the website) |

Note: the 15 Jul photo falls after the internship report's stated end date of 10 July (the other photos fall within 8 June to 10 July).
This is one more reason to reconcile the dates with the coordinator.

---

## (b) Solution proposed and built

A bilingual website built so that **a parent can take a first step in under a minute**, on a phone.

| Problem | Feature built | Where to see it | Status |
|---------|---------------|-----------------|--------|
| **P1** First contact is hard | **"Get help" enquiry form** (about two minutes, minimum data, plain-language consent, confirmation with the Special School phone and visiting address, and a "share with a family" button). Sticky **Call** and **WhatsApp** chips on mobile. All phone links are valid `tel:` links. A 5-step **"How we help"** strip explains what happens after reaching out. | `/enquire`, home page, floating chips | Built and tested |
| **P2** Information is not accessible or understandable | **Full Hindi and English** versions (language toggle in the navigation, `hreflang` set). **Early-signs guide** for parents and communities, clearly *not a diagnosis*. **Home Learning Corner** (`/learn`): free printable A4 activity sheets (numbers, colour matching, shape matching, pre-writing tracing) based on the teaching-learning materials used at Deepshikha. WCAG-minded build: skip link, focus rings, text-size and high-contrast toggle, real alt text on every image. | `/hi`, `/early-signs`, `/learn` | Built and tested. Hindi needs native-speaker review. |
| **P3** No clear way to give or help | **Interactive donation section** (₹250 / ₹500 / ₹1,500 / ₹2,500 / custom, one-time or monthly, animated "Indicative impact" panel, modal with placeholder payment details and a payments stub ready for Razorpay). **Volunteer and intern signup form.** | Home page, `/volunteer` | Built. No live payments yet (by design). |
| **P4** Placeholder impact numbers | **No fake numbers anywhere.** Unknown figures are visible `[Add: …]` placeholders listed in `PLACEHOLDERS.md`. Donation impact is labelled "Indicative impact". | Whole site | Built |
| **P5** Limited reach, no feedback loop | **Share** buttons (WhatsApp, Web Share, copy link). **Printable A4 poster** with QR codes to the site and to call the Special School. **Updates signup.** **Feedback widget** (1 to 5 and a comment) on the footer and confirmation screens, plus a structured **/feedback** form. Facebook and Instagram links confirmed from the existing site. **Admin page** to review submissions and export CSV. | Home page, `/poster`, `/feedback`, `/admin` | Built and tested |

### Design and safety decisions
- **No photos or details of identifiable children**; illustrations and icons only.
- **Minimum data collection** with a plain-language consent tick-box and privacy note on every form that collects personal data (in the spirit of India's DPDP Act, 2023). Parents are asked **not** to write the child's name or medical details.
- **No invented content:** no statistics, testimonials, staff names, registration/80G claims or bank/UPI details.
- **Respectful language** throughout ("children with special needs").

---

## (c) Feedback from stakeholders and demonstration / awareness / digital-literacy activity

### c.1 Demonstration and awareness activity
| Item | Details |
|------|---------|
| Date | [FILL] |
| Place | [FILL] |
| Who attended (roles only, no names needed) | [FILL: e.g. staff, parents, community members] |
| Number of attendees | [FILL: actual count] |
| What was demonstrated | [FILL: see `DEMO_AND_FEEDBACK_PLAN.md`] |
| Digital-literacy content covered | [FILL: e.g. how to use the enquiry form, the share button, the poster QR codes] |
| Summary of what happened | [FILL] |
| Photographs (with consent) | [FILL] |

### c.2 Stakeholder feedback
Collected through `/feedback` (online) and the paper form in `DEMO_AND_FEEDBACK_PLAN.md`.

| Measure | Result |
|---------|--------|
| Total responses (online + paper) | [FILL] |
| Respondent roles (parent / staff / volunteer / community) | [FILL] |
| Ease of finding information (1 to 5) | [FILL: average and how many answered] |
| Clarity of the enquiry process (1 to 5) | [FILL] |
| Language easy to understand | [FILL] |
| Would share the site (Yes / No) | [FILL] |
| What is missing (themes) | [FILL] |
| Changes made after feedback | [FILL] |

Direct quotes (only with permission): [FILL]

---

## (d) Technical skills applied

| Skill | Where it was used in this project |
|-------|-----------------------------------|
| **Next.js (App Router) and React** | Routing, server and client components, static generation per language (`app/[lang]`) |
| **TypeScript** | Typed content (`content/`), schemas, components |
| **Tailwind CSS** | Design tokens (forest / lime / cream), responsive mobile-first layouts, print styles |
| **REST route handlers** | `/api/enquiry`, `/api/volunteer`, `/api/feedback`, `/api/subscribe`, `/api/admin/*`, `/api/create-order` (stub) |
| **Form validation** | Shared **zod** schemas used on the client and the server; consent and honeypot spam protection; rate limiting |
| **Internationalisation (i18n)** | English and Hindi copy in one content layer, `/hi` routes, language toggle, Devanagari font, `hreflang` alternates |
| **Accessibility** | Skip link, semantic landmarks, focus management, keyboard-complete forms and donation flow, text-size and contrast toggle, reduced-motion support |
| **SEO** | Metadata, Open Graph, sitemap, robots, JSON-LD Organization schema with real addresses and phones |
| **Data handling and privacy** | Minimal data model, protected admin page (single password from an environment variable), CSV export that neutralises spreadsheet formulas |
| **Version control** | Git repository for the project `[FILL: add repository link and number of commits if relevant]` |
| **Performance and testing** | Lighthouse audits, browser testing at 375px and desktop widths, print-to-PDF checks of the poster and sheets |
| **Print design** | A4 poster and activity sheets with print CSS and QR codes |

---

## (e) Impact

> Write this section from what actually happened. The statements below describe the **intended** impact and what was
> built; replace them with real evidence where you can.

### On the community
- Families can ask for help in Hindi or English, from a phone, without having to know who to call first.
- The early-signs guide and the printable poster give communities a way to point a family toward support.
- Free activity sheets give parents something to do at home with their child.
- Evidence: [FILL: e.g. number of poster copies put up and where, number of enquiries received through the site, feedback quotes with permission]

### On me
- [FILL: skills learned, challenges, what you would do differently, written in your own words]

### On the institution
- A clear, honest online presence with real contact details and no placeholder numbers.
- A way to receive and review enquiries, volunteer sign-ups and feedback in one place (`/admin`).
- Evidence: [FILL: staff comments (with permission), enquiries received]

---

## (f) Evidence checklist

- [x] Completion letter (14 July 2026, signed by the Principal): published on the website at `/our-journey` (`public/verification/`), with Deepshikha's permission `[FILL: confirm]`
- [ ] Screenshots of the old site's gaps (P1 to P5) with dates `[FILL]`
- [ ] Screenshots of the new site: see `docs/screenshots/` (generated automatically in this project)
- [ ] Filled survey forms (anonymous) and results table `[FILL]`
- [ ] Staff interview notes (anonymous) `[FILL]`
- [ ] Demonstration attendance sheet (no names needed on the report) `[FILL]`
- [ ] Photographs **with written consent**, no identifiable children `[FILL]`
- [ ] Feedback: online export from `/admin` (CSV) and paper forms `[FILL]`
- [ ] Printed poster photographed on a notice board `[FILL]`
- [ ] Letter or email from Deepshikha approving the website content (including the Hindi text) `[FILL]`
- [ ] Repository link and live address (once deployed) `[FILL]`
- [ ] Lighthouse report (run on the deployed site) `[FILL]`

### Screenshots included in this project (`docs/screenshots/`)
English and Hindi home pages (desktop and 375px), enquiry form (English and Hindi), enquiry confirmation, early-signs guide, volunteer
and feedback forms, donation panel and modal (Hindi), A4 poster and the four activity sheets (including print-to-PDF
files), privacy page (Hindi), admin login and the empty admin view.
