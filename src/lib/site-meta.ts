import routesData from '../content/routes.json';

export type RouteMeta = { path: string; title: string; description: string };

export const SITE_URL: string = routesData.siteUrl;
export const ROUTES: RouteMeta[] = routesData.routes;

export const routeMeta = (path: string): RouteMeta =>
  ROUTES.find((route) => route.path === path) ?? {
    path,
    title: 'SKYLOFTS at MGM Grand',
    description: 'Two-storey lofts on the top two floors of MGM Grand, Las Vegas.',
  };
