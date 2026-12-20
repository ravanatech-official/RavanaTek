// Ravana Assistant — zero-cost, browser-only FAQ/sample bot.
// No API key, no server calls, no chat storage. Knowledge data and the
// conceptual-projects registry are lazy-loaded on first open.
import { FACTS, INTENTS, INDUSTRY_SYNONYMS, QUICK_REPLIES } from './ravana-assistant-data.js';

export function escapeHtml(value) {
  return String(value ?? '')
    .replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;').replaceAll("'", '&#39;');
}

export function normalize(value) {
  return String(value ?? '').toLowerCase().replace(/[^\p{L}\p{N}\s]/gu, ' ').replace(/\s+/g, ' ').trim();
}

export function buildWhatsAppUrl(text) {
  return `https://wa.me/${FACTS.whatsappNumber}?text=${encodeURIComponent(text)}`;
}

export function sampleUrl(project) {
  return `/conceptual%20projects/${encodeURIComponent(project.filename)}`;
}

function matchIndustry(text, projects) {
  const padded = ` ${text} `;
  let best = null;
  for (const project of projects) {
    const synonyms = INDUSTRY_SYNONYMS[project.id] || [project.title.toLowerCase()];
    for (const synonym of synonyms) {
      if (padded.includes(` ${synonym} `) || text === synonym) {
        if (!best || synonym.length > best.synonym.length) best = { project, synonym };
      }
    }
  }
  return best?.project ?? null;
}

function matchIntent(text) {
  const padded = ` ${text} `;
  let best = null;
  for (const intent of INTENTS) {
    let score = 0;
    for (const pattern of intent.patterns) {
      if (padded.includes(` ${pattern} `) || text === pattern) score = Math.max(score, pattern.length);
    }
    if (score && (!best || score > best.score)) best = { intent, score };
  }
  return best?.intent ?? null;
}

const FOLLOW_UPS = [
  { kind: 'price', patterns: ['how much for this', 'how much is this', 'price for this', 'meka kiyada', 'cost for this'] },
  { kind: 'time', patterns: ['how long for this', 'how long will this take', 'mekata kawada'] },
  { kind: 'customize', patterns: ['customize', 'customise', 'my name', 'my photos', 'change colours', 'change colors'] },
  { kind: 'features', patterns: ['what features', 'features for this', 'what can it do'] },
];

