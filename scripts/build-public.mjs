import { cp, mkdir, readFile, rm } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const output = path.join(root, 'public-build');

// Public files are deliberately enumerated here. The demo pages are sourced
// from the public gallery registry and constrained to safe, flat HTML names.
const rootFiles = [
  'index.html',
  'projects.html',
  'services.html',
  'privacy.html',
  'terms.html',
  'security.html',
  'data-policy.html',
  'accessibility.html',
  '404.html',
  'industries/car-detailing.html',
  'industries/realtor.html',
  'industries/dental-clinic.html',
  'industries/cafe-bakery.html',
  'industries/salon.html',
  'tools.html',
  'links.html',
  'assets/js/contact-simple.js',
  'assets/css/site.css',
  'contact.html',
  'about.html',
  'googled6cb87aabbea33cf.html',
  'google6fa99e1a965ea8a9.html',
  'robots.txt',
  'sitemap.xml',
  'security.txt',
  '.well-known/security.txt',
  'api/conceptual-projects.json',
  'styles.css',
  'assets/vendor/boxicons/boxicons.min.css',
  'assets/vendor/boxicons/fonts/boxicons.woff2',
  'main.js',
  'ravana.webp',
  'favicon.ico',
  'favicon.png',
  'favicon.svg',
  'apple-touch-icon.png',
  'manifest.webmanifest',
  'assets/js/projects-data.js',
  'assets/js/gallery.js',
  'assets/js/firebase-init.js',
  'assets/js/contact-form.js',
  'assets/js/archive-nav.js',
  'assets/js/services-deck.js',
  'assets/js/lead-magnet.js',
  'assets/js/ravana-assistant.js',
  'assets/js/ravana-assistant-data.js',
  'assets/css/ravana-assistant.css',
  'assets/css/conversion.css',
  'assets/css/mobile.css',
  'assets/css/hero.css',
  'assets/img/hero-bakery-concept.webp',
  'assets/js/tools.js',
  'assets/js/conversion.js',
  'assets/img/ravana-logo.png',
  'assets/img/icon-192.png',
  'assets/img/icon-512.png',
  'assets/img/image_01_opt.webp',
  'assets/img/image_01_mobile.webp',
  'assets/img/image_01_mobile.jpg',
  'assets/img/image_01_1791448896391.jpg',
  'assets/img/ravana_banner_opt.webp',
  'assets/img/ravana_banner_1791448914226.jpg',
  'assets/img/work1.jpg',
  'assets/img/work2.jpg',
  'assets/img/work3.jpg',
  'assets/img/work4.jpg',
  'assets/img/work5.jpg',
  'assets/img/work6.jpg',
  'assets/img/2r-creations-client-work.webp',
  // Gallery cards use these root-relative image URLs.
  'work1.jpg',
  'work2.jpg',
  'work3.jpg',
  'work4.jpg',
  'work5.jpg',
  'work6.jpg',
];

const mappedFiles = [
  {
    source: 'src/assets/images/ravana_tech_logo_1792581937150.jpg',
    destination: 'assets/img/ravana_tech_logo_1792581937150.jpg',
  },
  {
    source: 'src/assets/images/ravana_tech_logo_opt.webp',
    destination: 'assets/img/ravana_tech_logo_opt.webp',
  },
];

await rm(output, { recursive: true, force: true });
await mkdir(output, { recursive: true });

for (const relativePath of rootFiles) {
  const dest = path.join(output, relativePath);
  await mkdir(path.dirname(dest), { recursive: true });
  await cp(path.join(root, relativePath), dest);
}
for (const { source, destination } of mappedFiles) {
  const dest = path.join(output, destination);
  await mkdir(path.dirname(dest), { recursive: true });
  await cp(path.join(root, source), dest);
}

const registry = await readFile(path.join(root, 'assets/js/projects-data.js'), 'utf8');
const demoNames = [...registry.matchAll(/"filename"\s*:\s*"([^"/\\]+\.html)"/g)]
  .map((match) => match[1]);
if (demoNames.length !== 50 || new Set(demoNames).size !== demoNames.length) {
  throw new Error(`Expected 50 unique gallery demo filenames, found ${demoNames.length}.`);
}

const demoDirectory = path.join(output, 'conceptual projects');
await mkdir(demoDirectory, { recursive: true });
for (const filename of demoNames) {
  if (!/^[\w .-]+\.html$/.test(filename)) {
    throw new Error(`Unsafe demo filename in gallery registry: ${filename}`);
  }
  const source = path.join(root, 'conceptual projects', filename);
  const destination = path.join(demoDirectory, filename);
  await cp(source, destination);
}

console.log(`Built public site at ${path.relative(root, output)} (${rootFiles.length + mappedFiles.length + demoNames.length} allowlisted files).`);
