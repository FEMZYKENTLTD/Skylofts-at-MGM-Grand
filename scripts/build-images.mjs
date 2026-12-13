/**
 * Image pipeline.
 *
 * Rebuilds every shipped derivative from the native source frames in
 * `image-search/` (kept out of Git) and regenerates `src/lib/images.ts`.
 *
 * Rules enforced here:
 *   · never upscale past a frame's native resolution
 *   · always emit AVIF + WebP + a baseline JPEG for every size
 *   · write the true intrinsic width/height for each size so the UI can reserve
 *     space and never shift layout
 *
 * Usage: node scripts/build-images.mjs [--src <dir>]
 */
import { execFile } from 'node:child_process';
import { mkdir, readdir, rm, stat, writeFile } from 'node:fs/promises';
import { promisify } from 'node:util';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const run = promisify(execFile);
const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const OUT = join(root, 'public/images');
const srcArg = process.argv.indexOf('--src');
const SRC = srcArg > -1 ? join(root, process.argv[srcArg + 1]) : join(root, 'image-search');

/**
 * key → { src, ratio, widths, alt }
 * `ratio` is the crop every derivative is cut to. Widths above the native frame
 * width are skipped silently, so this list can stay generous.
 */
const FRAMES = [
  ['hero-loft', 'skylofts-at-mgm-grand-staircase-two-stor-2.jpg', '16/9', [1900, 1400, 900], 'The double-height living level of a SKYLOFTS loft, with a linen sectional, glass-topped table and floor-to-ceiling windows looking over the Las Vegas Strip'],
  ['hero-loft-tall', 'skylofts-at-mgm-grand-staircase-two-stor-2.jpg', '4/5', [1400, 900], 'A SKYLOFTS living level in portrait, with armchairs, a glass coffee table and a staircase rising to the bedroom floor'],
  ['lounge-dark', 'skylofts-mgm-grand-las-vegas-loft-suite--1.jpg', '16/9', [1600, 1200, 800], 'A SKYLOFTS living level at night: a linen sectional, a glass-topped coffee table and a staircase rising to the dining level'],
  ['lounge-dark-tall', 'skylofts-mgm-grand-las-vegas-loft-suite--1.jpg', '3/4', [900, 600], 'The living level of a SKYLOFTS loft at night, looking toward the private staircase'],
  ['loft-atrium', 'skylofts-at-mgm-grand-staircase-two-stor-1.jpg', '3/2', [1800, 1200, 700], 'A double-height loft photographed from the mezzanine, looking down over the dining table, checkered marble floor and lounge seating'],
  ['loft-atrium-wide', 'skylofts-at-mgm-grand-staircase-two-stor-1.jpg', '16/9', [1800, 1200], 'The full double-height volume of a SKYLOFTS loft, seen from the upper floor'],
  ['loft-stair', 'skylofts-at-mgm-grand-las-vegas-two-stor-1.webp', '16/10', [1200, 800, 600], 'A chrome and glass staircase rising past floor-to-ceiling windows in a two-storey loft'],
  ['loft-stair-tall', 'skylofts-at-mgm-grand-las-vegas-two-stor-1.webp', '3/4', [750, 500], 'The private staircase of a SKYLOFTS loft, with a black and white tiled floor'],
  ['loft-living', 'skylofts-at-mgm-grand-staircase-two-stor-2.jpg', '3/2', [1800, 1200, 700], 'A sunlit living room with cream sofas, a glass-topped coffee table and a staircase to the upper floor'],
  ['loft-living-wide', 'skylofts-at-mgm-grand-staircase-two-stor-2.jpg', '16/9', [1800, 1200], 'The living room of a SKYLOFTS loft with Strip-facing windows and layered rugs'],
  ['loft-living-tall', 'skylofts-at-mgm-grand-staircase-two-stor-2.jpg', '3/4', [1000, 700], 'Armchairs and a glass coffee table beside full-height glazing in a SKYLOFTS loft'],
  ['loft-lounge', 'skylofts-at-mgm-grand-las-vegas-two-stor-2.jpg', '3/2', [760, 600], 'A quiet lounge with cream armchairs, a marble-topped side table and full-height glazing'],
  ['bedroom-king', 'skylofts-mgm-grand-las-vegas-bedroom-flo-1.jpg', '4/3', [1024, 800, 600], 'A king bedroom with white linen, a dark timber headboard and a full-width window showing the Las Vegas skyline'],
  ['bedroom-double', 'skylofts-mgm-grand-las-vegas-bedroom-flo-5.jpg', '3/2', [568, 400], 'Two queen beds dressed in white linen, with the city at dusk outside the window'],
  ['bath-spa', 'skylofts-mgm-grand-bathroom-infinity-edg-3.jpg', '4/3', [1800, 1200, 700], 'A spa bathroom with a deep soaking tub, limestone tiling and a glass mosaic feature wall'],
  ['bath-spa-portrait', 'skylofts-mgm-grand-bathroom-infinity-edg-3.jpg', '3/4', [1350, 900], 'An infinity edge spa tub beneath a mosaic wall in a SKYLOFTS bathroom'],
  ['bath-tub', 'skylofts-mgm-grand-bathroom-infinity-edg-4.webp', '2/1', [1200, 800], 'An infinity edge spa tub with illuminated water and a mosaic feature wall'],
  ['dining', 'skylofts-mgm-grand-dining-area-loft-tabl-4.webp', '16/9', [1200, 900, 600], 'A long dining table set for six beside a window with views over the Las Vegas Strip'],
  ['loft-media', 'skylofts-at-mgm-grand-las-vegas-two-stor-5.jpg', '4/3', [1000, 600], 'A media corner with a television on a stand, dark lounge chairs and a black and white tiled floor'],
  ['tower-exterior', 'mgm-grand-las-vegas-exterior-hotel-tower-3.jpg', '16/9', [2000, 1400, 800], 'MGM Grand at dusk, its green-glass towers glowing behind the resort entrance and marquee'],
  ['tower-portrait', 'mgm-grand-las-vegas-exterior-hotel-tower-3.jpg', '4/5', [1500, 1000, 600], 'The MGM Grand tower rising above South Las Vegas Boulevard at dusk'],
  ['strip-aerial', 'las-vegas-strip-skyline-aerial-sunset-mo-1.webp', '3/2', [600, 400], 'An aerial view of the Las Vegas Strip at sunset, with illuminated resorts and the desert mountains beyond'],
];

