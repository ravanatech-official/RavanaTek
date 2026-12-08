// Interactive 60-Second Architecture Blueprint & ROI Diagnostic Lead Magnet
// Zero inline execution; all user-controlled values rendered via textContent.

const EMAIL_PATTERN = /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/;

const SOLUTION_MODELS = {
  business_flagship: {
    label: 'High-Trust Corporate Flagship',
    stack: 'Modular Edge Frontend + Schema.org JSON-LD + Zero-Trust Lead Console + Cloud CDN',
    sprint: '7–10 Days (2 Staging Reviews)',
    budget: '$590 – $1,200 USD',
    uplift: '<0.20s TTFB · 95+ Lighthouse · Enterprise Credibility Lift',
    roadmap: [
      'Conversion-first hero hierarchy with proof metrics & clear buyer CTAs',
      'Sub-second WebP image pipeline & global edge CDN caching',
      'Schema.org structured data + technical SEO meta architecture',
      'Hardened inquiry intake with spam-trap & Firestore/CRM sync',
      '100% source code handover + 30-day post-launch bug warranty',
    ],
  },
  ecommerce: {
    label: 'High-Converting E-Commerce Store',
    stack: 'Edge Catalog SPA + Multi-Currency Stripe/Card Checkout + Real-Time Stock Sync',
    sprint: '14–21 Days (Milestone Release)',
    budget: '$950 – $2,400 USD',
    uplift: '<0.25s Product Filtering · Frictionless Mobile Checkout',
    roadmap: [
      'Sub-second product discovery with instant search & sector filtering',
      'High-converting mobile cart & 1-click WhatsApp/Stripe order flow',
      'Automated order telemetry, stock alerts & coupon engine',
      'Meta Pixel, GA4 & conversion event tracking ready out-of-the-box',
      'Full admin ownership, IP transfer & 30-day post-launch warranty',
    ],
  },
  landing_funnel: {
    label: 'Paid Acquisition Landing Funnel',
    stack: 'Zero-Bloat Static Edge HTML/JS + Interactive Qualifier + CRM Webhook Routing',
    sprint: '5–7 Days (Rapid Ad Launch)',
    budget: '$390 – $750 USD',
    uplift: '<0.18s Load Time · Higher Ad Quality Score & Lower CPA',
    roadmap: [
      'Above-the-fold value proposition calibrated for Google/Meta traffic',
      'Interactive ROI/scope lead qualifier reducing unqualified inquiries',
      'Server-ready tracking pixels & clean UTM attribution capture',
      'Strict CSP Level 3 security headers & instant mobile form UX',
      'Live deployment on global CDN with custom domain & SSL',
    ],
  },
  saas_web_app: {
    label: 'Custom Web App / Booking Portal',
    stack: 'TypeScript React/Node API + Cloud Firestore / PostgreSQL + Role-Based Auth',
    sprint: '14–28 Days (Agile Sprints)',
    budget: '$1,250 – $4,500+ USD',
    uplift: '99.95% Cloud Uptime · Automated Scheduling & Client Portals',
    roadmap: [
      'Role-based access control (Admin / Client / Staff isolation)',
      'Real-time booking availability or workflow dashboard engine',
      'Automated WhatsApp/email notifications & audit trail logging',
      'Fail-closed database schema & API rate-limiting protection',
      'Complete GitHub repository handover & cloud CI/CD pipeline',
    ],
  },
  speed_redesign: {
    label: 'Site Overhaul & Core Web Vitals Fix',
    stack: 'Bloat Purge + Edge Asset Optimization + WCAG 2.1 AA + Security Hardening',
    sprint: '5–10 Days (Zero-Downtime Cutover)',
    budget: '$490 – $1,100 USD',
    uplift: '90+ Google PageSpeed · Preserved Rankings + Higher Mobile Leads',
    roadmap: [
      'Core Web Vitals & bundle audit eliminating render-blocking bloat',
      'Complete responsive UI modernization across desktop & mobile',
      '301 redirect map & canonical parity protecting existing SEO equity',
      'Security header hardening (CSP, HSTS, MIME & frame protection)',
      'Before/after Lighthouse verification & 30-day stability warranty',
    ],
  },
  ai_automation: {
    label: 'AI Workflow & Document Automation',
    stack: 'Gemini AI Pipeline + Structured OCR Extraction + Cloud EDMS Storage',
    sprint: '14–24 Days (Pilot to Production)',
    budget: '$1,100 – $3,200 USD',
    uplift: '80%+ Faster Document Triage · Strict Schema Validation',
    roadmap: [
      'Automated ingestion & classification for PDFs, invoices & submittals',
      'Structured JSON extraction with human-in-the-loop verification',
      'Master Document Register (MDR) & revision collision prevention',
      'Cloud storage isolation & encrypted audit logs',
      'Team onboarding & maintainable technical documentation',
    ],
  },
};

