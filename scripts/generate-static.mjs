/**
 * Build-time static generation.
 *
 * 1. Prerenders each route's <head> into its own index.html so that crawlers,
 *    link previews and direct deep links all get correct, route-specific
 *    metadata without running JavaScript.
 * 2. Emits sitemap.xml, robots.txt and a social share card.
 *
 * Runs as the final step of `npm run build`, after Vite has emitted the bundle.
 */
import { mkdir, readFile, writeFile, copyFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { execFile } from 'node:child_process';
import { promisify } from 'node:util';

const run = promisify(execFile);
const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const dist = join(root, 'dist');
const publicDir = join(root, 'public');

const routes = JSON.parse(await readFile(join(root, 'src/content/routes.json'), 'utf8'));

/**
 * Vite has already written the hashed bundle into dist/index.html. Use that as
 * the template — never the source index.html, and never a file this script has
 * previously rewritten — so the bundle tags are always current.
 */
const template = await readFile(join(dist, 'index.html'), 'utf8');
// VITE_SITE_URL lets each deployment target (GitHub Pages, preview URLs) write
// its own canonical host without editing the source of truth in routes.json.
const siteUrl = (process.env.VITE_SITE_URL ?? routes.siteUrl).replace(/\/$/, '');


const escape = (value) =>
  value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');

/** Every page gets the shared type-shape; each route overrides the specifics. */
const renderHead = (route) => {
  const canonical = `${siteUrl}${route.path === '/' ? '/' : route.path}`;
  const image = `${siteUrl}/og/skylofts-og.jpg`;
  return `
    <title>${escape(route.title)}</title>
    <link rel="canonical" href="${canonical}" />
    <meta name="description" content="${escape(route.description)}" />
    <meta property="og:type" content="website" />
    <meta property="og:site_name" content="SKYLOFTS at MGM Grand" />
    <meta property="og:title" content="${escape(route.title)}" />
    <meta property="og:description" content="${escape(route.description)}" />
    <meta property="og:url" content="${canonical}" />
    <meta property="og:image" content="${image}" />
    <meta property="og:image:width" content="1200" />
    <meta property="og:image:height" content="630" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="${escape(route.title)}" />
    <meta name="twitter:description" content="${escape(route.description)}" />
    <meta name="twitter:image" content="${image}" />
  `;
};

/* ---------------------------------------------------------------- icons --- */

const { drawMonogram } = await import('./lib/png.mjs');
await writeFile(join(publicDir, 'favicon-32.png'), drawMonogram(32));
await writeFile(join(publicDir, 'apple-touch-icon.png'), drawMonogram(180));
await writeFile(join(publicDir, 'favicon.ico'), drawMonogram(32));
console.log('[static] icons: favicon-32, apple-touch-icon, favicon.ico written');

/* ------------------------------------------------------------- og card --- */

const ogDir = join(publicDir, 'og');
await mkdir(ogDir, { recursive: true });
const ogCard = join(ogDir, 'skylofts-og.jpg');
const ogText = join(ogDir, '.og-text.png');
try {
  // A continuous vertical scrim (transparent at the top of the frame, ink at
  // the base) rather than banded rectangles, so the card reads as one image.
  await run('convert', [
    '-size', '1200x630', 'gradient:rgba(11,10,16,0)-rgba(11,10,16,0.94)',
    ogText,
  ], { maxBuffer: 1 << 26 });

  await run('convert', [
    join(publicDir, 'images/hero-loft-1600.jpg'),
    '-resize', '1200x630^',
    '-gravity', 'center',
    '-extent', '1200x630',
    '-modulate', '100,70,100',
    ogText,
    '-gravity', 'northwest',
    '-composite',
    '-gravity', 'southwest',
    '-fill', '#fbf8f3',
    '-font', 'DejaVu-Serif',
    '-pointsize', '56',
    '-annotate', '+72+186', 'Life is better up here.',
    '-fill', '#d2b078',
    '-font', 'DejaVu-Sans',
    '-pointsize', '17',
    '-annotate', '+74+128', 'S K Y L O F T S   A T   M G M   G R A N D',
    '-fill', '#b7b0bd',
    '-pointsize', '14',
    '-annotate', '+74+92', '3799 SOUTH LAS VEGAS BOULEVARD',
    '-quality', '88',
    ogCard,
  ], { maxBuffer: 1 << 26 });
  console.log('[static] og card: ok');
} catch (error) {
  console.warn('[static] og card skipped:', error.message.split('\n')[0]);
}

/* ------------------------------------------------------------- routes ---- */

for (const route of routes.routes) {
  const html = template
    .replace(/<title>.*?<\/title>\s*/s, '')
    .replace(/\s*<link rel="canonical"[^>]*\/>/, '')
    .replace(/\s*<meta name="description"[^>]*\/>/, '')
    .replace(/\s*<!-- route-meta -->/, '')
    .replace('</head>', `${renderHead(route)}  </head>`);

  const outDir = route.path === '/' ? dist : join(dist, route.path.replace(/^\//, ''));
  await mkdir(outDir, { recursive: true });
  await writeFile(join(outDir, 'index.html'), html, 'utf8');
}

/* Sparkline: plain 404.html for static hosts that need a file. */
await copyFile(join(dist, 'index.html'), join(dist, '404.html'));

/* ------------------------------------------------------------ sitemap ---- */

const today = new Date().toISOString().slice(0, 10);
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${routes.routes
  .map(
    (route) => `  <url>
    <loc>${siteUrl}${route.path === '/' ? '/' : route.path}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>${route.path === '/' ? 'monthly' : 'yearly'}</changefreq>
    <priority>${route.path === '/' ? '1.0' : '0.7'}</priority>
  </url>`,
  )
  .join('\n')}
</urlset>
`;
await writeFile(join(dist, 'sitemap.xml'), sitemap, 'utf8');

await writeFile(
  join(dist, 'robots.txt'),
  `# SKYLOFTS at MGM Grand — concept site
User-agent: *
Allow: /

Sitemap: ${siteUrl}/sitemap.xml
`,
  'utf8',
);

console.log(`[static] prerendered ${routes.routes.length} routes, sitemap and robots.txt`);
