# Ravana Tech Portfolio Follow-up Prompt — Google AI Studio එකට දෙන දෙවැනි prompt එක

මේක කලින් AI Studio prompt එකේ follow-up එක. කලින් prompt එක වැඩ කළා — email එක, Facebook link එක හරි ගියා. හැබැයි live site එක check කරද්දී ඉතුරු ප්‍රශ්න දෙකක් හමු වුණා, ඊට පස්සේ තවත් එකක් හමු වුණා. මේ prompt එකෙන් හදන්නේ ඒ ටික විතරයි, අනික් කිසිම දෙයක් වෙනස් කරන්නේ නැහැ.

## මේ prompt එකෙන් හදන දේවල්

1. **Contact page එකේ location එක නැහැ** — live site එකේ Contact page එකේ location එකක් / address එකක් කිසි තැනක පෙන්නන්නේ නැහැ. ContactScreen.tsx එකේ location එක හදලා තිබුණට ඒක live site එකට ඇවිල්ලා නැහැ. ඒ නිසා live එකේ ඇත්තටම පේන contact section එකේම address එක දාන්න ඕන.
2. **Homepage hero එකේ අවුරුද්ද ගැලපෙන්නේ නැහැ** — hero එකේ තියෙන්නේ "4+ YEARS BUILDING · SINCE 2022". ඒක කලින් approved කරපු "Building Web Systems Since 2025" කියන එකට match වෙන්නේ නැහැ. Web හදන්න පටන් ගත්තේ 2022 ද, 2025 ද කියලා තෝරන්න ඕන.
3. **පොඩි එකක්:** /services page එකේ මිලවලට "USD" කියලා නැහැ. Homepage එකේ වගේම "$390 USD" විදිහට පෙන්නන්න ඕන. මිල ගණන් වෙනස් කරන්න එපා.
4. **අලුත් එකක් (2026-12-07 රෑ):** Homepage එකේ "50+ Live Blueprints" කියලා තියෙනවා — ඒක බලන කෙනෙකුට real client වැඩ 50ක් වගේ පේන්න පුළුවන්. ඇත්ත: ඒ 50 ම Shan හදපු conceptual / demo projects විතරයි, තාම real client project එකක් නැහැ. ඒ නිසා ඒක "50+ Conceptual Blueprints" කියලා පැහැදිලිව ලේබල් කරන්න ඕන. /projects page එකයි FAQ එකයි දැනටමත් "Conceptual" කියලා හරියටම කියනවා, ඒවා වෙනස් කරන්න එපා.

## Hero එකේ අවුරුද්ද — තීරණය වෙලා ඉවරයි ✅

ෂාන් තහවුරු කළා: **Web හදන්න පටන් ගත්තේ 2025.** ඒ නිසා prompt එකේ FIX 2 එකේ 2025 option එක විතරක් තියෙනවා, 2022 option එක අයින් කරලා ඉවරයි. ඔයාට තෝරන්න දෙයක් නැහැ — prompt එක ඒ විදිහටම copy කරලා paste කරන්න.

## භාවිතා කරන හැටි

1. Google AI Studio එකේ portfolio project එක open කරන්න (කලින් prompt එක දුන්න project එකම).
2. පහළ තියෙන prompt block එක සම්පූර්ණයෙන්ම copy කරන්න — මුල ඉඳන් අග වෙනකල්.
3. FIX 2 එකේ 2025 option එක දැනටමත් තෝරලා තියෙනවා — වෙන මොකුත් කරන්න ඕන නැහැ.
4. AI Studio chat එකට paste කරලා send කරන්න.
5. AI Studio එක වැඩේ ඉවර කරලා දෙන report එක බලන්න. හැම file එකක්ම, හැම replacement එකක්ම ලියලා තියෙන්න ඕන. මොකක් හරි string එකක් හමු වුණේ නැහැ කියලා තියෙනවා නම්, ඒක skip වෙනවා, අලුතෙන් හදලා දාන්නේ නැහැ.
6. හදපු code එක GitHub repo එකට export / commit කරන්න.
7. කලින් deploy කරපු විදිහටම deploy කරන්න. Deploy settings වෙනස් කරන්න එපා.
8. Live site එක (ravanatek.web.app) open කරලා, මේ document එකේ අග තියෙන checklist එකෙන් එකින් එක verify කරන්න.

Prompt එක English වලින් ලියලා තියෙන්නේ හිතලාමයි — code එකේ තියෙන strings ඔක්කොම English, AI Studio එකට English වලින් කිව්වම find/replace ටික හරියටම කරනවා. Copy කරද්දී prompt එකේ වචනයක්වත් වෙනස් කරන්න එපා.

## Copy කරන සම්පූර්ණ prompt එක

