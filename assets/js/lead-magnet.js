// Interactive 60-Second Free Website Blueprint Diagnostic Lead Magnet
// Zero inline execution; all user-controlled values rendered via textContent.

const EMAIL_PATTERN = /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/;

const SOLUTION_MODELS = {
  business: {
    label: 'Business Website',
    stack: 'Mobile-Friendly Pages + Google-Ready Setup + Contact & WhatsApp Inquiry',
    sprint: '7–10 Days',
    budget: 'From $590 USD',
    uplift: 'Fast Loading · Clear Layout · Built for Small Businesses',
    roadmap: [
      'Home, About, Services, and Contact pages laid out cleanly for desktop and phone',
      'Direct WhatsApp chat link and validated contact form with written estimate intake',
      'Basic Google search setup (titles, descriptions, and fast image loading)',
      'SSL security, contact protections, and mobile responsiveness check',
      'Clean launch on your domain with full ownership of your files',
    ],
  },
  landing: {
    label: 'Landing Page',
    stack: 'Focused Single-Page Layout + Clear CTA + Lead Form & WhatsApp',
    sprint: '7–10 Days',
    budget: 'From $390 USD',
    uplift: 'Clear Offer Presentation · Fast Mobile Experience',
    roadmap: [
      'Focused single-page structure presenting one offer clearly above the fold',
      'Direct inquiry form and WhatsApp button calibrated for mobile visitors',
      'Clean typography and compressed visuals for quick mobile page loads',
      'Launch checklist covering metadata, social share cards, and form validation',
      'Written USD estimate and transparent handover after your review',
    ],
  },
  portfolio: {
    label: 'Portfolio Website',
    stack: 'Project Showcase + About / Services Pages + Direct Inquiry Flow',
    sprint: '7–10 Days',
    budget: 'Ask us for a quote',
    uplift: 'Clean Visual Hierarchy · Built for Freelancers & Creatives',
    roadmap: [
      'Structured project gallery highlighting your best work with clean previews',
      'Personal bio, service summary, and clear WhatsApp/email inquiry path',
      'Optimized image sizing so photo-heavy pages open smoothly on mobile',
      'Share-ready links and basic search setup for personal brand discovery',
      'Direct deployment and straightforward walkthrough of how updates work',
    ],
  },
  redesign: {
    label: 'Website Redesign',
    stack: 'Modern Visual Refresh + Mobile Cleanup + Speed Improvements',
    sprint: '7–10 Days',
    budget: 'From $490 USD',
    uplift: 'Updated Look · Cleaner Navigation · Better Mobile Usability',
    roadmap: [
      'Review of your existing website layout, broken sections, and mobile spacing',
      'Updated visual design, clearer calls-to-action, and streamlined navigation',
      'Cleanup of heavy scripts and oversized images slowing down phone views',
      'Working contact form and WhatsApp handoff checked end to end',
      'Smooth launch transition preserving existing key page addresses',
    ],
  },
  care: {
    label: 'Website Care & Updates',
    stack: 'Ongoing Content Edits + Backups + Uptime & Security Checks',
    sprint: 'Monthly',
    budget: 'From $49 USD / month',
    uplift: 'Regular Text/Photo Updates · Peace of Mind Without a Rebuild',
    roadmap: [
      'Text edits, photo swaps, price updates, and banner changes handled for you',
      'Scheduled backups and regular security/SSL checks on your live site',
      'Periodic form and WhatsApp link verification so enquiries keep flowing',
      'Simple WhatsApp request channel whenever you need a page adjustment',
      'Flexible monthly plan with clear scope and zero lock-in',
    ],
  },
  menu: {
    label: 'Menu / Catalogue Website',
    stack: 'Organized Category & Item Pages + Mobile View + WhatsApp Ordering',
    sprint: '7–10 Days',
    budget: 'Ask us for a quote',
    uplift: 'Easy Phone Browsing · Direct WhatsApp Enquiries & Orders',
    roadmap: [
      'Clear categories for dishes, services, or items with pricing and photos',
      'Quick mobile-friendly browsing designed for customers checking from phones',
      'Direct WhatsApp button to send item enquiries or pre-orders easily',
      'Fast image formatting and location/opening-hours details up front',
      'Easy structure for future menu or catalogue price adjustments',
    ],
  },
};

