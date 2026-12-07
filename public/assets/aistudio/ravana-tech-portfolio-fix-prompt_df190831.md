# Ravana Tech Portfolio Fix Prompt — Google AI Studio එකට දෙන සම්පූර්ණ prompt එක

මේකේ තියෙන්නේ ravanatek.web.app portfolio එකේ ඉතිරි වෙලා තියෙන fixes ඔක්කොම එකම prompt එකකට දාලා. Google AI Studio එකට මේ prompt එක දුන්නම, portfolio එකේ විස්තර Ravana Tech එකේ අනික් හැම තැනකම (Facebook Page, LinkedIn, WhatsApp Business) තියෙන විස්තර එක්ක 100% match වෙන්න හදන්න කියලා ඒකට පැහැදිලිව කියලා තියෙනවා.

## භාවිතා කරන හැටි

1. Google AI Studio එකේ portfolio project එක open කරන්න. Project එක AI Studio එකේ නැත්නම්, මුලින්ම GitHub repo එකේ (ravanatech-official/RavanaTek) code එක import කරන්න.
2. පහළ තියෙන prompt block එක සම්පූර්ණයෙන්ම copy කරන්න — මුල ඉඳන් අග වෙනකල්, මොකුත් අඩු නොකර.
3. AI Studio chat එකට paste කරලා send කරන්න.
4. AI Studio එක වැඩේ ඉවර කරලා දෙන report එක බලන්න. ඒ report එකේ හැම file එකක්ම, හැම replacement එකක්ම ලියලා තියෙන්න ඕන. මොකක් හරි string එකක් හමු වුණේ නැහැ කියලා තියෙනවා නම්, ඒක හරි — ඒ item එක skip වෙනවා, අලුතෙන් හදලා දාන්නේ නැහැ.
5. හදපු code එක GitHub repo එකට export / commit කරන්න.
6. කලින් deploy කරපු විදිහටම deploy කරන්න. Deploy settings වෙනස් කරන්න එපා.
7. Live site එක (ravanatek.web.app) open කරලා, මේ document එකේ අග තියෙන checklist එකෙන් එකින් එක verify කරන්න.

Prompt එක English වලින් ලියලා තියෙන්නේ හිතලාමයි — code එකේ තියෙන strings ඔක්කොම English, AI Studio එකට English වලින් කිව්වම find/replace ටික හරියටම කරනවා. Copy කරද්දී prompt එකේ වචනයක්වත් වෙනස් කරන්න එපා.

## Copy කරන සම්පූර්ණ prompt එක

