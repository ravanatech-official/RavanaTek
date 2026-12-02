# Security Summary

Ravana Tech (`ravanatek.web.app`, Firebase project `ravanatek`, Cloud Firestore database `ravanatek-db`) has been audited and upgraded across client, edge hosting, Express runtime, Cloud Firestore security rules, accessibility, legal compliance, SEO, and international conversion workflows while preserving the 5-screen interactive deck and desktop Home hero layout.

## 1. Content Security Policy (CSP) & Script Externalization
- Eliminated inline `<script>` execution and inline `onload`/`onerror` HTML event handlers across `index.html`, `projects.html`, `services.html`, `privacy.html`, `terms.html`, `security.html`, `data-policy.html`, and `404.html`.
- Extracted client logic into external modules (`assets/js/firebase-init.js`, `assets/js/contact-form.js`, `assets/js/lead-magnet.js`, `assets/js/archive-nav.js`, and `assets/js/services-deck.js`), allowlisted in `scripts/build-public.mjs`.
- Enforced strict global `script-src` across `firebase.json`, `server.js`, and `server.ts` (`'self' 'sha256-ggi9dVQEFdAqcDjQHp/SwxuPocrSA4HIBzSTKRVhAa8=' https://www.gstatic.com https://www.googletagmanager.com`) with zero `'unsafe-inline'` or `'unsafe-eval'`, plus `object-src 'none'`.
- Preserved standalone conceptual previews via scoped route headers on `/conceptual projects/**` and `/conceptual-projects/**` rendered inside `referrerpolicy="no-referrer"` preview frames.

## 2. DOM, Client Storage & Lead Capture Hardening
- Enforced `.textContent` rendering across `assets/js/contact-form.js`, `assets/js/lead-magnet.js`, `main.js`, and `assets/js/gallery.js` (`safeCssColor()`, `safeBoxIcon()`, `safeImagePath()`, preview hash regex check).
- Hardened `localStorage.getItem('ravana_user_real_cv')` parsing and saving in `main.js` with plain-object checks, strict key allowlisting, control-character stripping, email format validation, and array/length caps.
- Added invisible honeypot bot traps (`#sender-website` on the Contact form and `#bp-website` on the Architecture Blueprint Modal) validated client-side and server-side (`POST /api/inquiry`), alongside bounded optional qualification fields (`company`, `budget`, `timeline`, `leadType`).

## 3. Express Runtime & API Hardening (`server.js` & `server.ts`)
- Unified security headers across both servers and `firebase.json`: `Strict-Transport-Security: max-age=63072000; includeSubDomains; preload`, `X-Content-Type-Options: nosniff`, `X-Permitted-Cross-Domain-Policies: none`, `X-DNS-Prefetch-Control: off`, `Origin-Agent-Cluster: ?1`, expanded `Permissions-Policy`, and `Cache-Control: no-store` on `/api/*`.
- Added strict `POST /api/*` checks rejecting non-JSON/form `Content-Type` (`415`), untrusted `Origin` headers (`403`), malformed JSON bodies (`400`), oversized payloads (`413`), prototype-pollution keys (`__proto__`, `constructor`, `prototype`), and non-empty honeypot submissions (`400`).
- Fixed prototype property lookup on `POST /api/document-sim` via `Object.prototype.hasOwnProperty.call(samples, sampleId)` and synced all 4 document templates (`submittal`, `invoice`, `hvac`, `ncr`) across `server.js` and `server.ts`.
- Stripped internal error messages from `/api/conceptual-projects` and `/api/health` responses.
- Expanded `FORBIDDEN_PATH_PATTERN` to block `firebase-blueprint.json`, `security_spec.md`, `walkthrough.md`, `DRAFT_*`, `*.rules`, `package-lock.json`, `.github`, and source/config files while keeping `/.well-known/security.txt` reachable.

## 4. Cloud Firestore Rules & Schema (`ravanatek-db`)
- Synchronized formal schemas in `firebase-blueprint.json` (`Inquiry` and `AdminUser`), `security_spec.md`, and `firestore.rules`.
- Enforced fail-closed top-level `match /{document=**} { allow read, write: if false; }`, explicit `isValidId()` (`^[A-Za-z0-9_-]+$`, `<= 128` chars), `admins/{adminId}` write lockdown, verified-admin check (`request.auth.token.email_verified == true`), write-once schema-validated `/inquiries/{inquiryId}` creation (including optional `company`, `budget`, `timeline`, and enum `leadType`), admin status-only updates (`diff().affectedKeys().hasOnly(['status', 'updatedAt'])`), unconditional `delete: if false;`, and explicit nested subcollection denial.

## 5. Accessibility, Legal Parity, International Lead Magnet & SEO
- Unified top navigation across `index.html`, `services.html`, and `projects.html`; added `inert`, `aria-hidden`, `role="tablist"`/`role="tab"`, `aria-selected`, Escape/click-outside drawer controls, and `prefers-reduced-motion` support across `assets/js/services-deck.js`, `assets/js/archive-nav.js`, and `main.js`.
- Raised `--rt-text-soft` (`#A4D4EC`) and `--rt-text-dim` (`#76A8C4`) to WCAG 2.1 AA contrast and fixed `.form__status-msg.pending` visibility during inquiry submission.
- Updated `privacy.html`, `security.html`, `terms.html`, `data-policy.html`, and `sitemap.xml` (`2026-12-01`), aligning domain references to `https://ravanatek.web.app`, removing inaccurate middleware claims, and clarifying USD milestone billing and mutual NDA terms.
- Shipped the interactive **60-Second Architecture Blueprint & ROI Diagnostic** Lead Magnet (`assets/js/lead-magnet.js` + `#blueprint-modal`) featuring instant tailored stack/sprint/USD scope calculation, validated lead capture, one-click `.txt` Blueprint Brief download, and direct architect WhatsApp handoff.

## Dependency Audit Note
- `package-lock.json` is tracked cleanly for reproducible dependency auditing. `npm audit --audit-level=high` reports 4 transitive high-severity advisories inside `@grpc/grpc-js <=1.13.5` (pulled transitively by `firebase@13.0.0`); left intact without breaking `firebase@13.0.0` / `firebase-admin` compatibility and tracked for the next SDK upgrade cycle.

---

## PoC Verification

- **Public Build & Exposure Suite (`npm test`)**: Verified `scripts/build-public.mjs` outputs all allowlisted public files (including `assets/js/lead-magnet.js`) while excluding `package-lock.json`, `firestore.rules`, `firebase-blueprint.json`, `security_spec.md`, `data/`, and source configs. Confirmed HTTP `404` JSON responses on private artifact routes across both `server.js` and `server.ts`.
- **API Prototype Pollution, Honeypot & Validation PoC (`test/public-exposure.test.mjs`)**: Verified both `server.js` and `server.ts` reject `sampleId` prototype keys (`400`), reject raw `__proto__`/`constructor` payloads (`400`), reject invalid `leadType` (`400`), reject filled honeypot submissions (`400`), reject `text/plain` (`415`), reject untrusted origins (`403`), and accept valid qualified inquiries with `company`, `budget`, `timeline`, and `leadType`.
- **Contact Form & Firestore Rules Verification (`test/contact-form.test.mjs`, `test/firestore.rules.test.mjs`)**: Verified client honeypot blocking (`saveInquiry` not invoked), sanitized optional qualification payload behavior, `ravanatek-db` parity across configs, fail-closed catch-all rules, admin write lockdown, and schema/timestamp invariants.