const BOTTLENECK_LABELS = {
  low_conversion: 'Visitors browse without sending WhatsApp enquiries',
  slow_speed: 'Slow mobile load times hurting trust and enquiries',
  manual_ops: 'Manual WhatsApp and message handling taking too long',
  brand_credibility: 'Need a professional website that builds trust',
  mvp_launch: 'Launching a new business website quickly',
};

const REGION_NOTES = {
  sl_local: 'Sri Lanka (WhatsApp & local support)',
  us_ca: 'US / Canada (Async updates & clear USD pricing)',
  uk_eu: 'UK / Europe (GMT/CET alignment & privacy-ready setup)',
  uae_gcc: 'UAE / Gulf (WhatsApp priority & USD pricing)',
  apac_global: 'APAC / Global Remote (Fast delivery in USD)',
};

function computeBlueprintPlan({ solution, bottleneck, region, timeline, currentUrl }) {
  const base = SOLUTION_MODELS[solution] || SOLUTION_MODELS.business;
  const bottleneckText = BOTTLENECK_LABELS[bottleneck] || BOTTLENECK_LABELS.low_conversion;
  const regionText = REGION_NOTES[region] || REGION_NOTES.sl_local;

  const extraNote = currentUrl && currentUrl !== 'none'
    ? `Current website reference: ${currentUrl}`
    : 'New website build: starting clean';

  let sprintAdjusted = base.sprint;
  if (solution === 'care') {
    sprintAdjusted = 'Monthly';
  } else if (timeline === '10-14 Days') {
    sprintAdjusted = '10–14 Days';
  } else if (timeline === 'Flexible') {
    sprintAdjusted = '7–10 Days (or flexible)';
  } else {
    sprintAdjusted = '7–10 Days';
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
    'RAVANA TECH // FREE WEBSITE BLUEPRINT',
    '============================================================',
    `Prepared For : ${lead.name}${lead.company ? ` (${lead.company})` : ''}`,
    `Email        : ${lead.email}`,
    `Reference ID : ${lead.refId}`,
    `Generated    : ${new Date().toISOString()}`,
    '',
    `SERVICE TRACK    : ${plan.title}`,
    `ESTIMATED PRICE  : ${plan.budget}`,
    `DELIVERY WINDOW  : ${plan.sprint}`,
    `TARGET MARKET    : ${plan.regionText}`,
    `PRIMARY FOCUS    : ${plan.bottleneckText}`,
    `PROJECT NOTE     : ${plan.extraNote}`,
    '',
    'INCLUDED SCOPE & FOCUS:',
    `- Scope : ${plan.stack}`,
    `- Focus : ${plan.uplift}`,
    '',
    '5-POINT WEBSITE PLAN:',
    ...plan.roadmap.map((step, i) => `  0${i + 1}. ${step}`),
    '',
    'NEXT STEP:',
    'Message Shanthapriya on WhatsApp (+94 78 847 0610) or info.ravanatech@gmail.com',
    'with your Reference ID for a written USD estimate based on your requirements.',
    '============================================================',
  ].join('\n');
}