export function createAssistant({ projects = [] } = {}) {
  const state = { currentProject: null, lead: null };

  function sampleReply(project) {
    state.currentProject = project;
    return {
      type: 'sample',
      project,
      text: `Here is our ${project.title} conceptual blueprint — a design concept to show style and structure, not client work. For your own ${project.title.toLowerCase()} website we would customize it with your name, photos, services and prices, plus one-tap WhatsApp inquiries. A Business Website starts from $${FACTS.businessWebsiteFrom} and typical delivery is ${FACTS.deliveryDays}.`,
      quickReplies: ['How much for this?', 'How long will this take?', 'I want a website'],
    };
  }

  function leadPrompt() {
    return {
      type: 'text',
      text: 'Privacy note: your answers stay in this browser until you choose to send them via WhatsApp or email. We do not store this chat. First, what is your name?',
      quickReplies: [],
    };
  }

  function handleLeadStep(raw) {
    const value = raw.trim().slice(0, 200);
    const lead = state.lead;
    if (lead.step === 'name') {
      lead.name = value; lead.step = 'business';
      return { type: 'text', text: `Thanks ${lead.name}. What is your business name and type?${state.currentProject ? ` (For example: my ${state.currentProject.title.toLowerCase()})` : ''}`, quickReplies: [] };
    }
    if (lead.step === 'business') {
      lead.business = value; lead.step = 'need';
      return { type: 'text', text: 'What do you need? For example: a new business website, a landing page, or a redesign.', quickReplies: ['New business website', 'Landing page', 'Website redesign'] };
    }
    if (lead.step === 'need') {
      lead.need = value; lead.step = 'contact';
      return { type: 'text', text: 'Optional: your email or phone number for the written estimate. Type "skip" if you prefer WhatsApp only.', quickReplies: ['skip'] };
    }
    lead.contact = /^skip$/i.test(value) ? '' : value;
    state.lead = null;
    const lines = [
      'Hello Ravana Tech, I would like a website project.',
      `Name: ${lead.name}`,
      `Business: ${lead.business}`,
      `Need: ${lead.need}`,
    ];
    if (state.currentProject) lines.push(`Sample I liked: ${state.currentProject.fullTitle} (conceptual blueprint)`);
    if (lead.contact) lines.push(`Contact: ${lead.contact}`);
    lines.push('Please send me the free blueprint and written estimate.');
    return {
      type: 'lead',
      text: 'Your message is ready. Tap the button to send it to Ravana Tech on WhatsApp — nothing is sent until you tap send in WhatsApp.',
      whatsappUrl: buildWhatsAppUrl(lines.join('\n')),
      emailUrl: `mailto:${FACTS.email}?subject=${encodeURIComponent('Website project inquiry')}&body=${encodeURIComponent(lines.join('\n'))}`,
      quickReplies: QUICK_REPLIES,
    };
  }

  function reply(rawInput) {
    const raw = String(rawInput ?? '');
    const text = normalize(raw);
    if (!text) return { type: 'text', text: 'Please type a question, or tap one of the options below.', quickReplies: QUICK_REPLIES };

    if (state.lead) {
      if (/^(cancel|stop|exit)$/.test(text)) {
        state.lead = null;
        return { type: 'text', text: 'No problem, cancelled. Ask me anything about prices, samples or services.', quickReplies: QUICK_REPLIES };
      }
      return handleLeadStep(raw);
    }

    // Context follow-ups about the sample currently being discussed.
    if (state.currentProject) {
      for (const follow of FOLLOW_UPS) {
        if (follow.patterns.some((p) => text.includes(p))) {
          const title = state.currentProject.title;
          if (follow.kind === 'price') return { type: 'text', text: `For a ${title.toLowerCase()} website like this conceptual blueprint, a Business Website starts from $${FACTS.businessWebsiteFrom} (Landing Page from $${FACTS.landingPageFrom}). The exact price is confirmed in a free written estimate.`, quickReplies: ['I want a website', 'How long will this take?'] };
          if (follow.kind === 'time') return { type: 'text', text: `A ${title.toLowerCase()} website like this typically takes ${FACTS.deliveryDays}.`, quickReplies: ['How much for this?', 'I want a website'] };
          if (follow.kind === 'customize') return { type: 'text', text: `Yes — this is a conceptual blueprint, so your version would use your business name, logo, photos, colours, services and prices. Nothing from the concept's sample content would stay unless you want it.`, quickReplies: ['How much for this?', 'I want a website'] };
          return { type: 'text', text: `For a ${title.toLowerCase()} website we typically include services and prices, photos, an about section, location details and one-tap WhatsApp inquiries or booking messages. Exact features are agreed in your written estimate.`, quickReplies: ['How much for this?', 'I want a website'] };
        }
      }
    }

    if (text.includes('talk to shan')) return { type:'text', text:'You can talk to Shanthapriya Silva, founder of Ravana Tech, directly on WhatsApp (+94 78 847 0610) or email info.ravanatech@gmail.com.', whatsappUrl: buildWhatsAppUrl('Hello Shan, I would like to discuss a website for my business.'), emailUrl:`mailto:${FACTS.email}`, quickReplies: QUICK_REPLIES };
    if (text.includes('more bookings')) return { type:'text', text:'For more booking inquiries, your site should show services, prices, photos, location and one-tap WhatsApp booking messages. Tell me your business type — for example salon, cafe or clinic — and I will show a matching conceptual sample. Business Websites start from $590.', quickReplies: QUICK_REPLIES };
    if (text.includes('sample for my business')) return { type:'text', text:'Tell me your business type — for example salon, cafe, clinic, realtor or car detailing — and I will show the matching conceptual blueprint, clearly labelled and not client work.', quickReplies: QUICK_REPLIES };
    if (text.includes('free blueprint')) { state.lead = { step: 'name' }; return leadPrompt(); }
    const project = matchIndustry(text, projects);
    const intent = matchIntent(text);

    // A clear industry mention shows the matching sample, unless the user
    // clearly asked a general question that happens to contain the word.
    if (project && (!intent || ['conceptual_samples', 'start_lead', 'small_business_fit'].includes(intent.id) || text.split(' ').length <= 8)) {
      return sampleReply(project);
    }
    if (intent?.id === 'start_lead') {
      state.lead = { step: 'name' };
      return leadPrompt();
    }
    if (intent) {
      return { type: 'text', text: intent.answer, quickReplies: QUICK_REPLIES };
    }
    if (project) return sampleReply(project);

    return {
      type: 'unknown',
      text: `I do not know the answer to that yet, and I would rather not guess. You can ask Ravana Tech directly on WhatsApp (+94 78 847 0610) or email ${FACTS.email}. Or try asking about prices, delivery time, or a sample for your business type.`,
      whatsappUrl: buildWhatsAppUrl('Hello Ravana Tech, I have a question about a website for my business.'),
      emailUrl: `mailto:${FACTS.email}`,
      quickReplies: QUICK_REPLIES,
    };
  }

  return { reply, state };
}

