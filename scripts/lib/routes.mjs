import { readFile } from 'node:fs/promises';

const data = JSON.parse(await readFile(new URL('../../src/content/routes.json', import.meta.url), 'utf8'));

export const ROUTES_META = data.routes;

/** Resolve an internal href to the declared route that serves it. */
export const pathFor = (href) => {
  const clean = href.split('#')[0].replace(/\/$/, '') || '/';
  const exact = ROUTES_META.find((route) => route.path === clean);
  if (exact) return exact;
  if (/^\/lofts\/[a-z-]+$/.test(clean)) return ROUTES_META.find((route) => route.path === '/lofts');
  return undefined;
};