const dims = async (file) => {
  const { stdout } = await run('identify', ['-format', '%w %h', file]);
  const [w, h] = stdout.trim().split(/\s+/).map(Number);
  return { w, h };
};

const encode = async (src, out, w, h, format) => {
  const resize = `${w}x${h}^`;
  const args = [src, '-auto-orient', '-resize', resize, '-gravity', 'center', '-extent', `${w}x${h}`, '-strip'];
  if (format === 'webp') args.push('-quality', '82', '-define', 'webp:method=6', `${out}.webp`);
  else if (format === 'jpg') args.push('-quality', '80', '-sampling-factor', '4:2:0', `${out}.jpg`);
  else args.push('-quality', '58', '-define', 'heic:speed=5', `${out}.avif`);
  await run('convert', args, { maxBuffer: 1 << 26 });
};

await mkdir(OUT, { recursive: true });

const manifest = [];
for (const [key, source, ratio, widths, alt] of FRAMES) {
  const src = join(SRC, source);
  const native = await dims(src);
  const [rw, rh] = ratio.split('/').map(Number);
  const sizes = [];
  const seen = new Set();

  for (const wanted of widths) {
    if (wanted > native.w) continue; // never upscale
    let w = wanted;
    let h = Math.round((w * rh) / rw);
    if (h > native.h) {
      h = native.h;
      w = Math.round((h * rw) / rh);
    }
    if (w < 320 || seen.has(w)) continue;
    seen.add(w);
    sizes.push({ w, h });
  }

  for (const { w, h } of sizes) {
    const out = join(OUT, `${key}-${w}`);
    await encode(src, out, w, h, 'webp');
    await encode(src, out, w, h, 'jpg');
    await encode(src, out, w, h, 'avif');
  }

  manifest.push({ key, native: `${native.w}x${native.h}`, ratio, alt, sizes });
  console.log(
    `  ${key.padEnd(20)} ${String(native.w).padStart(5)}×${String(native.h).padEnd(5)} → ${sizes
      .map((s) => `${s.w}×${s.h}`)
      .join(', ')}`,
  );
}

