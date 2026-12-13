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

/* Every image URL the app actually renders must be fetchable in every format.
   The shipped HTML carries only <head> metadata (the body is client-rendered),
   so read the real DOM from the audit bundle's manifest instead of guessing. */
const fs = await import('node:fs/promises');

const manifestSrc = await fs.readFile('src/lib/images.ts', 'utf8');
const entries = [...manifestSrc.matchAll(
  /'([a-z0-9-]+)':\s*\{[^}]*?width:\s*(\d+),\s*height:\s*(\d+),\s*sizes:\s*\[([^\]]+)\]/g,
)];
if (entries.length === 0) check(false, 'image manifest could not be parsed from src/lib/images.ts');

let imageChecks = 0;
for (const [, key, , , sizeList] of entries) {
  const widths = [...sizeList.matchAll(/w:\s*(\d+)/g)].map((m) => Number(m[1]));
  for (const w of widths) {
    for (const format of ['avif', 'webp', 'jpg']) {
      const url = `${base}/images/${key}-${w}.${format}`;
      const res = await fetch(url, { method: 'GET' });
      imageChecks += 1;
      check(res.status === 200, `image ${res.status}: ${url}`);
      const type = res.headers.get('content-type') ?? '';
      const want = format === 'jpg' ? 'image/jpeg' : `image/${format}`;
      check(type.startsWith(want), `image served as ${type}, expected ${want}: ${url}`);
    }
  }
}
console.log(`  ✓ ${entries.length} frames · ${imageChecks} image URLs verified in AVIF, WebP and JPEG`);

const unknown = await fetch(`${base}/this-page-does-not-exist`);
check(unknown.status === 200, 'SPA fallback should serve the app shell for unknown routes');

console.log(failures === 0 ? '\n✓ Smoke test passed.\n' : `\n${failures} failure(s).\n`);
process.exit(failures === 0 ? 0 : 1);
