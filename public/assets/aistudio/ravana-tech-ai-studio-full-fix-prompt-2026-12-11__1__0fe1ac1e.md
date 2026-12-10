# Ravana Tech — AI Studio Full Fix Prompt (ALL 30+ fixes)

**2026-12-11 ~01:06** — Shan ගේ plan එක: මේ prompt එක AI Studio එකට දාලා, export copy එක Google Cloud Shell එකෙන් deploy කරනවා. Live වුණාම export zip එක Muse ට upload කරලා repo එක sync කරනවා.

**UPDATE 2026-12-11 ~02:00 — FIX N එකතු කළා:** Brand colours/background/fonts — කළු + රන්වන් (logo එකෙන් මැනපු hex values); heading font Orbitron → Montserrat; body Inter එහෙමම. Live site එකේ තියෙන්නේ cyan/blue (#00BFFF) — ඒක brand එකට ගැලපෙන්නේ නැහැ.

## කොහොමද පාවිච්චි කරන්නේ

1. **මුලින් logo එක upload කරන්න:** මේ message එකත් එක්ක එන gold "R" logo PNG එක AI Studio එකට upload කරන්න (official logo එක).
2. **පහළ prompt එක copy-paste කරන්න** AI Studio එකේ RavanaTek app එකට.
3. AI Studio එක හදලා ඉවර වුණාම **export zip එක deploy කරන්න කලින් Muse ට upload කරන්න** — check කරලා දෙන්නම්. (Deploy කරලා ආයෙත් එන්නත් පුළුවන්, එතකොට live site එක check කරනවා.)
4. **AI Studio එකෙන් GitHub එකට push කරන්න එපා** — ඒකෙන් GitHub repo එකේ තියෙන fix batch එක (commit b3c694a) overwrite වෙයි.

## 🤖 AI Studio එකට දාන්න prompt එක

```
Apply ALL of the fixes below to the CURRENT Ravana Tech app in this AI Studio
project (imported from GitHub repo ravanatech-official/RavanaTek — the old live
code, commit 9a6c0ec). Do NOT rebuild the site, do NOT redesign the page, do NOT
convert it to a React app. Edit the existing static files (root index.html,
services.html, projects.html, server.js, server.ts, assets/js/*, firebase.json)
in place, keeping the file structure, layout and the deck navigation exactly
as they are. The words change per FIX A–M, and the colours + heading font
change per FIX N.

CANONICAL FACTS — these win over anything else in the code. If any existing
text conflicts with these, replace it:
- Business: Ravana Tech. Founder: Shanthapriya Silva — "Founder, Ravana Tech",
  2025–Present. Web building since 2025. About 20 years operations / document
  control experience, 10+ years Microsoft Office experience.
- Email: info.ravanatech@gmail.com. Phone/WhatsApp: +94 78 847 0610
  (wa.me/94788470610). NEVER use +94 78 847 0616 or 072 638 7050 anywhere.
- Address: 6A, U.L.L. Perera Mawatha, Ja-Ela, Sri Lanka 11350.
- Tagline: "Simple, Fast, Professional Websites".
- The 6 services, in this exact order, with these exact prices:
  1. Business Website — From $590
  2. Landing Page — From $390
  3. Portfolio Website — Ask us for a quote
  4. Website Redesign — From $490
  5. Website Care & Updates — From $49/month
  6. Menu / Catalogue Website — Ask us for a quote
  Final price is a written estimate after checking the requirement on WhatsApp.
- All portfolio projects are CONCEPTUAL / DEMO work built by Shanthapriya
  himself. There are NO real client projects yet. Never invent clients,
  testimonials, metrics, percentages or achievements.
- Delivery window: 7–10 days everywhere. Do NOT claim a 30-day warranty or
  milestone schedules — those are unconfirmed, delete them wherever they appear.
- Official logo: the uploaded gold "R" on black. Use it as the site logo in the
  header and as the favicon (all sizes). Do NOT use any other logo.
- Brand colours (measured from the official logo): background pure black
  #000000; gold gradient deep #B8912F → mid #D4AF37 (primary gold) → light
  #F2D675; warm white text #F7F3E8. NO cyan or blue anywhere — the current
  cyan (#00BFFF) is the old "cyber/AI" look, not the brand.
- Brand fonts: headings "Montserrat" 700/800; body "Inter"; small mono labels
  "Share Tech Mono" in gold.
- Socials: Instagram https://instagram.com/ravanatechofficial (NO hyphen),
  X https://x.com/ravanatec (@ravanatec), YouTube @RavanaTechOfficial,
  Facebook @RavanaTechOfficial, TikTok @ravanatecofficial,
  Threads @ravanatechofficial, LinkedIn linkedin.com/in/plaasssilvaofficial.

FIX A — Page metadata (index.html):
- <title>: "RAVANA TECH — Simple, Fast, Professional Websites | Shanthapriya Silva"
- Meta description: "Ravana Tech — Shanthapriya Silva builds simple, fast,
  professional websites for small businesses. Business websites from $590,
  landing pages from $390. Get a free website blueprint and a written USD
  estimate on WhatsApp."
- Keywords: "Ravana Tech, Shanthapriya Silva, web development Sri Lanka, web
  design, business website, landing page, portfolio website, website redesign,
  website care, menu website, website blueprint"
- OG title: "RAVANA TECH | Simple, Fast, Professional Websites". OG description:
  "Simple, fast, professional websites for small businesses — designed by
  Shanthapriya Silva. Business websites from $590, landing pages from $390. Get
  your free website blueprint." OG image alt: "RAVANA TECH — Simple, Fast,
  Professional Websites banner".
- Twitter title/description/image alt: same replacements as OG.
- JSON-LD Organization description: "Ravana Tech is a web design studio founded
  by Shanthapriya Silva. We build simple, fast, professional websites for small
  businesses worldwide — business websites, landing pages, portfolio websites,
  website redesigns, website care and updates, and menu or catalogue websites."
- JSON-LD knowsAbout: ["Web Development", "Web Design", "Business Websites",
  "Landing Pages", "Portfolio Websites", "Website Redesign",
  "Website Care & Updates", "Menu & Catalogue Websites"]
- JSON-LD sameAs: fix Instagram to https://instagram.com/ravanatechofficial
  and ADD https://x.com/ravanatec.
- JSON-LD Person jobTitle: "Founder, Ravana Tech".
- JSON-LD WebPage name: "RAVANA TECH — Simple, Fast, Professional Websites";
  description: "Simple, fast, professional websites for small businesses,
  built by Shanthapriya Silva."
- Deck data-title attributes: home "RAVANA TECH | Simple, Fast, Professional
  Websites"; about "ABOUT // RAVANA TECH | Simple, Fast, Professional
  Websites"; projects "PROJECTS // RAVANA TECH | Simple, Fast, Professional
  Websites".
- FAQ Q2: question "Do you build websites for international clients, and do I
  own the code?" — answer "Yes. Ravana Tech builds websites for clients in Sri
  Lanka and internationally, with 100% source code and intellectual property
  transfer." (No warranty, no milestone claims.)
- Delete the JSON-LD WebSite SearchAction potentialAction block (the site has
  no ?search= URL handling).

FIX B — Hero:
- Eyebrow (currently "HIGH-CONVERSION WEB SYSTEMS · E-COMMERCE · AI
  AUTOMATION"): "SIMPLE · FAST · PROFESSIONAL WEBSITES"
- Subtext: "Simple, fast, professional websites for small businesses — designed
  and built by Shanthapriya Silva, Founder of Ravana Tech. Get a free website
  blueprint and a written USD estimate on WhatsApp."
- Buttons: "GET FREE WEBSITE BLUEPRINT" (opens the free blueprint form) and
  "START YOUR PROJECT" (WhatsApp wa.me/94788470610).
- Founder photo caption: "SHANTHAPRIYA SILVA" / "FOUNDER, RAVANA TECH".
- Keep the hero layout, nav, founder photo and structure exactly as they are
  — colours and heading font change per FIX N. Only the words change, plus
  the FIX N recolour.

FIX C — About section:
- Headline (currently "SILICON VALLEY GRADE ARCHITECTURE · GLOBAL DELIVERY"):
  "SIMPLE, FAST, PROFESSIONAL WEBSITES FOR SMALL BUSINESSES"
- Body: "Founded by Shanthapriya Silva, Ravana Tech builds simple, fast,
  professional websites for small businesses in Sri Lanka and around the world.
  Shanthapriya brings about 20 years of operations and document control
  experience and 10+ years of Microsoft Office expertise to every project —
  organised, precise, and delivered on time."
- Verify the About stat cards: keep "50+ Conceptual Blueprints" and "100%
  source code & IP ownership"; DELETE any "30-day warranty" claim.

FIX D — DELETE the entire AI Lab / EDMS section:
- Delete the whole #ai-lab section (TAB 1 AI Document Controller Simulator,
  TAB 2 0-Error Batch Data Pipeline, TAB 3 Autonomous AI Agent Swarm, TAB 4
  Tech & AI Stack Radar, TAB 5 ATS-Optimized CV & Cover Letter Station) —
  including the document table, Agent Alpha/Beta/Gamma/Delta blocks, terminal
  log lines, the live editable CV form (#real-cv-form) and the "EDIT REAL CV"
  banner. It is a document-control product demo, not a web-design service.
- Also delete: the hidden AI Lab nav entry, the commented-out hero button
  ("AI & AUTOMATION LAB"), the /ai-lab rewrite in firebase.json, the
  POST /api/document-sim endpoint in server.js AND in server.ts, and the lab/tab
  logic in root main.js — keeping the deck navigation and matrix-rain code
  intact. Renumber/repair the deck navigation so no dead link remains.
- Do NOT replace it with another demo section. Do NOT delete the Services,
  Projects, FAQ, blueprint form or Contact sections.

FIX E — Contact form + blueprint dropdowns (must match the 6 services):
- Contact-form service dropdown: Business Website; Landing Page; Portfolio
  Website; Website Redesign; Website Care & Updates; Menu / Catalogue
  Website; General Web Consultation. (Default first: Business Website.)
- Blueprint modal "SOLUTION TRACK" select: business "Business Website";
  landing "Landing Page"; portfolio "Portfolio Website"; redesign "Website
  Redesign"; care "Website Care & Updates"; menu "Menu / Catalogue Website".
  Update any data-open-blueprint references to match the new keys.

FIX F — Blueprint models (assets/js/lead-magnet.js SOLUTION_MODELS):
- Rebuild to exactly six models: Business Website ($590–$1,200); Landing Page
  ($390–$750); Portfolio Website ("Ask us for a quote" — no invented range);
  Website Redesign ($490–$1,100); Website Care & Updates ("From $49/month");
  Menu / Catalogue Website ("Ask us for a quote").
- Delete the ecommerce / SaaS web app / AI automation models entirely, remove
  any Stripe / stock-sync / Gemini / OCR / EDMS stack lines, and DELETE any
  invented conversion or performance percentages — do not rewrite them.
- Delivery: "DELIVERY SPRINT 7–10 Days" everywhere (hero must also say 7–10
  days, not 14–21).
- Bottleneck option "Need international Silicon Valley credibility" →
  "Need a professional website that builds trust". "Launching a fast V1 product
  with clean code" → "Launching a new business website quickly".

FIX G — Name everything "Free Website Blueprint":
- Hero button: "GET FREE WEBSITE BLUEPRINT". Modal title: "FREE WEBSITE
  BLUEPRINT". Modal button: "UNLOCK MY FREE WEBSITE BLUEPRINT". Services CTA:
  "GET YOUR FREE WEBSITE BLUEPRINT IN 60 SECONDS". FAQ Q3: "60-second free
  website blueprint diagnostic". No "Architecture Audit" anywhere.

FIX H — Remove unsubstantiated time promises:
- Contact intro: "…submit the form below and we'll reply with a written
  estimate on WhatsApp." Change "Chat with an engineer directly" to
  "Chat with Shanthapriya directly".
- Blueprint modal: "Enter your name and work email to generate your
  downloadable website blueprint and receive a written USD estimate on
  WhatsApp." (No "within 60 minutes".)

FIX I — Social handles (all three pages):
- Instagram everywhere → https://instagram.com/ravanatechofficial.
- Twitter/X tags (twitter:site, twitter:creator) everywhere → @ravanatec.

FIX J — services.html + README:
- services.html JSON-LD Service name: "Ravana Tech Web Design Services".
- README.md: subtitle "### Simple, Fast, Professional Websites"; "We build
  simple, fast, professional websites for small businesses."; Core Systems
  list → the 6 canonical services (delete AI / Automation / IT Consulting
  items); "free website blueprint"; YouTube link @ravanatechofficial;
  review/remove the public Google Meet link.

FIX K — Clean-up:
- projects.html version bumps: styles.css?v=2.8.0 → v=2.8.2;
  projects-data.js and gallery.js v=2.5.0 → v=2.6.0. Bump the ?v= on any JS
  file changed by this fix (7-day JS cache).
- Dead code: remove assets/js/main.js from the build allowlist in
  scripts/build-public.mjs (or delete the file); remove assets/css/styles.css
  from the build / delete it; delete the root firebase-init.js stub.
- Duplicate images: keep ONE of each — Avatar1.jpg, ravana.webp,
  image_01_1791448896391.jpg, ravana_banner_1791448914226.jpg — and delete
  "Avatar 1.jpg", "Ravana.webp", "about.jpg", "ravana_banner_opt.jpg".
  Rename "image 01.jpg" (space in filename). Delete perfil.png if unused.
- sitemap.xml: update lastmod on all URLs to 2026-12-11.
- package.json: name → "ravana-tech". Do NOT add a LICENSE file (separate
  decision).

FIX L — Lead-form timeout (P2 — the form hang bug):
- Add a REAL 10-second per-leg timeout (AbortController + Promise.race) to
  the Firestore addDoc call and the Google Sheet fetch in
  assets/js/firebase-init.js, and to each leg of persistBlueprintLead in
  assets/js/lead-magnet.js. On timeout, move to the next fallback
  (Firestore → Sheet → POST /api/inquiry). Show success ONLY when a leg
  confirms a write. On all-leg failure show the error + WhatsApp fallback.
  Add a "still waiting" slow-notice to the blueprint modal (like the contact
  form's 10-second notice). Do NOT add auto-retry (it would create
  duplicates). Do not change the lead schema, collection (ravanatek-db /
  inquiries) or the WhatsApp/email/copy fallbacks.

FIX M — React src/ copy (same story in the AI Studio preview):
- src/App.tsx: phone +94 78 847 0616 → +94 78 847 0610; "Lead Document
  Controller & Automation Architect, 2024–Present" → "Founder, Ravana Tech,
  2025–Present"; portfolio URL …/ai-lab → https://ravanatek.web.app.
- src/components/screens/HomeScreen.tsx hero: same eyebrow, subtext and
  buttons as FIX B. metadata.json name/description: same as FIX A.
- Do NOT delete src/ — it is needed for the AI Studio preview.

FIX N — Brand colours, background & typography (the site must look like the brand):
- The brand is BLACK + GOLD (from the official gold "R" logo). The current
  site is dark-blue + CYAN (#00BFFF, #18C8FF, #0073B8) — that is the OLD
  "cyber/AI" look and must go. Replace EVERY cyan/blue accent in the whole
  site with gold.
- Brand palette (measured from the official logo):
  - Background: pure black #000000 (cards/panels: #0D0B08 or #111111, never blue-black)
  - Gold gradient: deep #B8912F → mid #D4AF37 (primary gold) → light #F2D675
  - Gold text/accent: #D4AF37; bright gold highlights #F2D675; deep gold #A67C00
  - Text: warm white #F7F3E8 (headings), soft #D8D2C0 (body), dim #9A937F
  - Borders/glows: rgba(212, 175, 55, 0.35) borders, rgba(212, 175, 55, 0.45) glows
- In root styles.css, rewrite the :root variables: --rt-bg #000000,
  --rt-bg-2 #0D0B08, glass/card backgrounds in warm black, the cyan variables
  → gold #D4AF37 (rename them to --rt-gold / --rt-gold-bright or keep the
  names but change the values — either way, NO cyan/blue value may remain),
  --rt-text #F7F3E8, --rt-text-soft #D8D2C0, --rt-text-dim #9A937F.
  Replace ALL hardcoded cyan/blue hex and rgba(0, 191, 255, …) values in
  styles.css, services.html, projects.html, index.html and assets/js/*
  (including the matrix-rain canvas colour, selection colour, focus rings,
  scrollbars, buttons, links, badges, section-title underlines and glows).
  Body background gradients: warm black with a soft gold radial glow at the
  top — no blue gradients.
- Typography: body font stays "Inter" (already clean and on-brand). Headings
  change from "Orbitron" (sci-fi font — fits the old AI story, not the brand)
  to "Montserrat" weight 700/800 with the same letter-spacing. Small mono
  labels may keep "Share Tech Mono" but in gold, not cyan. Load Montserrat
  from Google Fonts the same way Orbitron is loaded now; remove the Orbitron
  import if nothing uses it.
- Logo/watermark images: the site header logo and the faint background
  watermark must be the uploaded gold "R" logo. If any logo/watermark image
  is cyan/teal or the old owl logo, replace it with the gold R.
- Keep the layout, the deck navigation, the matrix-rain effect (recoloured
  gold, subtle) and the overall structure exactly as they are — only colours
  and the heading font change. The site must still feel premium and
  professional, not flashy: gold is the accent, black is the base.

DO NOT CHANGE:
- The 6 services, their exact order, their prices, the written-estimate line,
  or any WhatsApp link (wa.me/94788470610).
- The lead-magnet / Firebase wiring (firebase-init.js, contact-form.js,
  lead-magnet.js) and the form fields — except the FIX L timeouts.
- Contact details: info.ravanatech@gmail.com, +94 78 847 0610,
  6A, U.L.L. Perera Mawatha, Ja-Ela, Sri Lanka 11350.
- Do NOT add any inline <script> — the live site's strict CSP blocks inline
  scripts. External JS files only.
- Do NOT invent clients, testimonials, prices, metrics or achievements.
- Do NOT use the names Lanka Nest, NextGen Business Suite or Ravana Cloud
  Platform — they do not exist in this code.

VERIFICATION CHECKLIST (report each item pass/fail):
1. Zero "e-commerce" / "E-Commerce" / "online store" / "AI automation" /
   "AI Studio" / "EDMS" / "Agent Alpha" / "Sentinel" / "0-error" / "99.98%" /
   "0616" / "072 638 7050" in index.html, services.html, projects.html, meta,
   OG/Twitter, JSON-LD, About and Founder sections.
2. Hero eyebrow exactly "SIMPLE · FAST · PROFESSIONAL WEBSITES"; subtext
   mentions small businesses and 7–10 days; buttons "GET FREE WEBSITE
   BLUEPRINT" and "START YOUR PROJECT"; founder caption "FOUNDER, RAVANA TECH".
3. AI Lab / EDMS section fully gone (no agent blocks, no ingestion table, no
   terminal lines, no editable CV form, no /ai-lab route, no /api/document-sim
   in server.js or server.ts); deck navigation still works, no dead links.
4. Exactly 6 services, exact order, exact prices; written-estimate line
   present; all WhatsApp links wa.me/94788470610.
5. Contact-form + blueprint dropdowns list only the 6 services (+ General Web
   Consultation on the contact form); blueprint models are the 6 services.
6. Contact email, Ja-Ela address and +94 78 847 0610 unchanged everywhere,
   including src/App.tsx.
7. "50+ Conceptual Blueprints" unchanged; no 30-day warranty anywhere.
8. npm run build passes, no console errors, mobile single-column, no
   horizontal scroll, no inline <script> added.
9. Zero cyan/blue (#00BFFF, #18C8FF, #0073B8, #004B78, rgba(0, 191, 255, …),
   "Orbitron") anywhere in CSS/JS/HTML; background pure black #000000;
   gold #D4AF37 is the only accent colour.
10. Headings render in Montserrat 700/800; body in Inter; header logo and
    watermark are the gold "R".
```

## 📦 Cloud Shell එකෙන් Deploy කරන විදිහ (export zip එකෙන්)

Cloud Shell එකට zip එක upload කරලා:

```bash
unzip RavanaTek-export.zip -d ravanatek-deploy
cd ravanatek-deploy
npm ci --ignore-scripts --no-audit --no-fund
npm run build
firebase deploy --only hosting:ravanatek --project ravanatek
```

- `firebase` command එක නැත්තන් මුලින්: `npm install -g firebase-tools`
- Cloud Shell එකේ ඉන්නේ `info.ravanatech@gmail.com` account එකෙන් කියලා බලන්න.
- මේකෙන් site එක විතරයි deploy වෙන්නේ (hosting-only). Backend එක පස්සේ auto-deploy එකෙන් අලුත් වෙනවා.

## 🔙 Live වුණාම Muse ට ගේන්න ඕන දේවල්

1. **Export zip එක upload කරන්න** — repo එක live site එකට sync කරන්න (GitHub එකේ තියෙන b3c694a fix batch එකයි AI Studio export එකයි වෙනස් නිසා, එක source එකක් විදිහට තියාගන්න ඕන).
2. එතකොට Muse විසින් test fix එක (test file + server.ts) repo එකට දාලා CI එක green කරනවා.
3. ඊටපස්සේ අනිත් aligning ටික (LinkedIn, Threads, X, GitHub org, banners) කරමු.

## ⚠️ මතක් කිරීම්

- Test Leads 2 සහ 3 තාම confirm වෙලා නැහැ — resubmit කරන්න එපා.
- Outreach වලදී හැමෝම WhatsApp එකටම යවන්න — form එක හරියට වැඩ කරනවා කියලා confirm වෙනකල්.
- AI Studio එකෙන් GitHub එකට push කරන්න එපා.