```
You are editing the existing Ravana Tech portfolio project (live site: https://ravanatek.web.app, GitHub repo: ravanatech-official/RavanaTek).

Apply ONLY the fixes listed below. This is a consistency fix, not a redesign.

STRICT RULES
- Do not redesign anything. Do not change layout, colours, styling, images, page structure, or functionality.
- Do not rename, move, add, or delete files. Do not add new pages or new sections.
- Do not change dependencies, build settings, Firebase settings, or deploy configuration.
- Do not reformat whole files. Change only the exact strings named below, in place.
- If a string listed below is not found, skip that item and report it as "not found". Never invent a replacement location for it.
- When you finish, the project must still build successfully with its existing build command.

CANONICAL FACTS — every page, file, and field must match these exactly
- Business name: Ravana Tech
- Founder: Shanthapriya Silva
- Website: https://ravanatek.web.app
- Business email (the ONLY email): info.ravanatech@gmail.com
- Phone / WhatsApp (the ONLY phone number): +94 78 847 0610
- WhatsApp link: https://wa.me/94788470610
- Call link: tel:+94788470610
- Location (display form): Ja-Ela, Colombo, Sri Lanka
- Full address: 6A, U.L.L. Perera Mawatha, Ja-Ela, Sri Lanka 11350
- Facebook Page: https://www.facebook.com/RavanaTechOfficial
- LinkedIn: https://linkedin.com/in/plaasssilvaofficial
- Opening hours, where hours are shown: Monday–Saturday 09:00–18:00, Sunday Closed
- Portfolio projects: Lanka Nest Booking, NextGen Business Suite, Ravana Cloud Platform

FIX 1 — EMAIL (most important)
Replace EVERY occurrence of:
  hello.ravanatech@gmail.com
with:
  info.ravanatech@gmail.com

Search the whole project, including visible text, mailto: links, JSON-LD structured data, JavaScript/TypeScript config objects, and form placeholders. Known locations include:
- index.html (JSON-LD contactPoint email, contact email button and its mailto:, footer/CV-section email, email input placeholder)
- main.js (profile/contact data object)
- privacy.html (mailto: link and link text)
- security.html (both email mentions)
- data-policy.html (email inside the data-removal paragraph)
- README.md (Direct Email line, including its mailto:)
- assets/js/lead-magnet.js (WhatsApp reply line)
- src/App.tsx (default profile email)
- src/components/screens/ContactScreen.tsx (email text and its mailto:)

Also check terms.html, services.html, projects.html, and every other source file — the list above is not a limit.
Done when: a whole-project search for "hello.ravanatech" returns 0 results.

FIX 2 — FACEBOOK LINK
Replace:
  https://www.facebook.com/ravanatech-official
and:
  https://facebook.com/ravanatech-official
with:
  https://www.facebook.com/RavanaTechOfficial

Known locations: index.html (JSON-LD "sameAs", home social icon, contact social pill) and src/components/screens/HomeScreen.tsx (Facebook social link).
WARNING: change the Facebook link ONLY. These links are correct and must NOT be changed:
- https://github.com/ravanatech-official
- https://instagram.com/ravanatech-official
- https://youtube.com/@ravanatech-official
Done when: a whole-project search for "facebook.com/ravanatech-official" returns 0 results, and the GitHub, Instagram, and YouTube links are untouched.

FIX 3 — LOCATION
Wherever the business location is shown as:
  Colombo, Sri Lanka
replace it with:
  Ja-Ela, Colombo, Sri Lanka

Known location: src/components/screens/ContactScreen.tsx — "Colombo, Sri Lanka // Worldwide Remote Engagements" becomes "Ja-Ela, Colombo, Sri Lanka // Worldwide Remote Engagements" (keep the part after the location exactly as it is).
Also check index.html and any meta, schema, footer, or contact text for the same string.
Where a field already holds a full postal address for Ravana Tech, use exactly: 6A, U.L.L. Perera Mawatha, Ja-Ela, Sri Lanka 11350.
Do NOT change the word "Colombo" when it is part of unrelated content, such as a sample client name or demo record (for example "Ceylon Electrics Colombo"). This fix is only about Ravana Tech's own location.
Done when: Ravana Tech's own location reads "Ja-Ela, Colombo, Sri Lanka" everywhere it appears.

FIX 4 — EXPERIENCE WORDING (only if found)
If the text "10+ Years Experience" — or any "10+ Years" claim about Shanthapriya Silva / Ravana Tech — exists anywhere in the project, replace it with exactly:
  20 Years Professional Experience | Building Web Systems Since 2025
Reason: the 20 years are professional experience in data entry, document controlling, and operations/admin work. Web systems have been built since 2025. The wording must never claim 10+ years of web development.
If this text is not found anywhere, skip this fix and report "not found". Do not add a new banner or section for it.

FIX 5 — PHONE NUMBER AUDIT
The only phone number that may appear as Ravana Tech's business contact is +94 78 847 0610 (links: https://wa.me/94788470610 and tel:+94788470610).
If any of these appear as a business contact anywhere, remove them or replace them with +94 78 847 0610:
  072 638 7050
  +94726387050
  0726387050
Do not change phone numbers that are sample/demo data inside tools (for example demo records in the AI Lab or CV builder) — this fix is only about Ravana Tech's own contact details.
Done when: a search for "0726387050" and "+94726387050" in business contact content returns 0 results.

FIX 6 — SECOND EMAIL AUDIT
The address plaasssilva.me@gmail.com must not appear anywhere as a contact email. If it is found, replace it with info.ravanatech@gmail.com.
Do NOT change the LinkedIn URL — linkedin.com/in/plaasssilvaofficial is correct as it is, even though it looks similar.

FIX 7 — PRICES: CHECK AND ALIGN, DO NOT CHANGE THE NUMBERS
The starting prices below are the approved prices. Every place prices appear — the homepage services/systems section (index.html), the services page (services.html), the React screens, and the lead-magnet / blueprint budget ranges (assets/js/lead-magnet.js) — must agree with this table. If a page disagrees, align it to this table. If it already agrees, leave it alone.

- Fast Landing Pages — From $390 USD · 5–7 Days
- Business Websites — From $590 USD · 7–10 Days
- Online Stores (E-Commerce) — From $950 USD · 14–21 Days
- Booking & Web Apps — From $1,250 USD · 14–28 Days
- Redesign & Speed Fix — From $490 USD · 5–10 Days
- Hosting & Support — From $49/mo

Rules for prices: keep USD. Do not convert to LKR. Do not add discounts, offers, or new packages. Budget ranges (for example "$590 – $1,200 USD") are correct as long as the range starts at the approved starting price for that service.
Done when: the starting price and delivery time for each of the six services are identical on the homepage, the services page, and in the lead-magnet data.

FIX 8 — DOMAIN SPELLING CHECK
Search the whole project for "ravanatec.web.app" (missing the "k"). Every occurrence is a typo and must be corrected to "ravanatek.web.app". This includes meta tags, Open Graph tags, canonical links, sitemap.xml, robots.txt, and structured data.
Done when: a search for "ravanatec.web.app" returns 0 results. (Search carefully — "ravanatek.web.app" with the "k" is correct and must stay.)

WHAT NOT TO TOUCH
- The founder title already used on the portfolio ("Founder & Lead Solutions Architect") stays as it is.
- Project names and descriptions stay as they are, unless one conflicts with the canonical facts above.
- Sample content inside demo tools (example names, companies, and records in the AI Lab / CV builder) is not business contact information — leave it alone.

REPORT — when you finish, reply with all of the following
1. A list of every file you changed, with the number of replacements in each file.
2. The result of each "Done when" search above, confirming 0 results where required.
3. Every item you skipped because the string was not found, listed by fix number.
4. The price comparison: homepage vs services page vs lead-magnet, service by service.
5. Confirmation that the project still builds successfully, or the exact build error if it does not.
Do not claim a fix is done unless the search in its "Done when" line confirms it.
```