/* Remove derivatives that are no longer described by FRAMES. */
const expected = new Set();
for (const entry of manifest) {
  for (const s of entry.sizes) {
    for (const ext of ['avif', 'webp', 'jpg']) expected.add(`${entry.key}-${s.w}.${ext}`);
  }
}
let removed = 0;
for (const file of await readdir(OUT)) {
  if (expected.has(file)) continue;
  await rm(join(OUT, file));
  removed += 1;
}

const largest = manifest.map((m) => m.sizes[0]);
const header = `/**
 * AUTO-GENERATED by scripts/build-images.mjs — do not edit by hand.
 *
 * Every size listed here exists on disk as AVIF, WebP and JPEG and was encoded
 * at or below its source frame's native resolution, so the intrinsic
 * width/height below are truthful and no image is ever upscaled.
 */

export type ImageKey = keyof typeof IMAGES;

export type ImageSize = { w: number; h: number };

export type ImageEntry = {
  key: string;
  alt: string;
  ratio: string;
  width: number;
  height: number;
  sizes: readonly ImageSize[];
};

export const IMAGES = {`;

const body = manifest
  .map((entry) => {
    const first = entry.sizes[0];
    return `  '${entry.key}': {
    key: '${entry.key}',
    alt: ${JSON.stringify(entry.alt)},
    ratio: '${entry.ratio}',
    width: ${first.w},
    height: ${first.h},
    sizes: [${entry.sizes.map((s) => `{ w: ${s.w}, h: ${s.h} }`).join(', ')}],
  },`;
  })
  .join('\n');

const footer = `} as const satisfies Record<string, ImageEntry>;

/** Widest encoded width for a key — used for the \`src\` fallback. */
export const largestOf = (key: ImageKey): ImageSize => IMAGES[key].sizes[0];

/** Real aspect ratio as a CSS-ready percentage string. */
export const ratioOf = (key: ImageKey) => IMAGES[key].ratio;

/** A srcset for one encoded format. */
export const srcSetFor = (key: ImageKey, format: 'avif' | 'webp' | 'jpg') =>
  IMAGES[key].sizes.map((s) => \`/images/\${key}-\${s.w}.\${format} \${s.w}w\`).join(', ');
`;

await writeFile(join(root, 'src/lib/images.ts'), `${header}\n${body}\n${footer}`, 'utf8');

/* Record native frame sizes so the verifier can prove nothing was upscaled.
   Emitted by the build so it can never fall out of step with the frames. */
const natives = Object.fromEntries(
  manifest.map((entry) => {
    const [w, h] = entry.native.split('x').map(Number);
    return [entry.key, { w, h, ratio: entry.ratio }];
  }),
);
await writeFile(join(root, 'scripts/image-sources.json'), `${JSON.stringify(natives, null, 2)}\n`, 'utf8');

const totalBytes = (
  await Promise.all(
    (await readdir(OUT)).map(async (f) => (await stat(join(OUT, f))).size),
  )
).reduce((a, b) => a + b, 0);

console.log(`\n  ${manifest.length} frames · ${expected.size} files · ${(totalBytes / 1024 / 1024).toFixed(1)} MB`);
console.log(`  removed ${removed} stale file(s)`);
console.log(`  wrote src/lib/images.ts · largest frames: ${largest.map((s) => `${s.w}w`).join(', ')}\n`);
