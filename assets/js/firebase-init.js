// Lazy-initialized Firebase & Firestore module (zero inline script execution required)
import { initializeApp } from "firebase/app";
import { getAnalytics, isSupported as isAnalyticsSupported } from "firebase/analytics";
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

const PRODUCTION_FIREBASE_HOSTS = new Set(["ravanatek.web.app", "ravanatek.firebaseapp.com"]);
const GOOGLE_SHEET_WEBHOOK_URL =
  "https://script.google.com/macros/s/AKfycbxejrDZO5MmpS98eieODC3IioqnnsZ-gkvxTNBrnG2Ee-mGGzM3YeXnacQuJlxEZ60-/exec";
const EMAIL_PATTERN = /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/;
const SOURCE_PATTERN = /^[a-z0-9_:-]{1,64}$/;
const ALLOWED_LEAD_TYPES = new Set(["project_inquiry", "architecture_blueprint", "speed_audit"]);

// Per-leg timeout: a hung backend must never block the lead chain forever.
const LEG_TIMEOUT_MS = 10000;

function withTimeout(promise, ms = LEG_TIMEOUT_MS) {
  let timer = null;
  const timeout = new Promise((_, reject) => {
    timer = setTimeout(() => reject(new Error("Lead persistence leg timed out.")), ms);
  });
  return Promise.race([promise, timeout]).finally(() => {
    if (timer) clearTimeout(timer);
  });
}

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

export function getFirestoreInstance() {
  if (!firestoreInstance) {
    appInstance = initializeApp(firebaseConfig);
    if (typeof window !== "undefined" && PRODUCTION_FIREBASE_HOSTS.has(window.location.hostname)) {
      isAnalyticsSupported()
        .then((supported) => {
          if (supported) {
            analytics = getAnalytics(appInstance);
            window.firebaseAnalytics = analytics;
          }
        })
        .catch(() => {});
    }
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

export async function saveInquiryToGoogleSheet(payload) {
  if (!GOOGLE_SHEET_WEBHOOK_URL) {
    return { success: false, reason: "webhook_not_configured" };
  }
  const cleanName = stripControlChars(payload?.name).replace(/[\r\n]+/g, " ").slice(0, 200);
  const cleanEmail = stripControlChars(payload?.email).replace(/[\r\n\s]+/g, "").slice(0, 200);
  const cleanMessage = stripControlChars(payload?.message).slice(0, 5000);
  if (!cleanName || !cleanEmail || !cleanMessage || !EMAIL_PATTERN.test(cleanEmail)) {
    return { success: false, reason: "validation_failed" };
  }

  const body = JSON.stringify({
    name: cleanName,
    email: cleanEmail,
    system: stripControlChars(payload?.system).replace(/[\r\n]+/g, " ").slice(0, 200),
    company: stripControlChars(payload?.company).replace(/[\r\n]+/g, " ").slice(0, 160),
    budget: stripControlChars(payload?.budget).replace(/[\r\n]+/g, " ").slice(0, 80),
    timeline: stripControlChars(payload?.timeline).replace(/[\r\n]+/g, " ").slice(0, 80),
    leadType: ALLOWED_LEAD_TYPES.has(stripControlChars(payload?.leadType))
      ? stripControlChars(payload?.leadType)
      : "project_inquiry",
    source: SOURCE_PATTERN.test(stripControlChars(payload?.source).toLowerCase())
      ? stripControlChars(payload?.source).toLowerCase()
      : "website_command_console",
    message: cleanMessage
  });

  const controller = new AbortController();
  const sheetTimeoutId = setTimeout(() => controller.abort(), LEG_TIMEOUT_MS);
  let response;
  try {
    response = await fetch(GOOGLE_SHEET_WEBHOOK_URL, {
      method: "POST",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body,
      signal: controller.signal
    });
  } finally {
    clearTimeout(sheetTimeoutId);
  }
  const json = await response.json().catch(() => null);
  if (!response.ok || !json || json.success !== true || typeof json.id !== "string" || !json.id.trim()) {
    throw new Error("Google Sheet inquiry endpoint did not return a confirmed receipt.");
  }
  return { success: true, id: json.id.trim(), backend: "google_sheet" };
}

export async function saveInquiry(inquiryData) {
  const cleanName = stripControlChars(inquiryData?.name).replace(/[\r\n]+/g, " ").slice(0, 200);
  const cleanEmail = stripControlChars(inquiryData?.email).replace(/[\r\n\s]+/g, "").slice(0, 200);
  const cleanSystem = stripControlChars(inquiryData?.system).replace(/[\r\n]+/g, " ").slice(0, 200);
  const cleanCompany = stripControlChars(inquiryData?.company).replace(/[\r\n]+/g, " ").slice(0, 160);
  const cleanBudget = stripControlChars(inquiryData?.budget).replace(/[\r\n]+/g, " ").slice(0, 80);
  const cleanTimeline = stripControlChars(inquiryData?.timeline).replace(/[\r\n]+/g, " ").slice(0, 80);
  const cleanLeadType = stripControlChars(inquiryData?.leadType);
  const cleanSource = stripControlChars(inquiryData?.source).toLowerCase().slice(0, 64);
  const cleanMessage = stripControlChars(inquiryData?.message).slice(0, 5000);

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

    const docRef = await withTimeout(addDoc(collection(db, "inquiries"), payload));
    return { success: true, id: docRef.id };
  } catch (err) {
    handleFirestoreError(err, "create", "inquiries");
    if (typeof window !== "undefined" && PRODUCTION_FIREBASE_HOSTS.has(window.location.hostname)) {
      try {
        return await saveInquiryToGoogleSheet(sanitizedFallbackInput);
      } catch (sheetErr) {
        return { success: false, error: sheetErr };
      }
    }
    return { success: false, error: err };
  }
}

if (typeof window !== "undefined") {
  window.saveInquiryToFirestore = saveInquiry;
  window.saveInquiryToGoogleSheet = saveInquiryToGoogleSheet;
}
