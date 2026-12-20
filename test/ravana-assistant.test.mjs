import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { test } from 'node:test';
import { allQuestionVariants, INTENTS } from '../assets/js/ravana-assistant-data.js';
import { buildWhatsAppUrl, createAssistant, escapeHtml, sampleUrl } from '../assets/js/ravana-assistant.js';

const registry = await readFile(new URL('../assets/js/projects-data.js', import.meta.url), 'utf8');
const projects = Function(`${registry}; return CONCEPTUAL_PROJECTS;`)();

test('knowledge base covers 250-500 distinct possible client questions', () => {
  const variants = allQuestionVariants(projects);
  assert.ok(variants.length >= 250 && variants.length <= 500, `expected 250-500, got ${variants.length}`);
  assert.equal(new Set(variants.map((q) => q.toLowerCase())).size, variants.length);
  const categories = new Set(INTENTS.map((i) => i.category));
  for (const c of ['pricing', 'services', 'process', 'industries', 'trust', 'contact', 'lead']) assert.ok(categories.has(c), c);
});

test('saloon, salon and barber all match the Saloon conceptual sample', () => {
  for (const q of ['I run a saloon', 'Show me a salon sample', 'barber website ekak ona', 'I need a haircut shop website']) {
    const reply = createAssistant({ projects }).reply(q);
    assert.equal(reply.type, 'sample', q);
    assert.equal(reply.project.id, 'saloon', q);
    assert.match(reply.text, /conceptual blueprint/);
    assert.match(reply.text, /not client work/);
    assert.equal(sampleUrl(reply.project), '/conceptual%20projects/Conceptual%20Site%20for%20Saloon.html');
  }
});

test('another industry matches its sample (bakery, dental)', () => {
  const bot = createAssistant({ projects });
  assert.equal(bot.reply('Do you have a sample for a bakery?').project.id, 'bakery');
  assert.equal(bot.reply('I am a dentist').project.id, 'dental-studio');
});

test('prices are accurate and never invented', () => {
  const bot = createAssistant({ projects });
  const reply = bot.reply('How much is a website?');
  for (const price of ['$590', '$390', '$490', '$49/month']) assert.ok(reply.text.includes(price), price);
  assert.match(bot.reply('How long does it take?').text, /7–10 days/);
});

test('unknown questions fall back honestly with WhatsApp/email', () => {
  const reply = createAssistant({ projects }).reply('What is the capital of Mars?');
  assert.equal(reply.type, 'unknown');
  assert.match(reply.text, /do not know/);
  assert.ok(reply.whatsappUrl.startsWith('https://wa.me/94788470610?text='));
  assert.ok(reply.emailUrl.startsWith('mailto:info.ravanatech@gmail.com'));
});

test('context follow-ups resolve to the current sample', () => {
  const bot = createAssistant({ projects });
  bot.reply('I run a saloon');
  assert.match(bot.reply('How much for this?').text, /saloon website/);
  assert.match(bot.reply('How long will this take?').text, /7–10 days/);
  assert.match(bot.reply('Can you customize it with my name and photos?').text, /your business name/);
});

test('user text is escaped (XSS) and UI uses textContent only', async () => {
  assert.equal(escapeHtml('<img src=x onerror="alert(1)">'), '&lt;img src=x onerror=&quot;alert(1)&quot;&gt;');
  const source = await readFile(new URL('../assets/js/ravana-assistant.js', import.meta.url), 'utf8');
  assert.ok(!source.includes('.innerHTML'), 'bot UI must not use innerHTML');
});

test('lead flow collects name/business/need and builds encoded WhatsApp URL', () => {
  const bot = createAssistant({ projects });
  bot.reply('I run a saloon');
  assert.match(bot.reply('I want a website').text, /Privacy note/);
  bot.reply('Test & Co <Owner>');
  bot.reply('Glow Saloon');
  bot.reply('New business website');
  const done = bot.reply('skip');
  assert.equal(done.type, 'lead');
  const decoded = decodeURIComponent(done.whatsappUrl.split('?text=')[1]);
  assert.match(decoded, /Name: Test & Co <Owner>/);
  assert.match(decoded, /Business: Glow Saloon/);
  assert.match(decoded, /Sample I liked: Conceptual Site for Saloon/);
  assert.ok(!done.whatsappUrl.includes('<'), 'URL must be encoded');
  assert.equal(buildWhatsAppUrl('a & b'), 'https://wa.me/94788470610?text=a%20%26%20b');
});

test('every industry question variant resolves to its own sample', () => {
  for (const project of projects) {
    const reply = createAssistant({ projects }).reply(`Show me a ${project.title.toLowerCase()} website example`);
    assert.equal(reply.type, 'sample', project.id);
    assert.equal(reply.project.id, project.id, project.id);
  }
});
