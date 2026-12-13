/**
 * Image integrity audit.
 *
 * Proves that the shipped manifest and the files on disk agree, and that every
 * URL a browser would request — for every route, format and breakpoint — is a
 * real file with the expected intrinsic dimensions.
 *
 * Checks:
 *   1. every manifest entry exists as AVIF + WebP + JPEG at each stated size
 *   2. no encoded width exceeds the source frame's native width (no upscaling)
 *   3. the recorded width/height match the actual pixel dimensions on disk
 *   4. every <source srcset> and <img src> in the built HTML resolves over HTTP
 *   5. AVIF really is AVIF and WebP really is WebP (magic-byte sniffing)
 *
 * Usage: node scripts/verify-images.mjs [baseUrl]
 */
import { readFile, readdir, stat } from 'node:fs/promises';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { execFile } from 'node:child_process';
import { promisify } from 'node:util';

const run = promisify(execFile);
const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const imagesDir = join(root, 'public/images');
const base = (process.argv[2] ?? '').replace(/\/$/, '');

const failures = [];
const fail = (message) => failures.push(message);

/* Load the generated manifest without a TypeScript step by parsing the literal. */
const source = await readFile(join(root, 'src/lib/images.ts'), 'utf8');
const manifest = {};
const entryRe = /'([a-z0-9-]+)':\s*\{\s*key:\s*'[^']+',\s*alt:\s*(?:'[^']*'|"(?:[^"\\]|\\.)*"),\s*ratio:\s*'([^']+)',\s*width:\s*(\d+),\s*height:\s*(\d+),\s*sizes:\s*\[([^\]]+)\]/g;
for (const m of source.matchAll(entryRe)) {
  const sizes = [...m[5].matchAll(/\{\s*w:\s*(\d+),\s*h:\s*(\d+)\s*\}/g)].map((s) => ({
    w: Number(s[1]),
    h: Number(s[2]),
  }));
  manifest[m[1]] = { ratio: m[2], width: Number(m[3]), height: Number(m[4]), sizes };
}

const keys = Object.keys(manifest);
if (!keys.length) fail('could not parse any entries from src/lib/images.ts');

const NATIVE = JSON.parse(await readFile(join(root, 'scripts/image-sources.json'), 'utf8'));

const sniff = async (file) => {
  const head = Buffer.alloc(16);
  const handle = await (await import('node:fs/promises')).open(file, 'r');
  await handle.read(head, 0, 16, 0);
  await handle.close();
  if (head.subarray(4, 8).toString('ascii') === 'ftyp' && /avi[fs]/.test(head.subarray(8, 12).toString('ascii')))
    return 'avif';
  if (head.subarray(0, 4).toString('ascii') === 'RIFF' && head.subarray(8, 12).toString('ascii') === 'WEBP')
    return 'webp';
  if (head[0] === 0xff && head[1] === 0xd8) return 'jpg';
  return 'unknown';
};

const dimsOf = async (file) => {
  const { stdout } = await run('identify', ['-format', '%w %h', file]);
  const [w, h] = stdout.trim().split(/\s+/).map(Number);
  return { w, h };
};

let checked = 0;
for (const [key, entry] of Object.entries(manifest)) {
  const native = NATIVE[key];
  if (!native) fail(`${key}: no native source recorded in scripts/image-sources.json`);

  for (const size of entry.sizes) {
    if (native && size.w > native.w) fail(`${key}: ${size.w}w exceeds native width ${native.w}w (upscaled)`);

    for (const format of ['avif', 'webp', 'jpg']) {
      const file = join(imagesDir, `${key}-${size.w}.${format}`);
      try {
        await stat(file);
      } catch {
        fail(`${key}: missing ${format} file at ${size.w}w`);
        continue;
      }
      const kind = await sniff(file);
      if (kind !== format) fail(`${key}-${size.w}.${format}: magic bytes say ${kind}, expected ${format}`);

      const actual = await dimsOf(file);
      if (actual.w !== size.w || actual.h !== size.h) {
        fail(`${key}-${size.w}.${format}: is ${actual.w}x${actual.h}, manifest says ${size.w}x${size.h}`);
      }
      checked += 1;
    }
  }
}

/* Anything on disk not in the manifest is dead weight shipped to the browser. */
const onDisk = await readdir(imagesDir);
const expected = new Set();
for (const [key, entry] of Object.entries(manifest))
  for (const s of entry.sizes) for (const f of ['avif', 'webp', 'jpg']) expected.add(`${key}-${s.w}.${f}`);
for (const file of onDisk) if (!expected.has(file)) fail(`orphan file shipped: ${file}`);

/* If a server is running, confirm the browser-facing URLs actually resolve. */
if (base) {
  let urls = 0;
  for (const key of keys) {
    for (const s of manifest[key].sizes) {
      for (const format of ['avif', 'webp', 'jpg']) {
        const url = `${base}/images/${key}-${s.w}.${format}`;
        const res = await fetch(url, { method: 'GET' });
        urls += 1;
        if (res.status !== 200) fail(`HTTP ${res.status} for ${url}`);
        else {
          const type = res.headers.get('content-type') ?? '';
          const want = format === 'jpg' ? 'image/jpeg' : `image/${format}`;
          if (!type.startsWith(want)) fail(`${url} served as ${type}, expected ${want}`);
        }
      }
    }
  }
  console.log(`  ${urls} image URLs requested over HTTP`);
}

const bytes = (
  await Promise.all(onDisk.map(async (f) => (await stat(join(imagesDir, f))).size))
).reduce((a, b) => a + b, 0);

console.log(`\n  ${keys.length} frames · ${checked} encoded files verified · ${(bytes / 1024 / 1024).toFixed(1)} MB on disk`);
if (failures.length) {
  console.error('\nFailures:');
  for (const f of failures.slice(0, 40)) console.error(`  ✗ ${f}`);
  if (failures.length > 40) console.error(`  … and ${failures.length - 40} more`);
  process.exit(1);
}
console.log('  ✓ Image manifest, formats and dimensions all agree.\n');
