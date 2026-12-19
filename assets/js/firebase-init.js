// Lazy-initialized Firebase & Firestore module (zero inline script execution required)
import { initializeApp } from "firebase/app";
import { getFirestore, collection, addDoc, serverTimestamp } from "firebase/firestore";

export const firebaseConfig = {
  apiKey: "AIzaSyC7WWfls56qBV_9jmaAx6BtLh_BkL6GI1U",
  authDomain: "ravanatek.firebaseapp.com",
  projectId: "ravanatek",
  storageBucket: "ravanatek.firebasestorage.app",
  messagingSenderId: "939944415589",
  appId: "1:939944415589:web:fb51e72dacecb6fe36918c",
  measurementId: "G-9PK7NSWBJ9"
};

// App Check (reCAPTCHA Enterprise, monitor mode — not enforced yet).
// TODO(parent/console): replace placeholder with the "RavanaTek App Check"
// site key from GCP > Security > Fraud Defense > Keys. Site keys are public
// identifiers, not secrets. Until replaced, App Check init is skipped and
// lead capture behaves exactly as before (Firestore + WhatsApp/mailto fallback).
export const APP_CHECK_SITE_KEY = "6LeGeUsuAAAAADqVhdjOWLOk0enD23mzRiwuGvoQ";

const EMAIL_PATTERN = /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/;
const SOURCE_PATTERN = /^[a-z0-9_:-]{1,64}$/;
const ALLOWED_LEAD_TYPES = new Set(["project_inquiry", "architecture_blueprint", "speed_audit"]);

let appInstance = null;
let firestoreInstance = null;
export let analytics = null;

function stripControlChars(value) {
  return String(value ?? "").replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "").trim();
}

function handleFirestoreError(err, operationType, path) {
  const errInfo = {
    error: err instanceof Error ? err.message : String(err),
    code: err && typeof err === "object" && "code" in err ? String(err.code) : "unknown",
    operationType,
    path
  };
  console.warn("[RAVANA TECH] Firestore operation context:", JSON.stringify(errInfo));
  return errInfo;
}

if (typeof window !== "undefined") {
  window.addEventListener("unhandledrejection", (event) => {
    const reason = event.reason;
    const code = reason && reason.code ? String(reason.code) : "";
    const msg = reason && reason.message ? String(reason.message) : String(reason || "");
    if (code.startsWith("installations/") || msg.includes("installations/request-failed")) {
      event.preventDefault();
      console.warn("[RAVANA TECH] Firebase Analytics/Installations skipped for non-production origin.");
    }
  });
}

let appCheckInstance = null;

// Best-effort App Check: any failure (placeholder key, blocked reCAPTCHA,
// offline, CSP) is swallowed so the site and lead capture never break.
// Enforcement stays OFF in console until metrics look healthy.
export async function initAppCheck(app) {
  if (appCheckInstance) return appCheckInstance;
  if (!APP_CHECK_SITE_KEY || APP_CHECK_SITE_KEY.includes("PLACEHOLDER")) return null;
  try {
    const { initializeAppCheck, ReCaptchaEnterpriseProvider } = await import("firebase/app-check");
    appCheckInstance = initializeAppCheck(app, {
      provider: new ReCaptchaEnterpriseProvider(APP_CHECK_SITE_KEY),
      isTokenAutoRefreshEnabled: true
    });
  } catch (err) {
    console.warn("[RAVANA TECH] App Check skipped:", err instanceof Error ? err.message : String(err));
    appCheckInstance = null;
  }
  return appCheckInstance;
}

export function getFirestoreInstance() {
  if (!firestoreInstance) {
    appInstance = initializeApp(firebaseConfig);
    // Fire-and-forget: Firestore calls attach App Check tokens once ready;
    // failure must never block inquiry submission or WhatsApp fallback.
    initAppCheck(appInstance).catch(() => {});
    // Analytics intentionally off: zero-cost, no-tracking posture (see data policy).
    firestoreInstance = getFirestore(appInstance, "ravanatek-db");
    if (typeof window !== "undefined") {
      window.firebaseApp = appInstance;
      window.firebaseDb = firestoreInstance;
    }
  }
  return firestoreInstance;
}