```
You are editing the existing Ravana Tech portfolio project (live site: https://ravanatek.web.app, GitHub repo: ravanatech-official/RavanaTek).

This is a small follow-up fix. A previous prompt already fixed the contact email (now info.ravanatech@gmail.com everywhere), the Facebook link (now https://www.facebook.com/RavanaTechOfficial), and the location string in src/components/screens/ContactScreen.tsx. Do NOT redo those fixes. Apply ONLY the fixes listed below.

STRICT RULES
- Do not redesign anything. Do not change layout, colours, styling, images, page structure, or functionality.
- Do not rename, move, add, or delete files. Do not add new pages or new sections.
- Do not change dependencies, build settings, Firebase settings, or deploy configuration.
- Do not reformat whole files. Change only the exact strings named below, in place — except for FIX 1, where you add the address text into the existing contact info block (see below).
- If a string listed below is not found, skip that item and report it as "not found". Never invent a replacement location for it.
- When you finish, the project must still build successfully with its existing build command.

CANONICAL FACTS — every page, file, and field must match these exactly
- Business name: Ravana Tech
- Founder: Shanthapriya Silva
- Website: https://ravanatek.web.app
- Business email (the ONLY email): info.ravanatech@gmail.com
- Phone / WhatsApp (the ONLY phone number): +94 78 847 0610
- Location (display form): Ja-Ela, Colombo, Sri Lanka
- Full address: 6A, U.L.L. Perera Mawatha, Ja-Ela, Sri Lanka 11350
- Facebook Page: https://www.facebook.com/RavanaTechOfficial
- Portfolio projects: all 50 projects shown on the site are conceptual / demo projects built by Shan. There are NO real client projects yet. Never present the 50 as work delivered for paying clients.

FIX 1 — CONTACT PAGE LOCATION IS MISSING ON THE LIVE SITE (most important)
Verified fact: the live Contact page at https://ravanatek.web.app shows NO location or address anywhere. A previous change to the location string in src/components/screens/ContactScreen.tsx did NOT reach the live site, so that file is NOT necessarily the file that renders the live contact section. Do not assume it is.

1. First, find the contact section as it is ACTUALLY rendered on the live site. Check the built/static output (for example the contact section in index.html) as well as the React screens, and identify which file actually produces the live contact block with the email and phone.
2. In that live contact info block — alongside the existing email and phone/WhatsApp, in the same style as the neighbouring lines — add the location so it is visible on the live Contact page:
   Ja-Ela, Colombo, Sri Lanka
   6A, U.L.L. Perera Mawatha, Ja-Ela, Sri Lanka 11350
   Use the existing contact-info styling. Do not create a new section, a new page, or a map. Do not change the email, phone, or WhatsApp lines.
3. Also make sure src/components/screens/ContactScreen.tsx still reads "Ja-Ela, Colombo, Sri Lanka" (it was fixed before — leave it as it is if it already does).
Done when: the built output that is deployed to the live site contains the full address "6A, U.L.L. Perera Mawatha, Ja-Ela, Sri Lanka 11350", and the live Contact page displays a location/address.

FIX 2 — HOMEPAGE HERO YEAR (Shan confirmed: web building started in 2025)
The homepage hero currently reads:
  4+ YEARS BUILDING · SINCE 2022
This is wrong. Web systems have been built since 2025, not 2022. Replace the hero line "4+ YEARS BUILDING · SINCE 2022" with wording that says web systems have been built since 2025, keeping the same hero style and position. Use exactly:
  Building Web Systems Since 2025
Do not claim any number of years of web development other than what this wording says.

FIX 3 — USD LABEL ON THE /services PAGE (small consistency fix)
The six prices below are already correct everywhere — DO NOT change any price number:
- Fast Landing Pages — From $390 USD
- Business Websites — From $590 USD
- Online Stores (E-Commerce) — From $950 USD
- Booking & Web Apps — From $1,250 USD
- Redesign & Speed Fix — From $490 USD
- Hosting & Support — From $49/mo
On the /services page the prices currently show without a "USD" label. Add the "USD" label to each price on that page so it reads "$390 USD", "$590 USD", and so on, exactly as on the homepage. Do not change the numbers, the delivery times, or any tagline (for example, leave the Hosting tagline "99.99% SLA" as it is — it is a different field from the homepage's "GLOBAL CDN" label, not a price error).

FIX 4 — LABEL THE 50 PROJECTS HONESTLY AS CONCEPTUAL (Shan confirmed: no real client projects yet)
Verified facts from the live site on 2026-12-07:
- The homepage About stats line reads "50+, Live Blueprints". Without the word "Conceptual", a visitor can read this as 50 real client projects.
- The /projects page already labels them correctly: "Conceptual Blueprints Archive (50)" and "50 BESPOKE CONCEPTUAL BLUEPRINTS". The homepage FAQ also already says "50 interactive conceptual prototypes". Those are correct — DO NOT change them.
- The only "shipped" wording on the homepage is the service delivery time "shipped in 14–21 days", which is about new work, not about the 50 projects — DO NOT change that line.
1. On the homepage, in the About stats area, change the label "Live Blueprints" (shown with "50+") to "Conceptual Blueprints", so it reads "50+ Conceptual Blueprints". Keep the same style, position, and number. Do not delete the projects, do not remove the number 50, and do not add a new section.
2. Search the whole project for any other wording that presents the 50 projects as work delivered for paying clients (for example "Projects shipped", "delivered for clients", "client work" attached to the 50). If you find any, change only that label to say "Conceptual" / "Demo" in place, keeping the same style. If you find none, report "no other client-work claims found".
3. Do NOT touch the /projects page wording, the FAQ wording, the service delivery time "shipped in 14–21 days", or the general claim about partnering with startups to ship web systems.
Done when: the homepage no longer shows "Live Blueprints" next to the 50, it reads "50+ Conceptual Blueprints", and no wording on the site presents the 50 as real client work.

WHAT NOT TO TOUCH
- The contact email info.ravanatech@gmail.com — it is already correct everywhere. Do not change it.
- The Facebook link https://www.facebook.com/RavanaTechOfficial — already correct. Do not change it.
- The six prices above — already verified identical on the homepage, /systems, and /services pages. Change only the missing "USD" label in FIX 3.
- The founder title already used on the portfolio ("Founder & Lead Solutions Architect") stays as it is.
- Sample content inside demo tools is not business contact information — leave it alone.

REPORT — when you finish, reply with all of the following
1. A list of every file you changed, with the number of replacements in each file.
2. For FIX 1: the file that actually renders the live contact section, and confirmation that the built output contains the full address.
3. For FIX 2: confirmation that the hero now reads "Building Web Systems Since 2025", plus the file and line where the hero text lives.
4. For FIX 3: confirmation that all six prices on the /services page now show the USD label, with the numbers unchanged.
5. For FIX 4: confirmation that the homepage now reads "50+ Conceptual Blueprints" (no "Live Blueprints" left), plus the result of the search for other client-work claims about the 50, and confirmation that the /projects page and FAQ wording were left unchanged.
6. The result of a whole-project search for "hello.ravanatech" (must be 0 results) and for "facebook.com/ravanatech-official" (must be 0 results), confirming the previous fixes are still intact.
7. Confirmation that the project still builds successfully, or the exact build error if it does not.
Do not claim a fix is done unless the check in its "Done when" line confirms it.
```

