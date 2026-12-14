# Project notes (handover for the next chat)

Read this first when continuing work on this project.

## What this is

- A mobile-only wedding invitation website, built with React 18, Vite 5 and Framer Motion 11.
- There are two copies, one for each brother:
  - **Tejas & Rutuja**: live on Vercel from GitHub `AdityaKondewar0401/weddinginvitation`. **On hold. Do not change it.**
  - **Akshaya** (this folder, `Akshaya-wedding-invitation`): GitHub `AdityaKondewar0401/Akshaya-weddinginvitation`, with its own Vercel project. **All new work happens here.**
- This folder started as an exact copy of Tejas's site on 13 Dec 2026. On the same day it was filled with Akshaya & Laahari's details from their printed card:
  - parents: Govind Kumar Pesala & Suhasini Pesala (bride's) and Arvind Ghantoji & Vaishali Ghantoji (groom's), as the user spelled them;
  - venue: Karnataka Kalyana Mandapam, Opp. Gubba Choultry, Tirumala;
  - functions: Varapooja 1 Jan 2027 at 5:30 PM, Reception 1 Jan 2027 at 7:00 PM, Akshata 2 Jan 2027 at 2:48 AM (the countdown target).
- The user chose: groom first (Akshaya & Laahari), no degrees (MBA, CA), no "with best compliments" names, no separate 8 PM dinner card.
- Commit as `Aditya Kondewar <apkondewar@gmail.com>`. Never use the work email.

## Where things are

- `src/data.js`: every detail on the site: names, parents, date and time, venue, schedule, RSVP date, contact, music, and the couple section (`couple.bride` / `couple.groom`, with `photo: null` until photos are added).
- `src/App.jsx`: the section order:
  1. Save the date
  2. Ceremony info
  3. The two of us
  4. Photo gallery
  5. Wedding venue
  6. Countdown
  7. RSVP
  8. Wedding schedule
  9. Gift box
  10. Footer
- `src/components/Story.jsx`: most sections.
- `Intro.jsx`: the opening card with the Open button.
- `Rsvp.jsx`, `Music.jsx`.
- `Decor.jsx`: mandalas, including `DrawnMandala` (the line-art mandalas that draw themselves on the landing page), plus the divider and date block.
- `Motion.jsx`: SplitText, Petals, GoldDust, Bell, and the shared soft-motion presets `soft()` / `SOFT_EASE`.
- `Reveal.jsx`: the fade-up on scroll.
- `src/styles.css`: the colours, and the floral linen background, which is `src/assets/damask.svg` plus a faint weave.
- `public/music/`: the song. The code expects `aaj-sajeya.mp3` (set in `data.js`, `music.file`). If the file is missing, a soft tanpura drone plays instead.
- `npm run dev` previews the site; `npm run build` is what Vercel runs.

## Decisions the user has made (keep them)

**Look**
- Brown and cream look. The background is a cream linen with a faint tone-on-tone floral pattern.
- No surnames on the bride's and groom's names.
- On the landing page, the small gold line-art mandalas sit half off the left and right edges and draw themselves in when the card opens. They're kept small (130px). Warli art was tried and rejected.
- "Save the date", the names and the "&" are optically centred: the names block is nudged by `translateX(-0.045em)` and the kicker by `textIndent`.
- The garland arch uses `width: 100%; maxWidth: 330` so it stays centred on narrow phones.

**Sections**
- Ceremony info:
  - the heading and both parents' columns are centred;
  - each parent's full name stays on one line (`nowrap`), with the font size using `clamp`.
- "The two of us" section:
  - bride first, then groom;
  - arched portraits with placeholders ("Photo coming soon") until real photos arrive;
  - never use photos of other people from reference sites.
- Gallery: a 3D coverflow. The centre photo is large and the sides are blurred. Swipe only, with no arrows or dots. The "Sample photos" line was removed.
- Wedding venue: the background is a draped lawn photo. Below the function times there is one small "Google Maps" pill that opens the family's exact place link (Karnataka Pravasi Soudha, Tirumala). The map image and the "Get directions" button were removed at the user's request.
- Schedule: rounded cards. A ceremony card, then a lunch card. The lunch photo is canapés ("modern wedding").
- Gift box: keep the original size. Only the space above the "Gift box" heading was reduced.

**Removed**
- The Guestbook section.
- The couple's names in the footer.
- The Dress code section and the footer contact line ("Questions? Call ..."), at the user's request.

**Wording and behaviour**
- The RSVP thank-you says "Thank you, {FirstName}!", with the name capitalised. Not "Nandri".
- Animations should feel soft: over-damped springs, no bounces, slow eases.
- The site always opens at the top (`history.scrollRestoration = 'manual'`).
- Music pauses when the tab is hidden, resumes when the guest returns, and stops when the page closes.

## Still to do / waiting on the user (for Akshaya's site)

- Photos: the couple's portraits, gallery photos, and optionally a venue photo.
- The song file, plus the chorus start and end seconds if only part should loop.
- The RSVP date (25 December 2026) is a placeholder.
- The short description lines under each function, and the couple's one-liners, were written as samples.