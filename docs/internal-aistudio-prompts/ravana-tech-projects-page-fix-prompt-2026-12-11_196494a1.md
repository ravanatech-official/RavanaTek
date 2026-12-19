# Ravana Tech — Projects Page Fix Prompt (FIX O)

**2026-12-11 ~04:58** — Shan screenshot එකෙන් පෙන්නුවා: `/projects` page එකේ (Conceptual Blueprints Archive) cards ටික පේන්නේ නැහැ. Filters + counter වැඩ කරනවා, ඒත් 3-card batch එක dark band එකක් යට හැංගිලා. Stat numbers උඩින් කැපිලා. මේ prompt එක ඒක 100% හදන්නේ.

## කොහොමද පාවිච්චි කරන්නේ

මේ prompt එක **ඒ AI Studio app එකටම** paste කරන්න (main fix prompt එක දැම්ම app එක). එතකොට projects page එක විතරක් හදනවා, අනිත් fixes වලට අත තියන්නේ නැහැ.

## 🤖 AI Studio එකට දාන්න prompt එක

```
Fix the PROJECTS page (/projects — "Conceptual Blueprints Archive") in this
AI Studio app. It is BROKEN right now — see the bug report below. Fix ONLY
the Projects page (projects.html, assets/js/gallery.js,
assets/js/projects-data.js, assets/js/archive-nav.js, styles.css rules used
by this page). Do NOT touch the homepage, services page, lead wiring, or any
other fix already applied (hero, meta, About, EDMS removal, brand colours
FIX N). Do NOT rebuild or redesign the page — same layout, same black-gold
brand, same 50 conceptual blueprints.

THE BUG (from a screenshot at desktop width ~1440px, page /projects):
- The header, stat cards, info bar, category filters and search all render.
  The filter tabs show correct counts: ALL CONCEPTS 50, DINING & BEVERAGE 11,
  LUXURY & FASHION 7, FITNESS & WELLNESS 7, CREATIVE & STUDIOS 9 (selected),
  LIFESTYLE & RETAIL 16. The counter reads "BATCH 01/03 // 9 BLUEPRINTS
  ARCHIVED". So gallery.js runs and the data loads.
- BUT the 3-card batch itself is NOT visible: only the top few pixels of the
  card thumbnails peek out above a solid dark band that covers the whole grid
  area. The cards cannot be seen or clicked. The pagination bar is not
  visible either. The footer ("© 2026 RAVANA TECH...") sits immediately below
  the dark band, as if the grid area had zero height.
- The stat numbers at the top ("50", "03", "100%") are HALF-CLIPPED at the
  top edge of the viewport — the content is taller than its container and is
  being cut off at the top AND the bottom.

YOUR JOB — reproduce it, find the exact cause in code, fix it:
1. Open /projects at 1440x900 in the preview. Inspect with DevTools: check
   whether #conceptual-gallery-grid actually contains 3 rendered card
   elements in the DOM, and what its computed height, overflow and position
   are. Check .archive-cards-viewport, #archive-viewport (.projects-screen),
   .archive-main-viewport (.l-main) and body.archive-screen-body.
2. Prime suspects (verify, do not guess): .l-main has a FIXED height
   (calc(100vh - header - footer)) with overflow:hidden, so content taller
   than the viewport is clipped; vertical centering (margin:auto) on the
   inner container clips the top (stat numbers) and bottom (cards) when
   content overflows; the modal backdrop / matrix canvas / watermark sitting
   ABOVE the grid (z-index) and covering it; the grid or its parent having
   zero/computed height; the pagination bar rendered but hidden under the
   same clip.
3. Fix the root cause, not the symptom. The required end state:
   - At 1440x900 the FULL batch of 3 cards is visible with NO page scroll
     (this page promises "zero-scroll inspection"): each card shows its full
     thumbnail, title, category and buttons, and every card is CLICKABLE.
   - The pagination bar is visible directly under the cards; Prev/Next and
     keyboard ← → change the batch; the counter updates (BATCH 01/03, 02/03...).
   - Stat cards fully visible — "50 TOTAL CONCEPTS", "03 PER SCREEN
     (ZERO SCROLL)", "100% INTERACTIVE PREVIEWS" — nothing clipped at the top.
   - Filters work with the exact counts above; selecting a filter re-renders
     its 3-card batches and resets to batch 01 (e.g. CREATIVE & STUDIOS = 9
     total = 3 batches).
   - Search filters the 50 concepts live by name, industry or keyword; the
     clear (X) button resets it.
   - Grid/list view toggle works (3-col bento grid AND list view).
   - Clicking a card opens the device-simulator modal (laptop/tablet/mobile
     frames, RELOAD / COPY URL / OPEN TAB / CLOSE, prev/next concept, ESC
     closes). The modal backdrop MUST be completely invisible when the modal
     is closed — it must NEVER cover the grid.
   - On shorter viewports (1366x768, 1280x720) and mobile (390x844): if the
     content cannot fit, the projects screen scrolls INTERNALLY
     (overflow-y:auto on the screen itself) — nothing clipped, nothing hidden
     behind any overlay, footer below the content, no horizontal scroll.
   - No element may sit above the cards: matrix canvas, watermark and modal
     backdrop must be behind the content or pointer-events:none when inactive.
   - Keep the black-gold brand: background pure black #000000, gold #D4AF37
     accents, Montserrat headings, Inter body. NO cyan/blue (#00BFFF).
   - Keep all 50 conceptual blueprints and the honest "conceptual" labelling.
     Do NOT invent, rename or remove any project. Do NOT change the 6
     services, lead wiring, or add any inline <script> (strict CSP).

VERIFICATION CHECKLIST (report each item pass/fail, with the viewport size):
1. 1440x900, ALL CONCEPTS: batch 01 shows exactly 3 cards, fully visible
   (thumbnail + title + category + buttons), all clickable, no page scroll,
   stat numbers not clipped, pagination bar visible.
2. Filter CREATIVE & STUDIOS: counter "9 BLUEPRINTS", 3 batches; batch 01/03
   shows 3 cards; Next → batch 02/03 shows the next 3; keyboard → works.
3. Search "bakery": only matching concepts shown; clear button restores all 50.
4. Grid/list toggle switches the layout; list view shows all filtered items.
5. Click a card: modal opens with the live demo in the device frame; device
   buttons switch laptop/tablet/mobile; ESC / CLOSE closes it; after closing,
   the grid is fully visible (backdrop gone).
6. 1366x768 and 390x844: no clipped content, no overlay covering cards,
   internal scroll works if needed, no horizontal scroll.
7. npm run build passes, no console errors, no failed network requests for
   projects-data.js / gallery.js / the 50 demo pages.
```

## 📦 Deploy කරන්න කලින්

Export zip එක deploy කරන්න කලින් **Muse ට upload කරන්න** — projects page එක හරිද කියලා check කරලා දෙන්නම්. නැත්තන් live වුණාම live site එකේ `/projects` check කරනවා.
