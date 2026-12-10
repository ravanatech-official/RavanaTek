# Ravana Tech — Hero එක හරියට හදන AI Studio Prompt

**2026-12-10 ~20:07** — Shan screenshot එකෙන් confirm කළා: live homepage එකේ hero එක තාම පරණ E-Commerce / AI Automation කතාව කියන්නේ. Services 6 පහළ simple ඒවා විදිහට තියෙද්දී hero එක උඩින් වෙන කතාවක් කියන එක තමයි ලොකුම conflict එක.

## මේ prompt එකෙන් හදන්නේ මොකද

- **FIX A — Hero එක:** title, eyebrow, subtext, buttons, founder caption, meta/OG/Twitter/JSON-LD — E-Commerce / online stores / AI automation වචන ඔක්කොම අයින් කරලා simple websites story එකට මාරු කරනවා.
- **FIX B — About section එක:** hero එකට යටින් තියෙන "SILICON VALLEY GRADE ARCHITECTURE" + "hardened cloud APIs, and AI workflow automation" කතාව simple story එකට මාරු කරනවා.
- **FIX C — EDMS demo section එක අයින් කරනවා:** "0-ERROR AUTOMATED DATA INGESTION ENGINE" / Agent Alpha/Beta/Gamma/Delta demo එක — මේක document-control product demo එකක්, web-design service එකක් නෙවෙයි. Hero එක විතරක් හැදුවොත් මේ section එක පහළින් තාම පරණ කතාව කියනවා.
- **FIX D — Founder section එක:** "SENIOR DOCUMENT CONTROLLER & AUTOMATION SPECIALIST" + EDMS claims ටික අයින් කරලා, two-track story එකට ලියනවා — අවුරුදු 20ක operations/document-control experience + Founder, Ravana Tech (websites හදන්නේ 2025 ඉඳන්).

**Dropdowns ටික මේ prompt එකේ නැහැ** — hero එක විතරයි (ඒකට අදාළ About/EDMS/Founder ටිකත් එක්ක). Dropdowns ඕන නම් කලින් තිබුණ follow-up prompt එකේ FIX B එක පාවිච්චි කරන්න.

**Hero එක විතරක් ඕන නම්** FIX C සහ FIX D දෙක prompt එකෙන් delete කරලා දාන්න.

## 🤖 AI Studio එකට දාන්න prompt එක

මේක copy-paste කරලා AI Studio එකට දාන්න — current live code එක (commit 9a6c0ec) එක්ක:

```
Fix the HERO of the CURRENT live Ravana Tech site at https://ravanatek.web.app/ — base it
on the current live version (the 6-services version, commit 9a6c0ec). Do NOT rebuild from
the old deck and do NOT redesign the page. The hero and the story directly under it must
say the same simple story as the Services section below. Four fixes:

FIX A — Hero (title, eyebrow, subtext, buttons, founder caption, metadata):
- Page <title>: "RAVANA TECH — Simple, Fast Business Websites".
- Meta description, OG tags, Twitter tags and JSON-LD: remove "E-Commerce",
  "e-commerce stores", "online stores", "AI Studio", "AI automation", "AI workflow
  automation". New meta description: "Ravana Tech builds simple, fast business
  websites, landing pages, portfolio sites, redesigns and menu/catalogue sites —
  with direct WhatsApp enquiries."
- Hero eyebrow (currently "HIGH-CONVERSION WEB SYSTEMS · E-COMMERCE · AI AUTOMATION"):
  "SIMPLE, FAST BUSINESS WEBSITES".
- Big headline stays "RAVANA TECH".
- Hero subtext (currently "Sub-second websites, global online stores, and AI automation
  systems engineered for ambitious brands — shipped in 14–21 days with 100% source code
  ownership."): "Simple, fast, professional websites for small businesses — business
  websites, landing pages, portfolio sites, redesigns and menu/catalogue sites,
  shipped in 7–10 days with 100% source code ownership."
- Buttons: "GET FREE WEBSITE BLUEPRINT" (opens the free blueprint form) and
  "START YOUR PROJECT" (WhatsApp, wa.me/94788470610).
- Founder photo caption: "SHANTHAPRIYA SILVA" / "FOUNDER, RAVANA TECH"
  (currently "DIGITAL SOLUTIONS CREATOR").
- Keep the hero design exactly as it is now: dark background, colours, fonts, nav,
  founder photo and layout. Only the words change.

FIX B — About section directly under the hero:
- Eyebrow (currently "SILICON VALLEY GRADE ARCHITECTURE · GLOBAL DELIVERY"):
  "SIMPLE, FAST, PROFESSIONAL WEBSITES".
- Body (currently "Led by Principal Solutions Architect Shanthapriya Silva, Ravana Tech
  partners with startups and growth teams across the US, UK, UAE, and APAC to ship
  conversion-engineered web systems, hardened cloud APIs, and AI workflow
  automation—without agency bloat."): "Led by Founder Shanthapriya Silva, Ravana Tech
  builds simple, fast, professional websites for small businesses in Sri Lanka —
  business websites, landing pages, portfolio sites, redesigns, care plans and
  menu/catalogue sites, with direct WhatsApp enquiries."
- Keep "50+ Conceptual Blueprints", "100% source code & IP ownership" and "30-day
  warranty" unchanged.

FIX C — Remove the EDMS / AI-agent demo section entirely:
- Delete the whole "0-ERROR AUTOMATED DATA INGESTION ENGINE" section, including the
  document table, the pipeline steps, and the AGENT ALPHA // SENTINEL, AGENT BETA //
  COGNITIVE, AGENT GAMMA // AUDITOR, AGENT DELTA // DISPATCHER blocks and their
  terminal/log lines. It is a document-control product demo, not a web-design service,
  and it contradicts the hero story. Remove its JS/CSS if nothing else uses them.
- Do NOT delete the Services, Projects, FAQ, blueprint form or Contact sections.

FIX D — Rewrite the Founder section on the homepage:
- Title (currently "SENIOR DOCUMENT CONTROLLER & AUTOMATION SPECIALIST"): "FOUNDER,
  RAVANA TECH — OPERATIONS & DOCUMENT CONTROL PROFESSIONAL".
- Body: "Operations and document-control professional with about 20 years of hands-on
  experience in data entry, document control, logistics and administration. Founder
  of Ravana Tech (2025), building simple, fast, professional websites for small
  businesses. 10+ years Microsoft Office experience."
- Remove all EDMS / AI-automation product claims from this section: no "100% revision
  accuracy", no "transmittal turnaround by over 80%", no "75+ WPM / 10,000+ KPH", no
  "5,000+ engineering drawings", no "99.98% verified accuracy", no "ISO 9001 EDMS",
  no "Gemini & Claude" tooling claims.
- Keep the founder photo, Education & Certifications as they are.

DO NOT CHANGE:
- The 6 services, their exact order, their prices (Business From $590, Landing From
  $390, Portfolio Ask us for a quote, Redesign From $490, Care From $49 USD/month,
  Menu/Catalogue Ask us for a quote), the written-estimate line, or any WhatsApp link
  (wa.me/94788470610).
- The lead-magnet / Firebase wiring (firebase-init.js, contact-form.js,
  lead-magnet.js) and the form fields. Do not touch the backend.
- The blueprint form's budget-range options ($390–$950, $950–$2,500) are budget
  ranges, NOT service prices — keep them as they are.
- Contact details: info.ravanatech@gmail.com, +94 78 847 0610, 6A, U.L.L. Perera
  Mawatha, Ja-Ela, Sri Lanka 11350.
- Do NOT add any inline <script> — the live site's strict CSP blocks inline scripts.
  External JS files only. Bump styles.css version if CSS changes.

VERIFICATION CHECKLIST (report each item pass/fail):
1. Zero "e-commerce" / "E-Commerce" / "online store" / "AI automation" / "AI Studio" /
   "EDMS" / "Agent Alpha" / "Sentinel" / "0-error" in the hero, <title>, meta
   description, OG/Twitter tags, JSON-LD, About section and Founder section.
2. Hero eyebrow reads exactly "SIMPLE, FAST BUSINESS WEBSITES"; subtext mentions
   small businesses and 7–10 days; buttons read "GET FREE WEBSITE BLUEPRINT" and
   "START YOUR PROJECT"; founder caption reads "FOUNDER, RAVANA TECH".
3. Exactly 6 services, in exact order, prices exactly as above; written-estimate
   line present; all WhatsApp links wa.me/94788470610.
4. EDMS demo section fully gone (no agent blocks, no ingestion table, no terminal
   log lines).
5. Contact email, Ja-Ela address and +94 78 847 0610 unchanged.
6. "50+ Conceptual Blueprints" unchanged.
7. npm run build passes, no console errors, mobile single-column, no horizontal scroll.
```

## 📦 Deploy කරන්න කලින් — වැදගත්

AI Studio එකෙන් එන **zip එක මෙතන upload කරපන්** — deploy කරන්න කලින් මම check කරනවා: hero එක හරිද, e-commerce/EDMS වචන නැද්ද, inline script තියෙනවද, services 6 හරිද කියලා. ඊට පස්සේ විතරක් deploy කරන්න.

Deploy command (hosting-only, Cloud Shell එකෙන්):

```bash
gh workflow run firebase-hosting.yml --repo ravanatech-official/RavanaTek --ref main -f hosting_only=true
```

## ⚠️ මතක් කිරීම — lead form එක තාම හරි නැහැ

මේ hero fix එකෙන් **lead form hang වෙන අවුල හරි යන්නේ නැහැ**. Test Lead 2 සහ Test Lead 3 තාම confirm වෙලා නැහැ — Firestore `ravanatek-db/inquiries` එකයි Google Sheet එකයි check කරන්න. Outreach වලදී කවුරුවත් form එකට යවන්න එපා — **හැමෝම WhatsApp එකටම යවන්න**.