function withTimeoutPromise(promise, timeoutMs, errorMessage) {
  let timeoutId;
  const timeoutPromise = new Promise((_, reject) => {
    timeoutId = setTimeout(() => reject(new Error(errorMessage)), timeoutMs);
  });
  Promise.resolve(promise).catch(() => {});
  return Promise.race([promise, timeoutPromise]).finally(() => clearTimeout(timeoutId));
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
      solution: solutionEl?.value || 'business',
      bottleneck: bottleneckEl?.value || 'low_conversion',
      region: regionEl?.value || 'sl_local',
      timeline: timelineEl?.value || '7-10 Days',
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

  async function persistBlueprintLead(payload, { timeoutMs = 10000 } = {}) {
    if (typeof window.saveInquiryToFirestore === 'function') {
      try {
        const result = await withTimeoutPromise(
          window.saveInquiryToFirestore(payload),
          timeoutMs,
          'Firestore blueprint request timed out.'
        );
        if (result && result.success === true && typeof result.id === 'string' && result.id.trim()) {
          return { success: true, id: result.id.trim() };
        }
      } catch (_firestoreErr) {}
    }

    if (
      typeof window.saveInquiryToGoogleSheet === 'function' &&
      (window.location.hostname === 'ravanatek.web.app' || window.location.hostname === 'ravanatek.firebaseapp.com')
    ) {
      try {
        const sheetResult = await withTimeoutPromise(
          window.saveInquiryToGoogleSheet(payload),
          timeoutMs,
          'Google Sheet blueprint request timed out.'
        );
        if (sheetResult && sheetResult.success === true && typeof sheetResult.id === 'string' && sheetResult.id.trim()) {
          return { success: true, id: sheetResult.id.trim() };
        }
      } catch (_sheetErr) {}
    }

    const controller = new AbortController();
    const abortTimeout = setTimeout(() => controller.abort(), timeoutMs);
    try {
      const response = await fetch('/api/inquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        signal: controller.signal,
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
      const json = await response.json().catch(() => null);
      if (!response.ok || !json || json.success !== true || typeof json.leadId !== 'string' || !json.leadId.trim()) {
        throw new Error('Blueprint lead persistence failed.');
      }
      return { success: true, id: json.leadId.trim() };
    } finally {
      clearTimeout(abortTimeout);
    }
  }

  if (leadForm) {
    leadForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      if (submitting) return;

      if (honeypotEl && String(honeypotEl.value || '').trim().length > 0) {
        if (feedbackEl) {
          feedbackEl.className = 'form__status-msg error';
          feedbackEl.textContent = 'Unable to generate blueprint from automated submission.';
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
      const selectedTimeline = timelineEl?.value || '7-10 Days';
      const compiledMessage = [
        '[FREE WEBSITE BLUEPRINT REQUEST]',
        `Service: ${plan.title}`,
        `Primary Goal: ${plan.bottleneckText}`,
        `Target Market: ${plan.regionText}`,
        currentUrl ? `Current URL: ${currentUrl}` : 'Current URL: New Website',
        `Included Scope: ${plan.stack}`,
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
        feedbackEl.textContent = 'Generating your Free Website Blueprint & confirming reference…';
      }

      const slowNotice = setTimeout(() => {
        if (feedbackEl) {
          feedbackEl.className = 'form__status-msg pending';
          feedbackEl.textContent = 'Still waiting for confirmation… Your blueprint details are kept here, or contact us directly on WhatsApp (+94 78 847 0610).';
        }
      }, 10000);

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
          feedbackEl.textContent = `Free Website Blueprint unlocked! Reference: ${res.id}. Download your plan below or send directly via WhatsApp.`;
        }
        if (actionsWrap) {
          actionsWrap.hidden = false;
        }
        if (whatsappLink) {
          const waText = `Hello Ravana Tech! Here is my Free Website Blueprint (Ref: ${res.id}):\n\nName: ${name}${company ? `\nCompany: ${company}` : ''}\nService: ${plan.title}\nEstimated Price: ${plan.budget}\nDelivery Window: ${plan.sprint}\nMarket: ${plan.regionText}`;
          whatsappLink.href = `https://wa.me/94788470610?text=${encodeURIComponent(waText)}`;
        }
      } catch (_err) {
        if (feedbackEl) {
          feedbackEl.className = 'form__status-msg error';
          feedbackEl.textContent = 'Could not sync remotely right now. Your details are still here—please try again or message Shanthapriya directly on WhatsApp (+94 78 847 0610).';
        }
      } finally {
        clearTimeout(slowNotice);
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
      a.download = 'Ravana-Tech-Free-Website-Blueprint.txt';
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
