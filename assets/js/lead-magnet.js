// Interactive 60-Second Free Website Blueprint Diagnostic Lead Magnet
// Zero inline execution; all user-controlled values rendered via textContent.

const EMAIL_PATTERN = /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/;

const SOLUTION_MODELS = {
  business: {
    label: 'Business Website',
    stack: 'Responsive business website + WhatsApp enquiries + written USD estimate',
    sprint: '7–10 Days (2 Staging Reviews)',
    budget: '$590 – $1,200 USD',
    uplift: 'Simple, fast, professional business website',
    roadmap: [
      'Clear homepage, services and contact sections',
      'Mobile-friendly responsive design',
      'WhatsApp enquiry button on every page',
      'Contact form with written USD estimate',
      '100% source code handover',
    ],
  },
  landing: {
    label: 'Landing Page',
    stack: 'Fast landing page + enquiry form + WhatsApp',
    sprint: '7–10 Days',
    budget: '$390 – $750 USD',
    uplift: 'Simple, fast landing page that turns visitors into enquiries',
    roadmap: [
      'Clear headline and a single call to action',
      'Mobile-first layout that loads fast',
      'Enquiry form and WhatsApp button',
      'Simple, focused one-page design',
      '100% source code handover',
    ],
  },
  portfolio: {
    label: 'Portfolio Website',
    stack: 'Portfolio website + project showcase + WhatsApp enquiries',
    sprint: '7–10 Days',
    budget: 'Ask us for a quote',
    uplift: 'Clean portfolio website that shows your best work',
    roadmap: [
      'Project showcase with your best work',
      'About section and contact details',
      'Mobile-friendly responsive design',
      'WhatsApp enquiry button',
      '100% source code handover',
    ],
  },
  redesign: {
    label: 'Website Redesign',
    stack: 'Website redesign + content refresh + mobile-friendly layout',
    sprint: '7–10 Days',
    budget: '$490 – $1,100 USD',
    uplift: 'Modern redesign of your existing website',
    roadmap: [
      'Review of your current website',
      'Modern, clean new design',
      'Content refresh and mobile-friendly layout',
      'WhatsApp enquiry and contact form',
      '100% source code handover',
    ],
  },
  care: {
    label: 'Website Care & Updates',
    stack: 'Monthly website care + content updates + fixes',
    sprint: 'Monthly Care',
    budget: 'From $49/month',
    uplift: 'Monthly updates, fixes and care for your website',
    roadmap: [
      'Monthly content updates',
      'Small fixes and improvements',
      'Regular check that everything works',
      'Priority WhatsApp support',
      'Monthly care update on WhatsApp',
    ],
  },
  menu: {
    label: 'Menu / Catalogue Website',
    stack: 'Menu / catalogue website + WhatsApp ordering enquiries',
    sprint: '7–10 Days',
    budget: 'Ask us for a quote',
    uplift: 'Simple menu / catalogue website for your business',
    roadmap: [
      'Menu / catalogue pages with your items and prices',
      'Photos and clear item descriptions',
      'WhatsApp ordering enquiries',
      'Mobile-friendly responsive design',
      '100% source code handover',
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
  us_ca: 'US / Canada (EST/PST async sprint overlap + USD)',
  uk_eu: 'UK / Europe (GMT/CET alignment + GDPR-ready privacy)',
  uae_gcc: 'UAE / GCC (Gulf business week alignment + WhatsApp priority)',
  apac_global: 'APAC / Global Remote (Multi-region Edge CDN)',
};

function computeBlueprintPlan({ solution, bottleneck, region, timeline, currentUrl }) {
  const base = SOLUTION_MODELS[solution] || SOLUTION_MODELS.business;
  const bottleneckText = BOTTLENECK_LABELS[bottleneck] || BOTTLENECK_LABELS.low_conversion;
  const regionText = REGION_NOTES[region] || REGION_NOTES.us_ca;

  const extraNote = currentUrl && currentUrl !== 'none'
    ? `Current website: ${currentUrl}`
    : 'New website build';

  const sprintAdjusted = base.sprint;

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
    'RAVANA TECH // FREE WEBSITE BLUEPRINT BRIEF',
    '============================================================',
    `Prepared For : ${lead.name}${lead.company ? ` (${lead.company})` : ''}`,
    `Email        : ${lead.email}`,
    `Reference ID : ${lead.refId}`,
    `Generated    : ${new Date().toISOString()}`,
    '',
    `SOLUTION TRACK   : ${plan.title}`,
    `ESTIMATED BUDGET : ${plan.budget} (100% IP Ownership)`,
    `DELIVERY SPRINT  : ${plan.sprint}`,
    `TARGET REGION    : ${plan.regionText}`,
    `PRIMARY FOCUS    : ${plan.bottleneckText}`,
    `BASELINE NOTE    : ${plan.extraNote}`,
    '',
    'RECOMMENDED STACK & HIGHLIGHTS:',
    `- Stack     : ${plan.stack}`,
    `- Highlights : ${plan.uplift}`,
    '',
    '5-POINT EXECUTION ROADMAP:',
    ...plan.roadmap.map((step, i) => `  0${i + 1}. ${step}`),
    '',
    'NEXT STEP:',
    'Reply directly on WhatsApp (+94 78 847 0610) or info.ravanatech@gmail.com',
    'with your Reference ID for a written USD estimate on WhatsApp.',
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
      solution: solutionEl?.value || 'business',
      bottleneck: bottleneckEl?.value || 'low_conversion',
      region: regionEl?.value || 'us_ca',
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

  // Each persistence leg gets a real 10s timeout: on timeout the chain moves
  // to the next fallback instead of hanging forever (Test Leads 2/3 pattern).
  const LEG_TIMEOUT_MS = 10000;

  function withTimeout(promise, ms = LEG_TIMEOUT_MS) {
    let timer = null;
    const timeout = new Promise((_, reject) => {
      timer = setTimeout(() => reject(new Error('Lead persistence leg timed out.')), ms);
    });
    return Promise.race([promise, timeout]).finally(() => {
      if (timer) clearTimeout(timer);
    });
  }

  async function persistBlueprintLead(payload) {
    if (typeof window.saveInquiryToFirestore === 'function') {
      try {
        const result = await withTimeout(window.saveInquiryToFirestore(payload));
        if (result && result.success === true && result.id) {
          return { success: true, id: result.id };
        }
      } catch (_err) {
        // Firestore leg failed or timed out: fall through to the next leg.
      }
    }

    if (
      typeof window.saveInquiryToGoogleSheet === 'function' &&
      (window.location.hostname === 'ravanatek.web.app' || window.location.hostname === 'ravanatek.firebaseapp.com')
    ) {
      try {
        const sheetResult = await withTimeout(window.saveInquiryToGoogleSheet(payload));
        if (sheetResult && sheetResult.success === true && sheetResult.id) {
          return { success: true, id: sheetResult.id };
        }
      } catch (_err) {
        // Sheet leg failed or timed out: fall through to the next leg.
      }
    }

    const controller = new AbortController();
    const apiTimeoutId = setTimeout(() => controller.abort(), LEG_TIMEOUT_MS);
    try {
      const response = await fetch('/api/inquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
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
        signal: controller.signal,
      });
      const json = await response.json().catch(() => null);
      if (!response.ok || !json || json.success !== true || !json.leadId) {
        throw new Error('Blueprint lead persistence failed.');
      }
      return { success: true, id: json.leadId };
    } finally {
      clearTimeout(apiTimeoutId);
    }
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
      const selectedTimeline = timelineEl?.value || '7-10 Days';
      const compiledMessage = [
        `[FREE WEBSITE BLUEPRINT REQUEST]`,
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
        feedbackEl.textContent = 'Generating your free website blueprint…';
      }

      // Slow-notice: a hung leg must never leave the form silent.
      const slowNotice = setTimeout(() => {
        if (submitting && feedbackEl) {
          feedbackEl.className = 'form__status-msg pending';
          feedbackEl.textContent = 'We are still waiting for confirmation. Your blueprint is kept here; please keep this page open or contact us on WhatsApp (+94 78 847 0610).';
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
          feedbackEl.textContent = `Blueprint unlocked! Reference: ${res.id}. Download your roadmap below or send directly via WhatsApp.`;
        }
        if (actionsWrap) {
          actionsWrap.hidden = false;
        }
        if (whatsappLink) {
          const waText = `Hello Ravana Tech! Here is my Free Website Blueprint (Ref: ${res.id}):\n\nName: ${name}${company ? `\nCompany: ${company}` : ''}\nSolution: ${plan.title}\nEstimated Tier: ${plan.budget}\nTimeline: ${selectedTimeline}\nMarket: ${plan.regionText}`;
          whatsappLink.href = `https://wa.me/94788470610?text=${encodeURIComponent(waText)}`;
        }
      } catch (_err) {
        if (feedbackEl) {
          feedbackEl.className = 'form__status-msg error';
          feedbackEl.textContent = 'Could not sync remotely right now. You can still message our team directly on WhatsApp (+94 78 847 0610).';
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