// ---------- Browser UI (not run under Node tests) ----------
function loadProjects() {
  if (Array.isArray(globalThis.CONCEPTUAL_PROJECTS)) return Promise.resolve(globalThis.CONCEPTUAL_PROJECTS);
  return new Promise((resolve) => {
    const script = document.createElement('script');
    script.src = '/assets/js/projects-data.js';
    script.onload = () => resolve(Array.isArray(globalThis.CONCEPTUAL_PROJECTS) ? globalThis.CONCEPTUAL_PROJECTS : []);
    script.onerror = () => resolve([]);
    document.head.appendChild(script);
  });
}

function initUi() {
  const root = document.createElement('div');
  root.className = 'ravana-assistant';

  const toggle = document.createElement('button');
  toggle.type = 'button';
  toggle.className = 'ravana-assistant__toggle';
  toggle.setAttribute('aria-haspopup', 'dialog');
  toggle.setAttribute('aria-expanded', 'false');
  toggle.setAttribute('aria-label', 'Open Ravana Assistant chat');
  toggle.textContent = 'Chat with Ravana Assistant';

  const panel = document.createElement('section');
  panel.className = 'ravana-assistant__panel';
  panel.setAttribute('role', 'dialog');
  panel.setAttribute('aria-modal', 'false');
  panel.setAttribute('aria-label', 'Ravana Assistant chat');
  panel.hidden = true;

  const header = document.createElement('div');
  header.className = 'ravana-assistant__header';
  const title = document.createElement('strong');
  title.textContent = 'Ravana Assistant';
  const subtitle = document.createElement('span');
  subtitle.textContent = 'Prices, samples & project help';
  const close = document.createElement('button');
  close.type = 'button';
  close.className = 'ravana-assistant__close';
  close.setAttribute('aria-label', 'Close chat');
  close.textContent = '×';
  header.append(title, subtitle, close);

  const log = document.createElement('div');
  log.className = 'ravana-assistant__log';
  log.setAttribute('role', 'log');
  log.setAttribute('aria-live', 'polite');
  log.setAttribute('aria-label', 'Chat messages');

  const chips = document.createElement('div');
  chips.className = 'ravana-assistant__chips';

  const form = document.createElement('form');
  form.className = 'ravana-assistant__form';
  const input = document.createElement('input');
  input.type = 'text';
  input.maxLength = 300;
  input.placeholder = 'Ask about prices or your business type…';
  input.setAttribute('aria-label', 'Type your question');
  input.autocomplete = 'off';
  const send = document.createElement('button');
  send.type = 'submit';
  send.textContent = 'Send';
  form.append(input, send);

  panel.append(header, log, chips, form);
  root.append(toggle, panel);
  document.body.appendChild(root);

  let assistant = null;
  let greeted = false;
  try {
    if (!sessionStorage.getItem('rt-assistant-greeting-seen')) {
      setTimeout(() => {
        if (!panel.hidden || sessionStorage.getItem('rt-assistant-greeting-seen')) return;
        const bubble=document.createElement('div');bubble.className='ravana-assistant__greeting';bubble.setAttribute('role','status');
        const msg=document.createElement('span');msg.textContent='Need prices or a sample for your business?';
        const open=document.createElement('button');open.type='button';open.textContent='Ask Ravana Assistant';
        const dismiss=document.createElement('button');dismiss.type='button';dismiss.textContent='×';dismiss.setAttribute('aria-label','Dismiss assistant greeting');
        const done=()=>{sessionStorage.setItem('rt-assistant-greeting-seen','1');bubble.remove();};
        open.addEventListener('click',()=>{done();openPanel();});dismiss.addEventListener('click',done);
        bubble.append(msg,open,dismiss);root.append(bubble);
      }, 12000);
    }
  } catch {}

  function addMessage(text, who) {
    const bubble = document.createElement('div');
    bubble.className = `ravana-assistant__msg ravana-assistant__msg--${who}`;
    bubble.textContent = text; // textContent only: user input is never parsed as HTML
    log.appendChild(bubble);
    log.scrollTop = log.scrollHeight;
    return bubble;
  }

  function addActions(reply) {
    if (reply.type === 'sample' && reply.project) {
      const card = document.createElement('div');
      card.className = 'ravana-assistant__card';
      if (/^work[1-6]\.jpg$/.test(reply.project.image || '')) {
        const img = document.createElement('img');
        img.src = `/assets/img/${reply.project.image}`;
        img.alt = `${reply.project.title} conceptual blueprint preview`;
        img.loading = 'lazy';
        card.appendChild(img);
      }
      const label = document.createElement('p');
      label.textContent = `${reply.project.fullTitle} — conceptual blueprint, not client work`;
      const link = document.createElement('a');
      link.href = sampleUrl(reply.project);
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      link.textContent = 'Open the sample';
      const useStyle=document.createElement('a');useStyle.href=buildWhatsAppUrl(`Hello Ravana Tech, I liked the ${reply.project.fullTitle} conceptual blueprint. Please send me a free blueprint and written estimate for my business.`);useStyle.target='_blank';useStyle.rel='noopener noreferrer';useStyle.textContent='Use this style for my business';card.append(label, link, useStyle);
      log.appendChild(card);
    }
    if (reply.whatsappUrl) {
      const link = document.createElement('a');
      link.className = 'ravana-assistant__action';
      link.href = reply.whatsappUrl;
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      link.textContent = 'Send on WhatsApp';
      log.appendChild(link);
    }
    if (reply.emailUrl) {
      const link = document.createElement('a');
      link.className = 'ravana-assistant__action ravana-assistant__action--ghost';
      link.href = reply.emailUrl;
      link.textContent = 'Email instead';
      log.appendChild(link);
    }
    log.scrollTop = log.scrollHeight;
  }

  function renderChips(options = []) {
    chips.replaceChildren();
    for (const option of options) {
      const chip = document.createElement('button');
      chip.type = 'button';
      chip.textContent = option;
      chip.addEventListener('click', () => submit(option));
      chips.appendChild(chip);
    }
  }

  async function ensureAssistant() {
    if (!assistant) assistant = createAssistant({ projects: await loadProjects() });
    return assistant;
  }

  async function submit(value) {
    const text = String(value ?? input.value).trim();
    if (!text) return;
    input.value = '';
    addMessage(text, 'user');
    const bot = await ensureAssistant();
    const reply = bot.reply(text);
    addMessage(reply.text, 'bot');
    addActions(reply);
    renderChips(reply.quickReplies || []);
    input.focus();
  }

  form.addEventListener('submit', (event) => { event.preventDefault(); submit(); });

  async function openPanel() {
    panel.hidden = false;
    toggle.setAttribute('aria-expanded', 'true');
    if (!greeted) {
      greeted = true;
      addMessage('Hello! I am the Ravana Assistant. Ask me about prices, delivery time, or tell me your business type — for example "saloon" — and I will show a matching sample.', 'bot');
      renderChips(QUICK_REPLIES);
      ensureAssistant();
    }
    input.focus();
  }
  function closePanel() {
    panel.hidden = true;
    toggle.setAttribute('aria-expanded', 'false');
    toggle.focus();
  }
  toggle.addEventListener('click', () => (panel.hidden ? openPanel() : closePanel()));
  close.addEventListener('click', closePanel);
  panel.addEventListener('keydown', (event) => { if (event.key === 'Escape') closePanel(); });
}

if (typeof document !== 'undefined') {
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', initUi);
  else initUi();
}
