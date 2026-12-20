import assert from 'node:assert/strict';
import { after, before, test } from 'node:test';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import express from 'express';
import rateLimit from 'express-rate-limit';
import { chromium } from 'playwright-core';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
let server, browser, origin;
const PAGES = ['/', '/services.html', '/projects.html', '/tools.html',
  '/industries/salon.html', '/industries/cafe-bakery.html', '/industries/dental-clinic.html',
  '/industries/realtor.html', '/industries/car-detailing.html',
  '/privacy.html', '/terms.html', '/security.html', '/data-policy.html', '/accessibility.html', '/404.html'];

before(async () => {
  const app = express();
  app.use(rateLimit({ windowMs: 60_000, limit: 5000, standardHeaders: true, legacyHeaders: false }));
  app.use(express.static(path.join(root, 'public-build')));
  server = app.listen(0, '127.0.0.1');
  await new Promise((resolve, reject) => { server.once('listening', resolve); server.once('error', reject); });
  origin = `http://127.0.0.1:${server.address().port}`;
  browser = await chromium.launch({ channel: 'chrome', headless: true });
});
after(async () => { if (browser) await browser.close(); if (server) await new Promise((r) => server.close(r)); });

for (const width of [320, 360, 390, 430, 768]) {
  test(`mobile ${width}px: no horizontal overflow, page scrolls, inputs >=16px`, { timeout: 120000 }, async () => {
    const context = await browser.newContext({ viewport: { width, height: 740 }, hasTouch: true, isMobile: width < 768 });
    try {
      for (const p of PAGES) {
        const page = await context.newPage();
        await page.route('**/*', (route) => {
          const u = new URL(route.request().url());
          if (u.origin === origin) return route.continue();
          return route.fulfill({ status: 200, contentType: 'text/css', body: '' });
        });
        await page.goto(origin + p, { waitUntil: 'load' });
        await page.waitForTimeout(350);
        const m = await page.evaluate(() => {
          const offenders = [];
          document.querySelectorAll('body *').forEach((el) => {
            const r = el.getBoundingClientRect(); const s = getComputedStyle(el);
            if (r.width > 0 && s.display !== 'none' && s.visibility !== 'hidden' &&
                (r.right > innerWidth + 1 || r.left < -1) && offenders.length < 6) {
              // ignore intentionally off-canvas mobile nav
              if (el.closest('.cv-table-wrap')) return; // intentional table scroll region
              if (el.closest('.hp-field')) return; // honeypot intentionally off-screen
              if (el.closest('.nav__menu') && !el.closest('.nav__menu').classList.contains('show')) return;
              offenders.push(`${el.tagName.toLowerCase()}.${String(el.className.baseVal ?? el.className).slice(0, 40)} [${Math.round(r.left)},${Math.round(r.right)}]`);
            }
          });
          const smallInputs = [...document.querySelectorAll('input,select,textarea')]
            .filter((el) => el.offsetParent !== null && parseFloat(getComputedStyle(el).fontSize) < 16)
            .map((el) => `${el.tagName}#${el.id}:${getComputedStyle(el).fontSize}`);
          return {
            sw: document.documentElement.scrollWidth, iw: innerWidth,
            docH: document.documentElement.scrollHeight, vh: innerHeight,
            bodyOverflowY: getComputedStyle(document.body).overflowY,
            offenders, smallInputs: [...new Set(smallInputs)].slice(0, 5),
          };
        });
        assert.ok(m.sw <= width + 1, `${p} @${width} scrollWidth ${m.sw} offenders ${m.offenders.join(' | ')}`);
        assert.deepEqual(m.offenders, [], `${p} @${width} overflow: ${m.offenders.join(' | ')}`);
        assert.deepEqual(m.smallInputs, [], `${p} @${width} inputs <16px: ${m.smallInputs.join(', ')}`);
        if (['/tools.html', '/industries/salon.html', '/privacy.html'].includes(p)) {
          assert.ok(m.docH > m.vh, `${p} @${width} should be a scrollable document (docH ${m.docH} vh ${m.vh})`);
          assert.notEqual(m.bodyOverflowY, 'hidden', `${p} @${width} body overflow-y hidden traps scroll`);
        }
        await page.close();
      }
    } finally { await context.close(); }
  });
}

test('mobile 390px: home sections stacked, sticky CTA and bot do not overlap', { timeout: 60000 }, async () => {
  const context = await browser.newContext({ viewport: { width: 390, height: 740 }, hasTouch: true, isMobile: true });
  try {
    const page = await context.newPage();
    await page.route('**/*', (route) => {
      const u = new URL(route.request().url());
      return u.origin === origin ? route.continue() : route.fulfill({ status: 200, contentType: 'text/css', body: '' });
    });
    await page.goto(origin + '/', { waitUntil: 'load' });
    await page.waitForTimeout(500);
    const stacked = await page.evaluate(() => [...document.querySelectorAll('.deck-screen')]
      .every((s) => getComputedStyle(s).display !== 'none' && !s.inert));
    assert.equal(stacked, true, 'all home sections visible/stacked on mobile');
    await page.evaluate(() => window.scrollTo(0, 900));
    await page.waitForTimeout(700);
    const boxes = await page.evaluate(() => {
      const r = (sel) => { const el = document.querySelector(sel); if (!el) return null; const b = el.getBoundingClientRect(); return { top: b.top, bottom: b.bottom, left: b.left, right: b.right, h: b.height }; };
      return { sticky: r('.cv-sticky'), bot: r('.ravana-assistant__toggle') };
    });
    if (boxes.sticky && boxes.bot && boxes.sticky.h > 0) {
      const overlap = boxes.bot.bottom > boxes.sticky.top && boxes.bot.top < boxes.sticky.bottom;
      assert.equal(overlap, false, `bot overlaps sticky CTA: ${JSON.stringify(boxes)}`);
    }
  } finally { await context.close(); }
});