## AI Studio එකෙන් ආපහු ආවම check කරන checklist එක

AI Studio එක report එක දුන්නට පස්සේ, deploy කරන්න කලින් මේ ටික බලන්න:

- [ ] Report එකේ FIX 1 ට live contact section එක හදපු file එකේ නම තියෙනවද — ContactScreen.tsx විතරක් නෙවෙයි, live එකේ ඇත්තටම පේන file එක
- [ ] Built output එකේ full address එක "6A, U.L.L. Perera Mawatha, Ja-Ela, Sri Lanka 11350" තියෙනවා කියලා report එකේ තහවුරු කරලා තියෙනවද
- [ ] FIX 2 එකේ hero එක "Building Web Systems Since 2025" වලට හැදිලා තියෙනවද
- [ ] /services page එකේ මිල 6 ම "$390 USD" විදිහට USD label එක එක්ක තියෙනවා කියලා තියෙනවද, ගණන් වෙනස් වෙලා නැද්ද
- [ ] FIX 4 එකේ homepage එක "50+ Conceptual Blueprints" වලට හැදිලා තියෙනවද, "Live Blueprints" කියලා කොහේවත් ඉතිරි වෙලා නැද්ද
- [ ] `hello.ravanatech` search එක results 0 යි, `facebook.com/ravanatech-official` search එකත් results 0 යි කියලා තියෙනවද
- [ ] Project එක build වෙනවා කියලා confirm කරලා තියෙනවද

Deploy කළාට පස්සේ live site එකේ මේ ටික අතින්ම check කරන්න:

- [ ] Contact page එකේ location එක "Ja-Ela, Colombo, Sri Lanka" කියලා පේනවද, full address එකත් පේනවද
- [ ] Homepage hero එකේ "Building Web Systems Since 2025" කියලා පේනවද, "SINCE 2022" කියලා කොහේවත් නැද්ද
- [ ] /services page එකේ මිලවලට "USD" පේනවද, ගණන් $390 / $590 / $950 / $1,250 / $490 / $49/mo විදිහටම තියෙනවද
- [ ] Homepage එකේ "50+ Conceptual Blueprints" කියලා පේනවද, "Live Blueprints" කියලා කොහේවත් නැද්ද
- [ ] Contact page එකේ email එක තාමත් info.ravanatech@gmail.com ද, Facebook link එක තාමත් RavanaTechOfficial ද

## මොකක් හරි හරි ගියේ නැත්නම්

AI Studio එක FIX 1 එකේ live contact file එක හොයාගන්න බැරි වුණොත්, ඒක report එකේ පැහැදිලිව ලියන්න කියලා තියෙනවා — එතකොට ඒ report එකම copy කරලා මට එවන්න, මම බලලා live contact section එක තියෙන්නේ කොහෙද කියලා හොයලා දෙන්නම්.

Live site එකේ පරණ විස්තරම පේනවා නම්, ගොඩක් වෙලාවට deploy එක වෙලා නැහැ, නැත්නම් browser cache එක. Hard refresh එකක් (Ctrl+Shift+R) කරලා ආපහු බලන්න. එතකොටත් හරි නැත්නම් මට කියන්න.
