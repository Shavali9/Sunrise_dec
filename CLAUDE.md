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
White canvas, hairline rules, ink + teal. Teal (`peacock`, #038fa0 from the brand book) is the primary action colour: every main button is `bg-peacock text-white`. Gold (`chrome`) and yellow (`sun`) are small highlights only. No gradients/glass, with two exceptions: the dark scrim behind the white menu over the home hero, and the menu bar itself, which is frosted glass (`bg-white/60 backdrop-blur-xl`) once the page scrolls. Tokens in `index.css` follow the brand book: `peacock` teal #038fa0 (darker `peacock-600` #006b80 for small text and hover), `sun` yellow #ffcb05, `chrome` orange #f5a41f, `sand` warm beige #c2b59b, `mist`/`line` light warm neutrals, `ink` #231f20 (the logo's black, used for text and dark bands). Brand book: `Website Logo Details.pdf` (teal #038fa0, yellow #ffcb05, orange #f5a41f, warm beige #c2b59b, Nexa throughout). Fonts: Nexa (Adobe kit) and Manjari. Relative imports only (no `@/` alias in Vite).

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

**Version 4** (`#/v4`, `src/pages/HomeV4.tsx`): hero only, on brand teal, with Dr. Hafeez's name filling the background behind his portrait (SVG text sized to the width; never stretch Nexa) and small supporting text, with a rising sun built from `logo-ray.svg` behind the portrait. No three.js here.

**Version 3** (`#/v3`, `src/pages/HomeV3.tsx`): the hospital group's portfolio (client's mock-up for the opening, landonorris.com for the portfolio feel). Order: 3D dawn hero on brand teal (the header is solid teal too: `LuxuryFrame teal`) with Dr. Hafeez (the petals are the client's logo ray, `src/assets/logo-ray.svg`), specialities ticker, scroll-lit statement, photo archive, 3D hospital map (`components/portfolio.tsx`), Dr. Hafeez's full profile, appointment form, care cards, finder. three.js scenes live in `components/three/` and go through `use-three.ts` (pauses off screen, one still frame for reduced motion, blank without WebGL). The map outline is approximate. Photos: `public/images/v3/` (client's Drive) and `about/tl-*`; the captions need the client's confirmation. Hero figures are the current site's, not the mock-up's; headline and figures need NMC sign-off. `VersionSwitch` moves between the three.

**Two versions.** `#/` and `#/v2` show Version 2 (cinematic Kochi hero, overlay header). `#/v1` shows Version 1, the earlier hero of photographs and silent clips on a white canvas (`src/components/hero-gallery.tsx`, clips in `public/videos`). Both share the rest of the page; `LuxuryHome({ version })` in `src/pages/Home.tsx` picks the hero.
`src/components/kochi-hero.tsx` + the `.hero-*` rules at the end of `index.css`: a full-screen photo of Sunrise Kochi at sunrise (reference supplied by the client: sky, then building, then the name KOCHI coming up slowly behind the building). The photo is two layers in `public/images/hero/`: `kochi-sky.webp` (sky with the building painted out) and `kochi-building.webp` (transparent cutout of the building, the left tower and the ground); the name sits between them. Timeline: dark lifts 0.1-2.7s, building rises from 0.9s, KOCHI from 2.1s over ~3s; `prefers-reduced-motion` shows the finished frame.
- The layers were made from the client's photo with macOS Vision plus hand-drawn polygons for the tower and ground. If the photo is replaced, redo both layers; the sky layer shows a faint building-shaped ghost only during the first seconds.
- `LuxuryFrame overlay` (used by Home only) makes the header transparent with white type and the white logo over the hero; it turns into the normal white bar after 24px of scroll (`data-tone` on the header, rules in `index.css`).
- The old headline block (label, three-line headline, "Care Beyond Cure.", two links) now sits in a white band right under the hero (an `h2`; the hero has a screen-reader `h1`). The drifting-photo hero (`hero-gallery.tsx`) was removed; its clips in `public/videos` are unused.
- The name KOCHI is translated per language (`t('Kochi')`); Malayalam uses Manjari at the same size.