// Pre-warm Firestore when contact section enters view to avoid initial submission latency
if (typeof document !== "undefined" && typeof window !== "undefined") {
  const prewarm = () => {
    const contactSection = document.getElementById("contact");
    if (contactSection && "IntersectionObserver" in window) {
      const contactObserver = new IntersectionObserver((entries) => {
        if (entries[0] && entries[0].isIntersecting) {
          try {
            getFirestoreInstance();
          } catch (err) {
            handleFirestoreError(err, "init", "inquiries");
          }
          contactObserver.disconnect();
        }
      }, { threshold: 0.1 });
      contactObserver.observe(contactSection);
    }
  };
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", prewarm, { once: true });
  } else {
    prewarm();
  }
}

export async function saveInquiry(inquiryData, { timeoutMs = 10000 } = {}) {
  const cleanName = stripControlChars(inquiryData?.name).replace(/[\r\n]+/g, " ").slice(0, 100);
  const cleanEmail = stripControlChars(inquiryData?.email).replace(/[\r\n\s]+/g, "").slice(0, 200);
  const cleanSystem = stripControlChars(inquiryData?.system).replace(/[\r\n]+/g, " ").slice(0, 200);
  const cleanCompany = stripControlChars(inquiryData?.company).replace(/[\r\n]+/g, " ").slice(0, 160);
  const cleanBudget = stripControlChars(inquiryData?.budget).replace(/[\r\n]+/g, " ").slice(0, 80);
  const cleanTimeline = stripControlChars(inquiryData?.timeline).replace(/[\r\n]+/g, " ").slice(0, 80);
  const cleanLeadType = stripControlChars(inquiryData?.leadType);
  const cleanSource = stripControlChars(inquiryData?.source).toLowerCase().slice(0, 64);
  const cleanMessage = stripControlChars(inquiryData?.message).slice(0, 2000);

  if (!cleanName || !cleanEmail || !cleanMessage || !EMAIL_PATTERN.test(cleanEmail)) {
    return { success: false, reason: "validation_failed" };
  }

  const sanitizedFallbackInput = {
    name: cleanName,
    email: cleanEmail,
    system: cleanSystem,
    company: cleanCompany,
    budget: cleanBudget,
    timeline: cleanTimeline,
    leadType: ALLOWED_LEAD_TYPES.has(cleanLeadType) ? cleanLeadType : "project_inquiry",
    source: SOURCE_PATTERN.test(cleanSource) ? cleanSource : "website_command_console",
    message: cleanMessage
  };

  try {
    const db = getFirestoreInstance();
    if (!db) throw new Error("firestore_not_initialized");

    const payload = {
      name: cleanName,
      email: cleanEmail,
      message: cleanMessage,
      createdAt: serverTimestamp(),
      clientTimestamp: new Date().toISOString(),
      source: sanitizedFallbackInput.source,
      status: "new"
    };
    if (cleanSystem) {
      payload.system = cleanSystem;
    }
    if (cleanCompany) {
      payload.company = cleanCompany;
    }
    if (cleanBudget) {
      payload.budget = cleanBudget;
    }
    if (cleanTimeline) {
      payload.timeline = cleanTimeline;
    }
    if (ALLOWED_LEAD_TYPES.has(cleanLeadType)) {
      payload.leadType = cleanLeadType;
    }

    const writePromise = addDoc(collection(db, "inquiries"), payload);
    writePromise.catch(() => {});
    let timeoutId;
    const timeoutPromise = new Promise((_, reject) => {
      timeoutId = setTimeout(() => reject(new Error("firestore_timeout")), timeoutMs);
    });
    let docRef;
    try {
      docRef = await Promise.race([writePromise, timeoutPromise]);
    } finally {
      clearTimeout(timeoutId);
    }
    return { success: true, id: docRef.id };
  } catch (err) {
    handleFirestoreError(err, "create", "inquiries");
    return { success: false, error: err };
  }
}

if (typeof window !== "undefined") {
  window.saveInquiryToFirestore = saveInquiry;
}