const BOTTLENECK_LABELS = {
  low_conversion: 'Visitors browse without booking calls or submitting qualified inquiries',
  slow_speed: 'Slow mobile load times hurting ad ROAS and search rankings',
  manual_ops: 'Manual WhatsApp/spreadsheet handling wasting hours weekly',
  brand_credibility: 'Outdated design lowering trust with international buyers',
  mvp_launch: 'Need a clean, production-ready V1 launched fast with full code ownership',
};

const REGION_NOTES = {
  us_ca: 'US / Canada (EST/PST async sprint overlap + Stripe/USD)',
  uk_eu: 'UK / Europe (GMT/CET alignment + GDPR-ready privacy)',
  uae_gcc: 'UAE / GCC (Gulf business week alignment + WhatsApp priority)',
  apac_global: 'APAC / Global Remote (Multi-region Edge CDN)',
};

function computeBlueprintPlan({ solution, bottleneck, region, timeline, currentUrl }) {
  const base = SOLUTION_MODELS[solution] || SOLUTION_MODELS.business_flagship;
  const bottleneckText = BOTTLENECK_LABELS[bottleneck] || BOTTLENECK_LABELS.low_conversion;
  const regionText = REGION_NOTES[region] || REGION_NOTES.us_ca;

  const extraNote = currentUrl && currentUrl !== 'none'
    ? `Audit baseline target: ${currentUrl}`
    : 'Greenfield build: zero legacy technical debt';

  let sprintAdjusted = base.sprint;
  if (timeline === '7-14 Days' && solution !== 'saas_web_app') {
    sprintAdjusted = '7–14 Days (Priority Express Track)';
  }

  return {
    title: base.label,
    stack: base.stack,
    sprint: sprintAdjusted,
    budget: base.budget,
    uplift: base.uplift,
    bottleneckText,
    regionText,
    extraNote,
    roadmap: [...base.roadmap],
  };
}

function formatBlueprintDownloadText(plan, lead) {
  return [
    '============================================================',
    'RAVANA TECH // PERSONALIZED ARCHITECTURE BLUEPRINT BRIEF',
    '============================================================',
    `Prepared For : ${lead.name}${lead.company ? ` (${lead.company})` : ''}`,
    `Email        : ${lead.email}`,
    `Reference ID : ${lead.refId}`,
    `Generated    : ${new Date().toISOString()}`,
    '',
    `SOLUTION TRACK   : ${plan.title}`,
    `ESTIMATED BUDGET : ${plan.budget} (Milestone-Based, 100% IP Ownership)`,
    `DELIVERY SPRINT  : ${plan.sprint}`,
    `TARGET REGION    : ${plan.regionText}`,
    `PRIMARY FOCUS    : ${plan.bottleneckText}`,
    `BASELINE NOTE    : ${plan.extraNote}`,
    '',
    'RECOMMENDED STACK & BENCHMARK:',
    `- Stack     : ${plan.stack}`,
    `- Benchmark : ${plan.uplift}`,
    '',
    '5-POINT EXECUTION ROADMAP:',
    ...plan.roadmap.map((step, i) => `  0${i + 1}. ${step}`),
    '',
    'NEXT STEP:',
    'Reply directly on WhatsApp (+94 78 847 0610) or info.ravanatech@gmail.com',
    'with your Reference ID for a fixed-scope milestone proposal within 60 mins.',
    '============================================================',
  ].join('\n');
}

