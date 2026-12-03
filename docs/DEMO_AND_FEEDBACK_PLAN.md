# Demo and Feedback Plan

A 20-minute demonstration for Deepshikha staff and parents or community members, followed by feedback collection.
Written for a room with a projector or a phone, and for people with little experience of websites.

## Before the day

- [ ] Get **written permission** from Deepshikha to hold the session, and tell them what you will demonstrate.
- [ ] Deploy the site (or run it on your laptop) and set `NEXT_PUBLIC_SITE_URL` so the poster's QR code points to the live address.
- [ ] Print: **10 to 20 copies of the poster** (`/poster`), **3 or 4 activity sheets** (`/learn`), the **paper feedback form** (below), and the **survey** (`SURVEY_QUESTIONNAIRE.md`).
- [ ] Charge your phone. Test the Wi-Fi or mobile data. Have the Hindi version ready (`/hi`).
- [ ] Prepare a QR code or short link to `/feedback` on a printed card.
- [ ] Decide who takes notes. Agree that **no photographs of children** will be taken. Photographs of adults only with their consent.
- [ ] Check no real child's data will appear on screen. Use only test entries, and clear them afterwards.

## 20-minute script

| Time | Step | What to do and say |
|------|------|--------------------|
| 0:00 to 2:00 | **Welcome and purpose** | Introduce yourself. "Many families do not know that Deepshikha exists or how to contact it. I built a website to make that first step easier. Today I will show it, and I need your honest opinion." Say that answers are optional and anonymous. |
| 2:00 to 5:00 | **Find help in under a minute** | On a phone, open the home page. Show the **Call** and **WhatsApp** buttons. Tap **"Get help for your child"**. Show how short the form is, what it asks and what it does *not* ask (no child's name, no diagnosis). Point out the consent tick-box. |
| 5:00 to 7:00 | **Hindi and English** | Tap the language button. Read the headline in Hindi. Ask: "Is the Hindi easy to understand? Is any word strange?" Note answers. |
| 7:00 to 10:00 | **Early signs guide** | Open `/early-signs`. Read the "This is not a diagnosis" box aloud. Show that it tells families to talk to Deepshikha or a doctor. Ask: "Would you share this with a family you know?" |
| 10:00 to 12:00 | **Spread the word** | Show the **Share** buttons (WhatsApp, copy link) and the **poster** with its two QR codes. Hand out printed posters. Ask people to scan the QR code with their own phone. |
| 12:00 to 14:00 | **Home learning corner** | Show `/learn` and hand out a printed sheet. Read the tip aloud (patience, small steps, praise). Say clearly: "These are general activity ideas, not therapy or diagnosis." |
| 14:00 to 16:00 | **Donate and volunteer** | Show the donation panel (choose an amount, see the "Indicative impact"). Say that **online payment is not switched on yet**. Show the volunteer and intern form. |
| 16:00 to 20:00 | **Feedback** | Give people 4 minutes to fill the feedback form on paper, or on their phone at `/feedback`. Offer to read the questions aloud. Thank everyone. |

**Digital-literacy points to weave in (2 to 3 minutes total):** how to tell a real organisation's website; why you should not put a child's name or
medical details in an online form; how to share a link safely; how to save a phone number.

## Collecting feedback

### Online
- Ask people to open **`/feedback`** on their phone (show the QR code card). It takes about three minutes.
- The quick **"Was this site helpful?" 1 to 5** control is also in the footer of every page and on the confirmation screens.
- To read the answers: sign in at **`/admin`** (password from `ADMIN_PASSWORD`), open **Feedback**, and use **Export CSV**.

### Paper (same questions as the website form)
Tick or circle. No names.

1. I am a: ☐ Parent or guardian ☐ Staff ☐ Volunteer ☐ Community member
2. How easy was it to find the information you wanted? (1 = very hard, 5 = very easy)  1  2  3  4  5
3. How clear is the enquiry process? (1 = unclear, 5 = very clear)  1  2  3  4  5
4. Was the language easy to understand? ☐ Yes, easy ☐ Some parts were hard ☐ No, difficult
5. What is missing from the site? ________________________________
6. Would you share this site with someone? ☐ Yes ☐ No
7. Anything else? ________________________________
8. ☐ I agree my answers may be used to improve the site. I have not included personal details.

Enter paper forms into the results table below (or type them into `/feedback` yourself, marking them as paper in your notes).

## Summary table (fill after the session)

Date: [FILL]  Place: [FILL]  Attendees (count only): [FILL]  Roles: [FILL]

| Measure | Parents | Staff | Volunteers | Community | All |
|---------|---------|-------|------------|-----------|-----|
| Number of forms | [FILL] | [FILL] | [FILL] | [FILL] | [FILL] |
| Ease of finding information (average 1 to 5) | [FILL] | [FILL] | [FILL] | [FILL] | [FILL] |
| Clarity of enquiry process (average 1 to 5) | [FILL] | [FILL] | [FILL] | [FILL] | [FILL] |
| Language easy: Yes / Some hard / No | [FILL] | [FILL] | [FILL] | [FILL] | [FILL] |
| Would share the site: Yes / No | [FILL] | [FILL] | [FILL] | [FILL] | [FILL] |

| What people said was missing (theme) | How many mentioned it | Action taken |
|--------------------------------------|-----------------------|--------------|
| [FILL] | [FILL] | [FILL] |

| Words or sentences in Hindi that people found hard | Suggested better wording | Changed? |
|-----------------------------------------------------|--------------------------|----------|
| [FILL] | [FILL] | [FILL] |

**What went well:** [FILL]
**What to improve:** [FILL]
**Follow-up with Deepshikha:** [FILL: what you handed over, who will review the Hindi text, who will read `/admin`]

## After the session

- [ ] Export CSV from `/admin`, then **delete any test entries** from the data folder.
- [ ] Tell Deepshikha who should read `/admin` and how often, and that the password lives in `.env.local` / Vercel settings, not in the code.
- [ ] Thank the participants and Deepshikha in writing.
