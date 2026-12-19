import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { createHash } from 'node:crypto';

const init = readFileSync(new URL('../assets/js/firebase-init.js', import.meta.url), 'utf8');
const index = readFileSync(new URL('../index.html', import.meta.url), 'utf8');
const firebaseJson = JSON.parse(readFileSync(new URL('../firebase.json', import.meta.url), 'utf8'));

test('App Check uses ReCaptchaEnterpriseProvider with auto-refresh, failure-safe', () => {
  assert.match(init, /ReCaptchaEnterpriseProvider/);
  assert.match(init, /isTokenAutoRefreshEnabled: true/);
  assert.match(init, /initAppCheck\(appInstance\)\.catch\(\(\) => \{\}\)/);
  assert.match(init, /APP_CHECK_SITE_KEY = "6L[-\w]+"/); // real public reCAPTCHA Enterprise site key
  assert.doesNotMatch(init, /__APP_CHECK_SITE_KEY_PLACEHOLDER__/);
  assert.match(init, /includes\("PLACEHOLDER"\)/); // placeholder guard retained, never break leads
});

test('importmap exposes firebase/app-check same pinned version', () => {
  assert.match(index, /"firebase\/app-check": "https:\/\/www\.gstatic\.com\/firebasejs\/10\.8\.0\/firebase-app-check\.js"/);
});

test('main CSP allows reCAPTCHA Enterprise and importmap hash matches', () => {
  const policies = JSON.stringify(firebaseJson);
  const main = policies.match(/default-src 'self'; script-src[^"]*/)[0];
  assert.match(main, /script-src[^;]*https:\/\/www\.google\.com/);
  assert.match(main, /connect-src[^;]*firebaseappcheck\.googleapis\.com/);
  assert.match(main, /frame-src 'self' https:\/\/www\.google\.com/);
  const importmap = index.match(/<script type="importmap">([\s\S]*?)<\/script>/)[1];
  const hash = createHash('sha256').update(importmap).digest('base64');
  assert.ok(main.includes(`'sha256-${hash}'`), 'CSP hash must match importmap content');
});
