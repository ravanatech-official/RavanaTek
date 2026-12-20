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

for (const vp of [{width:1366,height:768},{width:1440,height:900},{width:1920,height:1080},{width:390,height:844}]) {
  test(`hero ${vp.width}x${vp.height}: balanced, no injected risk box, no overflow`, { timeout: 60000 }, async () => {
    const context = await browser.newContext({ viewport: vp, hasTouch: vp.width < 820, isMobile: vp.width < 820 });
    try {
      const page = await context.newPage();
      await page.route('**/*', (route) => {
        const u = new URL(route.request().url());
        return u.origin === origin ? route.continue() : route.fulfill({ status: 200, contentType: 'text/css', body: '' });
      });
      await page.goto(origin + '/', { waitUntil: 'load' });
      await page.waitForTimeout(600);
      const m = await page.evaluate(() => {
        const box = (sel) => { const el=document.querySelector(sel); if(!el) return null; const r=el.getBoundingClientRect(); const s=getComputedStyle(el); return {left:r.left,right:r.right,top:r.top,bottom:r.bottom,width:r.width,height:r.height,display:s.display}; };
        return { iw:innerWidth, ih:innerHeight, sw:document.documentElement.scrollWidth,
          finalCta: !!document.querySelector('.cv-final-cta'),
          title:box('.hero-title'), copy:box('.hero-copy'), visual:box('.hero-visual'),
          browserCard:box('.hero-browser'), phone:box('.hero-phone'), founder:box('.hero-founder'),
          primary:box('.hero-btn--primary'), bot:box('.ravana-assistant__toggle') };
      });
      assert.equal(m.finalCta, false, 'final CTA must not squeeze deck hero');
      assert.ok(m.sw <= vp.width + 1, `horizontal overflow ${m.sw} > ${vp.width}`);
      for (const key of ['title','copy','visual','browserCard','phone','founder','primary']) {
        assert.ok(m[key] && m[key].width > 0 && m[key].left >= -1 && m[key].right <= vp.width + 1, `${key} out of viewport ${JSON.stringify(m[key])}`);
      }
      if (vp.width >= 1024) {
        assert.ok(m.visual.left > m.copy.left + m.copy.width * .55, `visual should sit right of copy ${JSON.stringify(m)}`);
        assert.ok(m.browserCard.top < vp.height * .45 && m.browserCard.bottom > vp.height * .45, 'visual should fill first screen height');
        assert.ok(m.primary.bottom < vp.height, 'primary CTA visible in first screen');
      }
      if (process.env.HERO_SCREENSHOT_DIR) {
        const fs = await import('node:fs/promises');
        await fs.mkdir(process.env.HERO_SCREENSHOT_DIR, { recursive:true });
        await page.screenshot({ path:`${process.env.HERO_SCREENSHOT_DIR}/hero-${vp.width}x${vp.height}.png` });
      }
    } finally { await context.close(); }
  });
}
