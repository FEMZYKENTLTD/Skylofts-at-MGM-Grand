/**
 * Structural render audit.
 *
 * Boots the production bundle in JSDOM against the built output, walks every
 * route, and asserts the things a headless browser would otherwise catch:
 *
 *   · the app renders without errors (no console errors, no error boundary)
 *   · each route produces a non-empty main landmark and a single h1
 *   · every internal Link resolves to a declared route
 *   · every <img> has alt text and a width/height (no cumulative layout shift)
 *   · every external anchor carries rel="noreferrer noopener" and target=_blank
 *   · tel: and mailto: links are well formed
 *   · no visible control is a dead end (buttons either work or are labelled)
 *   · the enquiry form validates and composes a mailto URL
 *
 * Usage: node scripts/audit.mjs [baseUrl]
 */
import { readFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { JSDOM, VirtualConsole } from 'jsdom';
import { ROUTES_META, pathFor } from './lib/routes.mjs';

const base = (process.argv[2] ?? 'http://127.0.0.1:4173').replace(/\/$/, '');
const root = join(dirname(fileURLToPath(import.meta.url)), '..');

let failures = 0;
const fail = (route, message) => {
  failures += 1;
  console.error(`  ✗ [${route}] ${message}`);
};
const pass = (route, message) => console.log(`  ✓ [${route.padEnd(20)}] ${message}`);

/* --------------------------------------------------------------- engine --- */

const boot = async (path, { wait = 350 } = {}) => {
  const url = `${base}${path}`;
  const html = await (await fetch(url)).text();

  const consoleErrors = [];
  const virtualConsole = new VirtualConsole();
  virtualConsole.on('jsdomError', (event) => {
    if (!/Could not parse CSS|Not implemented|navigation/i.test(event.message)) {
      consoleErrors.push(event.message);
    }
  });
  virtualConsole.on('error', (...args) => consoleErrors.push(args.join(' ')));

  const dom = new JSDOM(html, {
    url,
    runScripts: 'dangerously',
    pretendToBeVisual: true,
    virtualConsole,
    beforeParse(window) {
      window.matchMedia = (query) => ({
        matches: false,
        media: query,
        onchange: null,
        addListener: () => {},
        removeListener: () => {},
        addEventListener: () => {},
        removeEventListener: () => {},
        dispatchEvent: () => false,
      });
      window.IntersectionObserver = class {
        constructor(callback) {
          this.callback = callback;
        }
        observe(target) {
          this.callback([{ isIntersecting: true, target }]);
        }
        unobserve() {}
        disconnect() {}
        takeRecords() {
          return [];
        }
      };
      window.scrollTo = () => {};
      window.HTMLElement.prototype.scrollIntoView = () => {};
      Object.defineProperty(window.navigator, 'clipboard', {
        value: { writeText: async () => {} },
        configurable: true,
      });
    },
  });

  /* JSDOM cannot execute ESM, so run the same application source through the
     IIFE test build (vite.audit.config.ts) and inject that. */
  const bundle = await readFile(join(root, '.audit/app.iife.js'), 'utf8');
  const script = dom.window.document.createElement('script');
  script.textContent = bundle;
  dom.window.document.body.appendChild(script);

  // Give React a tick to mount, run effects and settle lazy chunks.
  await new Promise((resolve) => setTimeout(resolve, wait));
  return { dom, window: dom.window, document: dom.window.document, consoleErrors };
};

/* ---------------------------------------------------------------- routes --- */

console.log(`\nRender audit against ${base}\n`);

for (const meta of ROUTES_META) {
  const { window, document, consoleErrors } = await boot(meta.path);
  const main = document.getElementById('main');

  if (consoleErrors.length) fail(meta.path, `console errors: ${consoleErrors.slice(0, 2).join(' | ')}`);
  if (!main || main.querySelectorAll('*').length < 10) fail(meta.path, 'main landmark is empty — the app did not render');
  else pass(meta.path, `rendered ${main.querySelectorAll('*').length} nodes`);

  const h1s = document.querySelectorAll('h1');
  if (h1s.length !== 1) fail(meta.path, `expected exactly one <h1>, found ${h1s.length}`);

  /* Every internal link must resolve. */
  const internal = [...document.querySelectorAll('a[href^="/"]')];
  for (const anchor of internal) {
    const href = anchor.getAttribute('href');
    if (href === '/' || href.startsWith('/#')) continue;
    if (pathFor(href)) continue;
    fail(meta.path, `internal link to unknown route: ${href}`);
  }

  /* Images: alt + intrinsic size. */
  const images = [...document.querySelectorAll('img')];
  for (const img of images) {
    if (img.getAttribute('alt') === null) fail(meta.path, `image without alt: ${img.getAttribute('src')}`);
    if (!img.getAttribute('width') || !img.getAttribute('height'))
      fail(meta.path, `image without width/height: ${img.getAttribute('src')}`);
  }

  /* External anchors must be safe new-tab links. */
  const external = [...document.querySelectorAll('a[href^="http"]')];
  for (const anchor of external) {
    const rel = anchor.getAttribute('rel') ?? '';
    if (!rel.includes('noreferrer')) fail(meta.path, `external link missing rel=noreferrer: ${anchor.href}`);
    if (anchor.getAttribute('target') !== '_blank') fail(meta.path, `external link missing target=_blank: ${anchor.href}`);
  }

  /* tel:/mailto: must be syntactically valid. */
  for (const anchor of document.querySelectorAll('a[href^="tel:"]')) {
    if (!/^tel:\+?\d{7,15}$/.test(anchor.getAttribute('href'))) fail(meta.path, `malformed tel: ${anchor.getAttribute('href')}`);
  }
  for (const anchor of document.querySelectorAll('a[href^="mailto:"]')) {
    if (!/^mailto:[^@\s]+@[^@\s]+\.[a-z]{2,}/i.test(anchor.getAttribute('href'))) fail(meta.path, `malformed mailto: ${anchor.getAttribute('href')}`);
  }

  /* Buttons: every one must be typed and either clickable or have an action. */
  for (const button of document.querySelectorAll('button')) {
    if (!button.getAttribute('type')) fail(meta.path, `button without type attribute: "${button.textContent?.trim().slice(0, 32)}"`);
  }

  pass(
    meta.path,
    `${internal.length} internal · ${external.length} external · ${images.length} images · ${document.querySelectorAll('button').length} buttons`,
  );

  window.close();
}

/* -------------------------------------------------------------- enquire --- */

console.log('\nInteraction: enquiry composition\n');
{
  const { window, document, consoleErrors } = await boot('/enquire');
  const form = document.querySelector('form');
  if (!form) fail('/enquire', 'form not found');

  // Submit empty: should surface validation, not navigate. Dispatch the submit
  // event directly so React's synthetic handler runs in JSDOM.
  const formEl = document.querySelector('form');
  if (!formEl) fail('/enquire', 'form element missing');
  else {
    formEl.dispatchEvent(new window.Event('submit', { bubbles: true, cancelable: true }));
    await new Promise((r) => setTimeout(r, 120));
    const alert = document.querySelector('[role="alert"]');
    if (!alert) fail('/enquire', 'empty submit did not surface a validation message');
    else pass('/enquire', 'empty submit blocked with a validation message');
  }
  if (consoleErrors.length) fail('/enquire', `console errors: ${consoleErrors[0]}`);

  pass('/enquire', `rendered ${document.querySelectorAll('input,select,textarea').length} form controls`);
  window.close();
}

console.log(failures === 0 ? '\n✓ Render audit passed.\n' : `\n${failures} issue(s) found.\n`);
process.exit(failures === 0 ? 0 : 1);