## AI Studio එකෙන් ආපහු ආවම check කරන checklist එක

AI Studio එක report එක දුන්නට පස්සේ, deploy කරන්න කලින් මේ ටික බලන්න:

- [ ] Report එකේ file list එකේ index.html, main.js, privacy.html, security.html, data-policy.html, README.md, assets/js/lead-magnet.js, src/App.tsx, src/components/screens/ContactScreen.tsx තියෙනවද — email fix එක ඒ files වල තියෙන නිසා
- [ ] `hello.ravanatech` කියලා search කළාම results 0 යි කියලා report එකේ තහවුරු කරලා තියෙනවද
- [ ] `facebook.com/ravanatech-official` search එකත් results 0 යි කියලා තියෙනවද, ඒ වගේම GitHub / Instagram links වෙනස් වෙලා නැහැ කියලා තියෙනවද
- [ ] මිල ගණන් table එක homepage එකෙයි, services page එකෙයි, lead-magnet එකෙයි එකමයි කියලා report එකේ තියෙනවද
- [ ] Project එක build වෙනවා කියලා confirm කරලා තියෙනවද

Deploy කළාට පස්සේ live site එකේ මේ ටික අතින්ම check කරන්න:

- [ ] Contact page එකේ email එක info.ravanatech@gmail.com කියලා පේනවද, ඒක click කළාම ඒ email එකටම mail එකක් යන්න open වෙනවද
- [ ] Facebook icon එක click කළාම facebook.com/RavanaTechOfficial Page එකට යනවද
- [ ] WhatsApp button එක click කළාම +94 78 847 0610 අංකයට chat එක open වෙනවද
- [ ] Contact page එකේ location එක Ja-Ela, Colombo, Sri Lanka කියලා පේනවද
- [ ] Site එකේ කොහේවත් 072 638 7050 අංකය පේන්නේ නැද්ද
- [ ] Homepage එකෙයි services page එකෙයි මිල ගණන් එකමද

## මොකක් හරි හරි ගියේ නැත්නම්

AI Studio එක fix එකක් "not found" කියලා report කළොත්, ඒක ගොඩක් වෙලාවට ප්‍රශ්නයක් නෙවෙයි — උදාහරණයක් විදිහට "10+ Years Experience" කියන වචන ටික code එකේ නැහැ කියලා අපි කලින්ම දැනගෙන හිටියා, ඒක ඒ විදිහටම skip වෙන එක හරි. එහෙම වුණොත් AI Studio එක දෙන සම්පූර්ණ report එකම copy කරලා මට එවන්න, මම බලලා ඉතිරි මොනවද කියලා කියන්නම්.

Live site එකේ පරණ විස්තරම පේනවා නම්, ගොඩක් වෙලාවට deploy එක වෙලා නැහැ, නැත්නම් browser cache එක. Hard refresh එකක් (Ctrl+Shift+R) කරලා ආපහු බලන්න. එතකොටත් හරි නැත්නම් මට කියන්න.
