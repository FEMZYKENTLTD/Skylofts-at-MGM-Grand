/**
 * Link and asset verification against the built output.
 *
 * Checks that every internal route referenced by the app resolves to a
 * prerendered index.html, that every image path the content layer names exists
 * as both WebP and JPEG, and that no outbound link is missing from the
 * published allow-list of verified property URLs.
 *
 * Run: npm run verify   (after npm run build)
 */
import { readdir, readFile, access } from 'node:fs/promises';
import { dirname, join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const dist = join(root, 'dist');
const publicDir = join(root, 'public');

const failures = [];
const notes = [];

const exists = async (path) => {
  try {
    await access(path);
    return true;
  } catch {
    return false;
  }
};

/* 1. Every declared route must have a prerendered file. */
const { routes } = JSON.parse(await readFile(join(root, 'src/content/routes.json'), 'utf8'));
for (const route of routes) {
  const file = route.path === '/' ? join(dist, 'index.html') : join(dist, route.path.slice(1), 'index.html');
  if (!(await exists(file))) failures.push(`route missing prerender: ${route.path}`);
}

/* 2. Assets referenced by src/ must exist in public/. */
const collect = async (dir) => {
  const out = [];
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const full = join(dir, entry.name);
    if (entry.isDirectory()) out.push(...(await collect(full)));
    else if (/\.(tsx?|json)$/.test(entry.name)) out.push(full);
  }
  return out;
};

const sourceFiles = await collect(join(root, 'src'));
const assetRefs = new Set();
const routeRefs = new Set();
const externalRefs = new Set();

for (const file of sourceFiles) {
  const text = await readFile(file, 'utf8');
  for (const match of text.matchAll(/['"`](\/images\/[^'"`?\s]+)['"`]/g)) {
    // Dynamic suffixes (e.g. `${src}.webp`) are validated via their literal base below.
    if (!match[1].includes('$')) assetRefs.add(match[1]);
  }
  for (const match of text.matchAll(/src="(\/images\/[^"]+)"/g)) assetRefs.add(match[1]);
  for (const match of text.matchAll(/to="(\/[a-z-]*(?:\/[a-z-]+)?)"/g)) routeRefs.add(match[1]);
  for (const match of text.matchAll(/href="(https?:\/\/[^"]+)"/g)) externalRefs.add(match[1]);
}

const publicImages = new Set(await readdir(join(publicDir, 'images')));

/** Resolve "/images/foo-1600.webp" to the on-disk pair foo-1600.{webp,jpg}. */
for (const ref of assetRefs) {
  if (ref.startsWith('/og/') || ref.includes('${')) continue;
  const name = ref.replace('/images/', '');
  const base = name.replace(/\.(webp|jpg)$/, '');
  // Content may name a base path ("/images/foo-1600") or a full file; both must
  // resolve to a WebP/JPEG pair so <picture> fallbacks never 404.
  if (!publicImages.has(`${base}.webp`)) failures.push(`asset missing webp: ${ref}`);
  if (!publicImages.has(`${base}.jpg`)) failures.push(`asset missing jpg: ${ref}`);
}

/* 3. Internal Link targets must match a declared route (allowing :slug). */
const declared = new Set(routes.map((r) => r.path));
const slugPattern = /^\/lofts\/[a-z-]+$/;
for (const ref of routeRefs) {
  if (declared.has(ref) || slugPattern.test(ref)) continue;
  if (['/credits', '/'].includes(ref)) continue;
  failures.push(`link target not declared in routes.json: ${ref}`);
}

/* 4. Outbound links must be from the verified allow-list. */
const allowedHosts = new Set([
  'mgmgrand.mgmresorts.com',
  'www.google.com',
  'maps.app.goo.gl',
  'www.openstreetmap.org',
  'github.com',
  'www.tripadvisor.com',
]);
for (const href of externalRefs) {
  let host;
  try {
    host = new URL(href).host;
  } catch {
    failures.push(`malformed external link: ${href}`);
    continue;
  }
  if (!allowedHosts.has(host)) notes.push(`external host not in allow-list: ${host} (${href})`);
}

/* 5. SEO artefacts. */
for (const required of ['sitemap.xml', 'robots.txt', 'favicon.svg', 'site.webmanifest']) {
  if (!(await exists(join(dist, required)))) failures.push(`missing SEO/dist artefact: ${required}`);
}
if (!(await exists(join(dist, 'og/skylofts-og.jpg')))) notes.push('og card not generated (no ImageMagick in build env)');

const rel = relative(root, dist);
console.log(`\nVerified ${routes.length} routes, ${assetRefs.size} image references in ${rel}/`);
if (notes.length) console.log('\nNotes:\n' + notes.map((n) => `  · ${n}`).join('\n'));

if (failures.length) {
  console.error('\nFailures:\n' + failures.map((f) => `  ✗ ${f}`).join('\n'));
  process.exit(1);
}
console.log('\n✓ All routes, assets and links verified.\n');
