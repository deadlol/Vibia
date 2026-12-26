import { Lang } from '../types';

export type AppRoute = 'home' | 'pricing';

export interface ParsedRoute {
  route: AppRoute;
  isArabicEdition: boolean;
}

/**
 * Pure URL parser supporting both the default Persian/English site (/, /pricing)
 * and the standalone Arabic edition (/ar, /ar/pricing).
 */
export function parseRouteLocation(pathname: string, hash = ''): ParsedRoute {
  const normalizedPath = pathname.toLowerCase().replace(/\/+$/, '') || '/';
  const normalizedHash = hash.toLowerCase();

  const isArabicEdition =
    normalizedPath === '/ar' || normalizedPath.startsWith('/ar/');

  const subPath = isArabicEdition
    ? normalizedPath.slice(3) || '/'
    : normalizedPath;

  const isPricing =
    subPath === '/pricing' ||
    subPath.startsWith('/pricing/') ||
    subPath === '/plans' ||
    subPath.startsWith('/plans/') ||
    subPath === '/salon' ||
    subPath.startsWith('/salon/') ||
    subPath === '/tariffs' ||
    subPath.startsWith('/tariffs/') ||
    normalizedHash.includes('pricing') ||
    normalizedHash.includes('plans') ||
    normalizedHash.includes('salon');

  return {
    route: isPricing ? 'pricing' : 'home',
    isArabicEdition,
  };
}

/**
 * Builds the canonical path for a route while preserving whether the user
 * is inside the standalone /ar edition.
 */
export function buildRoutePath(route: AppRoute, isArabicEdition: boolean): string {
  if (isArabicEdition) {
    return route === 'pricing' ? '/ar/pricing' : '/ar';
  }
  return route === 'pricing' ? '/pricing' : '/';
}

export function isRtlLang(lang: Lang): boolean {
  return lang === 'fa' || lang === 'ar';
}

export function getLangFontClass(lang: Lang): string {
  if (lang === 'ar') return 'font-arabic';
  if (lang === 'fa') return 'font-vazirmatn';
  return 'font-montserrat';
}
