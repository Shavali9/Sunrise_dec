# Sunrise Luxury: fresh project

Clean start of the Luxury Corporate direction for Sunrise Group of Hospitals (Kerala). Vite 8 + React 19 + TypeScript + Tailwind v4, hash router (`src/router.tsx`), single-file build (`npm run build` -> `dist/index.html`).

Run: `npm run dev` (port 5173) or `npm run build`.

## Layout
- `src/components/luxury.tsx`: `wrap`, `section`, `Label`, `P`, `TextLink`, `Header`, `ActionDock`, `LuxuryFrame` (use this on every page).
- `src/components/nav.tsx`: the mega-menu navigation (`MegaNav` for md and up, `MobileDrawer` for phones). `src/components/chrome.tsx`: `mainNav`, `SiteFooter`, `useDocTitle`.
- `src/pages/`: `Home`, `Book` (Book an appointment `/book`), `Doctors` (Find a doctor `/doctors` + profile `/doctors/<slug>`), `MIS`, `Pharmacy`, `SelectFeedback` (Select + Feedback & grievance). Routes in `src/App.tsx`; unknown paths show a "not designed yet" page.
- `src/content.ts`, `data.ts`, `doctorsData.ts`, `data/profiles-*.json`: real Sunrise data copied from the earlier prototype (doctors, treatments, hospitals, posts).
- `public/images`: only the photos the four pages use.

## Style rules
White canvas, hairline rules, ink + teal, gold (`chrome`) only as a thin accent, one yellow (`sun`) button, no gradients/glass. Fonts: Nexa (Adobe kit) and Manjari. Relative imports only (no `@/` alias in Vite).

## Open items (carried over)
- Links to not-yet-designed pages: doctors, book, treatments, hospitals, health-hub, academy, patient-login, privacy and others; they show the placeholder page.
- Pharmacy addresses, Select benefits/fees, doctor registration numbers: placeholders flagged on the pages.
- NMC compliance: no success rates, counts or "best" claims without sign-off; robotic wording and awards need review.
- Not yet built: patient portal, admission/discharge, international pages, symptom tracker, analytics dashboard.

## Find a Doctor (`pages/Doctors.tsx`)
- Cards are stacked (photo on top) and shown 3 per row from 1024px up, 2 at tablet, 1 on phones. The filter sidebar appears from 1280px; below that the filters sit in a collapsible bar above the results.
- Filters per the client brief: name, speciality, subspeciality, hospital/location, treatment/procedure, language; availability is disabled until the booking system is connected. Sort by name or experience; 12 per page with "Show more". On phones the filters collapse behind a button.
- Links can pre-fill filters: `#/doctors?dept=Cardiology` or `?treatment=<slug>` or `?q=name`; unknown values are ignored.
- Hospital options show profile counts (Kochi 63, the other five 0) and the empty state says profiles are being added.
- Profile page shows overview, highlights and awards copied verbatim from the current site: the text contains counts and superlatives that need NMC review (flagged on the page). Registration numbers "to be supplied". Gender filter intentionally left out (the data infers it from first names).
- `Select` (shared) lives in `components/luxury.tsx` and accepts strings or `{value,label}`.
- Links from the profile to `/book` and `/treatments/<slug>` land on the "not designed yet" page.

## Book an appointment (`pages/Book.tsx`)
- It is an appointment REQUEST, not a live booking: no slot data exists yet, so the visitor picks hospital, speciality (or a doctor), a preferred day (today to +90 days), time of day and visit type; the hospital phones to confirm. Confirmation shows a reference `AP-YYYYMMDD-NNNN`. Nothing is sent.
- `#/book?doctor=<slug>` pre-fills hospital, speciality and doctor (the Book buttons on the doctor pages use it). Doctors are listed only for hospitals that have profiles (Kochi); other hospitals show a note and are matched by speciality.
- Errors are announced (`role="alert"`), focus moves to the first invalid field, the confirmation takes focus. DPDP consent tick is required; the "reason for visit" field warns against sharing medical history.
- Shared form pieces now live in `components/form.tsx` (`Field`, `Consent`, `Confirmation`, validators) and are used by Select, Feedback and Book.
- Open: connect to the hospital booking system / CRM for live slots and confirmation messages; confirm the reply-time promise ("usually within working hours" is placeholder wording); `/privacy` and `/symptom-checker` links land on the placeholder page.

## Navigation (`components/nav.tsx`)
- Top items: Find a doctor, Departments*, Treatments*, Hospitals*, International patients, Health hub, About* (* = mega panel). Edit the `topNav` array and the panel components to change it.
- md and up: bar of items (a second row under the logo below 1280px) with a full-width panel; hover opens it with a mouse, click/Enter/Space everywhere; Escape, outside click, tabbing away or choosing a link closes it. Phones (below 768px): full-screen drawer with accordions (native `<details>`), rendered in a portal.
- Destinations that work today: departments open `/doctors?dept=<slug>`, treatments open `/doctors?treatment=<slug>`, hospitals open `/book?hospital=<Town>` plus call and directions, About lists the built pages (MIS, Select, Pharmacy, Feedback). Specialities or treatments with no doctor profile show an honest "being added" message on the doctor page.
- Not built yet and shown on the placeholder page: /about, /about/leadership, /contact, /international, /health-hub.
- Gotcha: the header uses `backdrop-blur`, which traps `position: fixed` children inside the header's box. Anything full-screen opened from the header must be portalled to `document.body` (this was the cause of the broken phone menu).
- Layout reference: 21st.dev mega-menu navbars (category rail + link list + feature card); skiper-ui Link002 for the "view all" links. Code was not installed from them (the project has its own router and tokens).

## Home hero
`src/components/hero-gallery.tsx`: photos drifting on white around the headline (reference: mstage-group.jp). Positions are percentages; keep them clear of the text column. Pause button and reduced-motion support must stay.
Hero clips live in `public/videos` (Magnific, Seedance 2.0 Mini, 480p, compressed with `avconvert -p Preset640x480`). They are AI-generated: replace with real, consented footage before launch.
Hero layout now mirrors the reference tile for tile (positions measured from a 2000x1007 screen). The hero text (label, large three-line headline, tagline, two links) is the client's preferred version: keep it, and move tiles rather than the text. The ticker shows the sample health articles in `content.ts`.
