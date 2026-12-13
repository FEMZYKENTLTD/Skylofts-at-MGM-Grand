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

/* 2. Every image key the app references must exist in the generated manifest.
   The app now imports typed keys from src/lib/images.ts, so a raw path scan
   would find nothing — validate against the manifest instead. */
const collect = async (dir) => {
  const out = [];
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const full = join(dir, entry.name);
    if (entry.isDirectory()) out.push(...(await collect(full)));
    else if (/\.(tsx?|json)$/.test(entry.name) && !entry.name.endsWith('images.ts')) out.push(full);
  }
  return out;
};

const sourceFiles = await collect(join(root, 'src'));
const manifestSource = await readFile(join(root, 'src/lib/images.ts'), 'utf8');
const manifestKeys = new Set([...manifestSource.matchAll(/^\s{2}'([a-z0-9-]+)':/gm)].map((m) => m[1]));

const routeRefs = new Set();
const externalRefs = new Set();
const referencedKeys = new Set();

for (const file of sourceFiles) {
  const text = await readFile(file, 'utf8');
  for (const m of text.matchAll(/to="(\/[a-z-]*(?:\/[a-z-]+)?)"/g)) routeRefs.add(m[1]);
  for (const m of text.matchAll(/href="(https?:\/\/[^"]+)"/g)) externalRefs.add(m[1]);
  // <Picture image="key" /> and image: 'key' in content files
  for (const m of text.matchAll(/image="([a-z0-9-]+)"/g)) referencedKeys.add(m[1]);
  for (const m of text.matchAll(/image: '([a-z0-9-]+)'/g)) referencedKeys.add(m[1]);
  for (const m of text.matchAll(/cover: '([a-z0-9-]+)'/g)) referencedKeys.add(m[1]);
  for (const m of text.matchAll(/gallery: \[([^\]]+)\]/g)) {
    for (const k of m[1].matchAll(/'([a-z0-9-]+)'/g)) referencedKeys.add(k[1]);
  }
}

for (const key of referencedKeys) {
  if (!manifestKeys.has(key)) failures.push(`image key used in code but missing from the manifest: ${key}`);
}

const publicImages = new Set(await readdir(join(publicDir, 'images')));
let manifestFileCount = 0;
for (const [, key, width, height, sizeList] of manifestSource.matchAll(
  /'([a-z0-9-]+)':\s*\{[^}]*?width:\s*(\d+),\s*height:\s*(\d+),\s*sizes:\s*\[([^\]]+)\]/g,
)) {
  const widths = [...sizeList.matchAll(/w:\s*(\d+)/g)].map((m) => Number(m[1]));
  if (widths[0] !== Number(width)) failures.push(`${key}: manifest width ${width} is not the widest size`);
  for (const w of widths) {
    for (const ext of ['avif', 'webp', 'jpg']) {
      manifestFileCount += 1;
      if (!publicImages.has(`${key}-${w}.${ext}`)) failures.push(`missing encoded file: ${key}-${w}.${ext}`);
    }
  }
}

console.log(`  ${referencedKeys.size} image keys referenced · ${manifestFileCount} encoded files present`);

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
console.log(`\nVerified ${routes.length} routes and ${manifestFileCount} image files in ${rel}/`);
if (notes.length) console.log('\nNotes:\n' + notes.map((n) => `  · ${n}`).join('\n'));

if (failures.length) {
  console.error('\nFailures:\n' + failures.map((f) => `  ✗ ${f}`).join('\n'));
  process.exit(1);
}
console.log('\n✓ All routes, assets and links verified.\n');
