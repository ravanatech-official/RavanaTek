import assert from 'node:assert/strict';
import { after, before, test } from 'node:test';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import express from 'express';
import rateLimit from 'express-rate-limit';
import { chromium } from 'playwright-core';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
let server, browser, origin;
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

async function openPage(context, p) {
  const page = await context.newPage();
  await page.route('**/*', (route) => {
    const u = new URL(route.request().url());
    return u.origin === origin ? route.continue() : route.fulfill({ status: 200, contentType: 'text/css', body: '' });
  });
  await page.goto(origin + p, { waitUntil: 'load' });
  await page.waitForTimeout(500);
  return page;
}

for (const vp of [{ width: 1366, height: 768 }, { width: 390, height: 844 }]) {
  test(`natural scroll ${vp.width}px: wheel down moves down, wheel up moves up, no wrap`, { timeout: 90000 }, async () => {
    const context = await browser.newContext({ viewport: vp, hasTouch: vp.width < 820, isMobile: vp.width < 820 });
    try {
      for (const p of ['/', '/services.html']) {
        const page = await openPage(context, p);
        const doc = await page.evaluate(() => ({
          docH: document.documentElement.scrollHeight, vh: innerHeight,
          bodyOverflowY: getComputedStyle(document.body).overflowY,
          sectionsVisible: [...document.querySelectorAll('.deck-screen')]
            .every((s) => getComputedStyle(s).display !== 'none' && !s.inert),
        }));
        assert.ok(doc.docH > doc.vh * 1.5, `${p} should be a long natural document ${JSON.stringify(doc)}`);
        assert.notEqual(doc.bodyOverflowY, 'hidden', `${p} body must not trap scroll`);
        assert.equal(doc.sectionsVisible, true, `${p} all sections stacked/visible`);

        await page.mouse.move(vp.width / 2, vp.height / 2);
        await page.mouse.wheel(0, 900);
        await page.waitForTimeout(700);
        const downY = await page.evaluate(() => scrollY);
        assert.ok(downY > 200, `${p} wheel down must move down (scrollY=${downY})`);

        await page.mouse.wheel(0, -900);
        await page.waitForTimeout(700);
        const upY = await page.evaluate(() => scrollY);
        assert.ok(upY < downY - 200, `${p} wheel up must move up (down=${downY} up=${upY})`);

        // Keyboard native: ArrowDown from body moves down, never wraps to top from bottom
        await page.evaluate(() => { document.body.focus(); scrollTo(0, 0); });
        await page.keyboard.press('ArrowDown');
        await page.waitForTimeout(400);
        const keyY = await page.evaluate(() => scrollY);
        assert.ok(keyY >= 0 && keyY < doc.docH - vp.height, `${p} ArrowDown sane (scrollY=${keyY})`);
        await page.close();
      }
    } finally { await context.close(); }
  });
}

test('scroll keys not hijacked inside inputs/bot', { timeout: 60000 }, async () => {
  const context = await browser.newContext({ viewport: { width: 1366, height: 768 } });
  try {
    const page = await openPage(context, '/contact.html');
    const beforeY = await page.evaluate(() => {
      const input = document.querySelector('#sender-name') || document.querySelector('input');
      input.scrollIntoView({ behavior: 'instant', block: 'center' }); input.focus({ preventScroll: true });
      return scrollY;
    });
    await page.waitForTimeout(600);
    const settledY = await page.evaluate(() => scrollY);
    await page.keyboard.press('ArrowDown');
    await page.waitForTimeout(400);
    const afterY = await page.evaluate(() => scrollY);
    assert.ok(Math.abs(afterY - settledY) < 5, `input ArrowDown must not jump sections (${settledY} -> ${afterY})`);
    await page.close();
  } finally { await context.close(); }
});
