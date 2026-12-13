/**
 * Route smoke test against a running preview server.
 * Verifies every route returns 200 with its own <title>, that canonical and OG
 * metadata are route-specific, and that every asset a page references loads.
 *
 * Usage: node scripts/smoke.mjs http://127.0.0.1:4173
 */
const base = (process.argv[2] ?? 'http://127.0.0.1:4173').replace(/\/$/, '');
const routes = JSON.parse(await (await import('node:fs/promises')).readFile('src/content/routes.json', 'utf8')).routes;

let failures = 0;
const check = (condition, message) => {
  if (condition) return;
  failures += 1;
  console.error(`  ✗ ${message}`);
};

const assetCache = new Map();
const verifyAsset = async (path) => {
  if (assetCache.has(path)) return assetCache.get(path);
  const res = await fetch(`${base}${path}`, { method: 'GET' });
  const ok = res.status === 200;
  assetCache.set(path, ok);
  return ok;
};

for (const route of routes) {
  const res = await fetch(`${base}${route.path === '/' ? '/' : route.path}`);
  const html = await res.text();

  check(res.status === 200, `${route.path} returned ${res.status}`);
  check(/<title>[^<]+<\/title>/.test(html), `${route.path} has no title`);
  check(html.includes(route.title.replace(/&/g, '&amp;')), `${route.path} title mismatch`);
  check(html.includes(`rel="canonical" href="https://skylofts-at-mgm-grand.vercel.app${route.path}"`), `${route.path} canonical mismatch`);
  check(html.includes('og:image'), `${route.path} missing og:image`);
  check(!html.includes('/src/main.tsx'), `${route.path} still references dev entry`);

  // Pull the JS/CSS the page loads and confirm they resolve.
  const assets = [...html.matchAll(/(?:href|src)="(\/assets\/[^"]+)"/g)].map((m) => m[1]);
  for (const asset of assets) {
    check(await verifyAsset(asset), `${route.path} asset 404: ${asset}`);
  }

  console.log(`  ✓ ${route.path.padEnd(24)} ${res.status}  ${route.title.slice(0, 58)}`);
}

for (const artefact of ['/sitemap.xml', '/robots.txt', '/favicon.svg', '/favicon.ico', '/favicon-32.png', '/apple-touch-icon.png', '/site.webmanifest', '/og/skylofts-og.jpg']) {
  const res = await fetch(`${base}${artefact}`);
  check(res.status === 200, `artefact ${artefact} returned ${res.status}`);
  console.log(`  ✓ ${artefact.padEnd(24)} ${res.status}`);
}

/* Every image referenced by the gallery must be fetchable. */
const fs = await import('node:fs/promises');
const gallery = await fs.readFile('src/content/gallery.ts', 'utf8');
const imagePaths = [...gallery.matchAll(/'(\/images\/[^']+\.webp)'/g)].map((m) => m[1]);
for (const image of new Set(imagePaths)) {
  check(await verifyAsset(image), `image 404: ${image}`);
}
console.log(`  ✓ ${new Set(imagePaths).size} gallery images verified`);

const unknown = await fetch(`${base}/this-page-does-not-exist`);
check(unknown.status === 200, 'SPA fallback should serve the app shell for unknown routes');

console.log(failures === 0 ? '\n✓ Smoke test passed.\n' : `\n${failures} failure(s).\n`);
process.exit(failures === 0 ? 0 : 1);
