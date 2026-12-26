import { useState, useEffect, useCallback } from 'react';
import {
  AppRoute,
  ParsedRoute,
  buildRoutePath,
  parseRouteLocation,
} from '../utils/routing';

export type { AppRoute, ParsedRoute };

export function useRouter() {
  const getParsedFromUrl = useCallback((): ParsedRoute => {
    if (typeof window === 'undefined') {
      return { route: 'home', isArabicEdition: false };
    }
    return parseRouteLocation(window.location.pathname, window.location.hash);
  }, []);

  const [parsed, setParsed] = useState<ParsedRoute>(getParsedFromUrl);

  useEffect(() => {
    const handleLocationChange = () => {
      setParsed(getParsedFromUrl());
    };

    window.addEventListener('popstate', handleLocationChange);
    window.addEventListener('hashchange', handleLocationChange);

    return () => {
      window.removeEventListener('popstate', handleLocationChange);
      window.removeEventListener('hashchange', handleLocationChange);
    };
  }, [getParsedFromUrl]);

  const navigateTo = useCallback(
    (newRoute: AppRoute, options?: { isArabicEdition?: boolean }) => {
      const targetArabic = options?.isArabicEdition ?? parsed.isArabicEdition;
      const targetPath = buildRoutePath(newRoute, targetArabic);
      if (window.location.pathname !== targetPath) {
        window.history.pushState(null, '', targetPath);
      }
      setParsed({ route: newRoute, isArabicEdition: targetArabic });
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    [parsed.isArabicEdition]
  );

  return {
    route: parsed.route,
    isArabicEdition: parsed.isArabicEdition,
    navigateTo,
  };
}