function initBlueprintLeadMagnet() {
  const modal = document.getElementById('blueprint-modal');
  if (!modal) return;

  const backdrop = document.getElementById('blueprint-backdrop');
  const closeBtn = document.getElementById('bp-close-btn');
  const solutionEl = document.getElementById('bp-solution');
  const bottleneckEl = document.getElementById('bp-bottleneck');
  const regionEl = document.getElementById('bp-region');
  const timelineEl = document.getElementById('bp-timeline');
  const urlEl = document.getElementById('bp-url');

  const outTitle = document.getElementById('bp-out-title');
  const outStack = document.getElementById('bp-out-stack');
  const outSprint = document.getElementById('bp-out-sprint');
  const outBudget = document.getElementById('bp-out-budget');
  const outUplift = document.getElementById('bp-out-uplift');
  const outList = document.getElementById('bp-out-roadmap');

  const leadForm = document.getElementById('blueprint-lead-form');
  const nameEl = document.getElementById('bp-name');
  const emailEl = document.getElementById('bp-email');
  const companyEl = document.getElementById('bp-company');
  const honeypotEl = document.getElementById('bp-website');
  const submitBtn = document.getElementById('bp-submit-btn');
  const feedbackEl = document.getElementById('bp-feedback');
  const actionsWrap = document.getElementById('bp-unlocked-actions');
  const downloadBtn = document.getElementById('bp-download-btn');
  const whatsappLink = document.getElementById('bp-whatsapp-link');

  let lastTriggerEl = null;
  let lastUnlockedBrief = null;
  let submitting = false;

  function renderDiagnosticPreview() {
    const plan = computeBlueprintPlan({
      solution: solutionEl?.value || 'business_flagship',
      bottleneck: bottleneckEl?.value || 'low_conversion',
      region: regionEl?.value || 'us_ca',
      timeline: timelineEl?.value || '14-21 Days',
      currentUrl: urlEl?.value?.trim() || '',
    });

    if (outTitle) outTitle.textContent = plan.title;
    if (outStack) outStack.textContent = plan.stack;
    if (outSprint) outSprint.textContent = plan.sprint;
    if (outBudget) outBudget.textContent = plan.budget;
    if (outUplift) outUplift.textContent = plan.uplift;
    if (outList) {
      outList.textContent = '';
      plan.roadmap.forEach((step) => {
        const li = document.createElement('li');
        li.textContent = step;
        outList.appendChild(li);
      });
    }
    return plan;
  }

  function openModal(triggerEl = null, presetSolution = '') {
    lastTriggerEl = triggerEl || document.activeElement;
    if (presetSolution && solutionEl && Object.hasOwn(SOLUTION_MODELS, presetSolution)) {
      solutionEl.value = presetSolution;
    }
    if (honeypotEl) honeypotEl.value = '';
    renderDiagnosticPreview();
    modal.classList.add('active');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    const gridEl = modal.querySelector('.blueprint-grid');
    if (gridEl) gridEl.scrollTop = 0;
    requestAnimationFrame(() => {
      try {
        (closeBtn || solutionEl)?.focus({ preventScroll: true });
      } catch (_err) {}
    });
  }

  function closeModal() {
    modal.classList.remove('active');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    if (lastTriggerEl && typeof lastTriggerEl.focus === 'function') {
      try {
        lastTriggerEl.focus({ preventScroll: true });
      } catch (_err) {}
    }
  }

  document.addEventListener('click', (e) => {
    const trigger = e.target.closest('[data-open-blueprint]');
    if (!trigger) return;
    e.preventDefault();
    const preset = trigger.getAttribute('data-open-blueprint') || '';
    openModal(trigger, preset);
  });

  if (closeBtn) closeBtn.addEventListener('click', closeModal);
  if (backdrop) backdrop.addEventListener('click', closeModal);

  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('active')) {
      e.preventDefault();
      e.stopPropagation();
      closeModal();
    }
  });

  [solutionEl, bottleneckEl, regionEl, timelineEl, urlEl].forEach((ctrl) => {
    if (ctrl) ctrl.addEventListener('change', renderDiagnosticPreview);
    if (ctrl && ctrl === urlEl) ctrl.addEventListener('input', renderDiagnosticPreview);
  });

  async function persistBlueprintLead(payload) {
    // A save that never settles must not freeze the modal: give the
    // Firestore save 10s, then treat it as not confirmed and move on to the
    // next fallback. Never auto-retry a timed-out write.
    if (typeof window.saveInquiryToFirestore === 'function') {
      const result = await Promise.race([
        window.saveInquiryToFirestore(payload),
        new Promise((resolve) => setTimeout(() => resolve(null), 10000)),
      ]);
      if (result && result.success === true && result.id) {
        return { success: true, id: result.id };
      }
    }

    if (
      typeof window.saveInquiryToGoogleSheet === 'function' &&
      (window.location.hostname === 'ravanatek.web.app' || window.location.hostname === 'ravanatek.firebaseapp.com')
    ) {
      const sheetResult = await window.saveInquiryToGoogleSheet(payload);
      if (sheetResult && sheetResult.success === true && sheetResult.id) {
        return { success: true, id: sheetResult.id };
      }
    }

    const apiController = new AbortController();
    const apiTimeoutId = setTimeout(() => apiController.abort(), 10000);
    let response;
    try {
      response = await fetch('/api/inquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        signal: apiController.signal,
        body: JSON.stringify({
          name: payload.name,
          email: payload.email,
          service: payload.system,
          company: payload.company,
          budget: payload.budget,
          timeline: payload.timeline,
          leadType: payload.leadType,
          message: payload.message,
          source: payload.source,
        }),
      });
    } catch (err) {
      clearTimeout(apiTimeoutId);
      if (err && err.name === 'AbortError') {
        throw new Error('Blueprint lead persistence failed.');
      }
      throw err;
    }
    clearTimeout(apiTimeoutId);
    const json = await response.json().catch(() => null);
    if (!response.ok || !json || json.success !== true || !json.leadId) {
      throw new Error('Blueprint lead persistence failed.');
    }
    return { success: true, id: json.leadId };
  }

  if (leadForm) {
    leadForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      if (submitting) return;

      if (honeypotEl && String(honeypotEl.value || '').trim().length > 0) {
        if (feedbackEl) {
          feedbackEl.className = 'form__status-msg error';
          feedbackEl.textContent = 'Unable to generate brief from automated submission.';
        }
        return;
      }

      const name = String(nameEl?.value || '').trim();
      const email = String(emailEl?.value || '').trim();
      const company = String(companyEl?.value || '').trim();
      const currentUrl = String(urlEl?.value || '').trim();

      if (!name || !EMAIL_PATTERN.test(email)) {
        if (feedbackEl) {
          feedbackEl.className = 'form__status-msg error';
          feedbackEl.textContent = 'Please enter your name and a valid work email address.';
        }
        return;
      }

      const plan = renderDiagnosticPreview();
      const selectedTimeline = timelineEl?.value || '14-21 Days';
      const compiledMessage = [
        `[ARCHITECTURE BLUEPRINT REQUEST]`,
        `Solution: ${plan.title}`,
        `Bottleneck: ${plan.bottleneckText}`,
        `Target Market: ${plan.regionText}`,
        currentUrl ? `Current URL: ${currentUrl}` : 'Current URL: New Project',
        `Recommended Stack: ${plan.stack}`,
      ].join('\n');

      const inquiryPayload = {
        name,
        email,
        system: plan.title,
        ...(company ? { company } : {}),
        budget: plan.budget,
        timeline: selectedTimeline,
        leadType: 'architecture_blueprint',
        source: 'blueprint_lead_magnet',
        message: compiledMessage,
      };

      submitting = true;
      if (submitBtn) submitBtn.disabled = true;
      if (feedbackEl) {
        feedbackEl.className = 'form__status-msg pending';
        feedbackEl.textContent = 'Locking your custom blueprint & assigning architect reference…';
      }

      try {
        const res = await persistBlueprintLead(inquiryPayload);
        lastUnlockedBrief = formatBlueprintDownloadText(plan, {
          name,
          company,
          email,
          refId: res.id,
        });

        if (feedbackEl) {
          feedbackEl.className = 'form__status-msg success';
          feedbackEl.textContent = `Blueprint unlocked! Reference: ${res.id}. Download your roadmap below or send directly via WhatsApp.`;
        }
        if (actionsWrap) {
          actionsWrap.hidden = false;
        }
        if (whatsappLink) {
          const waText = `Hello Ravana Tech! Here is my Architecture Blueprint Brief (Ref: ${res.id}):\n\nName: ${name}${company ? `\nCompany: ${company}` : ''}\nSolution: ${plan.title}\nEstimated Tier: ${plan.budget}\nTimeline: ${selectedTimeline}\nMarket: ${plan.regionText}`;
          whatsappLink.href = `https://wa.me/94788470610?text=${encodeURIComponent(waText)}`;
        }
      } catch (_err) {
        if (feedbackEl) {
          feedbackEl.className = 'form__status-msg error';
          feedbackEl.textContent = 'Could not sync remotely right now. You can still message our team directly on WhatsApp (+94 78 847 0610).';
        }
      } finally {
        submitting = false;
        if (submitBtn) submitBtn.disabled = false;
      }
    });
  }

  if (downloadBtn) {
    downloadBtn.addEventListener('click', () => {
      if (!lastUnlockedBrief) return;
      const blob = new Blob([lastUnlockedBrief], { type: 'text/plain;charset=utf-8' });
      const blobUrl = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = blobUrl;
      a.download = 'Ravana-Tech-Architecture-Blueprint.txt';
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(blobUrl), 1500);
    });
  }

  renderDiagnosticPreview();

  // Support deep link /?blueprint=open or #blueprint
  const params = new URLSearchParams(window.location.search);
  if (params.get('blueprint') === 'open' || window.location.hash === '#blueprint') {
    openModal(null);
  }
}

if (typeof document !== 'undefined') {
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initBlueprintLeadMagnet, { once: true });
  } else {
    initBlueprintLeadMagnet();
  }
}
