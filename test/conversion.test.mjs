import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { test } from 'node:test';
import { INDUSTRIES, industryById, shareUrls, shouldShowPrompt, whatsappUrl, remember, recall } from '../assets/js/conversion.js';
import { estimatePrice, recommendPackage, scoreWebsite, buildBlueprint, blueprintText } from '../assets/js/tools.js';
import { createAssistant } from '../assets/js/ravana-assistant.js';
import { QUICK_REPLIES } from '../assets/js/ravana-assistant-data.js';

test('industry selector maps salon and five landing industries', () => {
  assert.equal(industryById('salon').sample, 'Conceptual Site for Saloon.html');
  for (const id of ['salon','cafe','dental','realtor','car-detailing']) assert.match(industryById(id).page, /^\/industries\//);
  assert.ok(INDUSTRIES.length >= 12);
});
test('share and WhatsApp URLs encode safely', () => {
  assert.match(whatsappUrl('a & b?'), /a%20%26%20b%3F/);
  const urls = shareUrls('https://ravanatek.web.app/tools', 'Free tools & tips');
  assert.match(urls.facebook, /facebook\.com\/sharer/); assert.match(urls.x, /x\.com\/intent/); assert.match(urls.whatsapp, /wa\.me/);
});
test('exit prompt is once-only and delayed', () => {
  assert.equal(shouldShowPrompt({seen:true,exitIntent:true,elapsedMs:99999}), false);
  assert.equal(shouldShowPrompt({exitIntent:true,elapsedMs:1000}), false);
  assert.equal(shouldShowPrompt({exitIntent:true,elapsedMs:20000}), true);
  assert.equal(shouldShowPrompt({scrollRatio:.8}), true);
});
test('local memory is bounded and failure-safe', () => {
  const store = new Map(); const fake = {setItem:(k,v)=>store.set(k,v),getItem:k=>store.get(k)};
  assert.equal(remember(fake,'rt-industry','salon'), true); assert.equal(recall(fake,'rt-industry'),'salon');
  assert.equal(remember(null,'x','y'), false);
});
test('estimator anchors to published prices', () => {
  assert.equal(estimatePrice({packageType:'landing',pages:1}).low, 390);
  assert.equal(estimatePrice({packageType:'business',pages:5}).low, 590);
  assert.ok(estimatePrice({packageType:'business',pages:8,features:2,contentReady:false}).high > 590);
});
test('quiz recommendations are honest', () => {
  assert.equal(recommendPackage({goal:'campaign'}).from, 390);
  assert.equal(recommendPackage({goal:'refresh',hasSite:true}).from, 490);
  assert.equal(recommendPackage({}).from, 590);
});
test('score checker and blueprint disclose limits and facts', () => {
  assert.equal(scoreWebsite({mobile:true,contact:true}).score, 25);
  const text = blueprintText(buildBlueprint({businessType:'salon'}));
  assert.match(text, /from \$590/); assert.match(text, /7–10 days/); assert.match(text, /written estimate/);
});
test('bot chips and special routes work', () => {
  assert.deepEqual(QUICK_REPLIES.slice(0,2), ['I run a salon','I need more bookings']);
  const bot = createAssistant({projects:[{id:'saloon',title:'Saloon',fullTitle:'Conceptual Site for Saloon',filename:'Conceptual Site for Saloon.html'}]});
  assert.match(bot.reply('Talk to Shan').text, /Shanthapriya/);
  assert.match(bot.reply('I need more bookings').text, /\$590/);
});
test('pages keep facts, labels and no fake urgency', async () => {
  const files = ['index.html','tools.html','industries/salon.html','industries/cafe-bakery.html','industries/dental-clinic.html','industries/realtor.html','industries/car-detailing.html','404.html'];
  for (const file of files) {
    const html = await readFile(new URL(`../${file}`, import.meta.url), 'utf8');
    assert.doesNotMatch(html, /countdown|only \d+ slots|most popular|guaranteed sales/i, file);
    assert.match(html, /\$590/, file);
  }
  const index = await readFile(new URL('../index.html', import.meta.url), 'utf8');
  assert.match(index, /Turn visitors into/); assert.match(index, /Conceptual blueprint/); assert.match(index, /Clearly labelled — not client work/); assert.match(index, /hero-browser/); assert.match(index, /Featured client work/);
  assert.match(index, /id="sender-business"/); assert.match(index, /id="industry-select"/);
});
test('launch prices page lists approved LKR packages and preserves website prices', async () => {
  const prices = await readFile(new URL('../prices.html', import.meta.url), 'utf8');
  for (const text of ['First 10 Clients','Rs.1,999','Rs.2,999','Rs.3,999','2 events — Poruwa + Reception','3 events — Poruwa + Reception + Homecoming','Rs.899','Rs.1,199','Rs.1,499','Rs.2,499','Rs.2,499/month','+94 78 847 0610','WEDDING','BIRTHDAY','CV','MAKEOVER','CARE']) assert.match(prices, new RegExp(text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')), text);
  assert.doesNotMatch(prices, /advance|bank transfer|expire|expiry/i);
  const index = await readFile(new URL('../index.html', import.meta.url), 'utf8');
  for (const text of ['Landing Page from $390','Business Website from $590','Website Redesign from $490','Care Plan from $49/month','href="/prices"']) assert.match(index, new RegExp(text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')), text);
});
