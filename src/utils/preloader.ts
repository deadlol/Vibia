export const PRELOADER_STORAGE_KEY = 'vibia_intro_seen';
export const PRELOADER_MIN_MS = 450;
export const PRELOADER_MAX_MS = 850;

export interface StorageLike {
  getItem(key: string): string | null;
  setItem(key: string, value: string): void;
}

/**
 * Determines whether the intro preloader should be shown on initial load.
 * Skips when on the pricing route, when ?autostart=1 is present, or when
 * the user has already seen the intro in the current browser session.
 */
export function shouldShowPreloader(options: {
  route: 'home' | 'pricing';
  search?: string;
  storage?: StorageLike | null;
}): boolean {
  if (options.route === 'pricing') return false;
  if (options.search && new URLSearchParams(options.search).get('autostart') === '1') {
    return false;
  }
  try {
    if (options.storage?.getItem(PRELOADER_STORAGE_KEY) === '1') {
      return false;
    }
  } catch {
    // Ignore restricted storage access
  }
  return true;
}

export function markPreloaderSeen(storage?: StorageLike | null): void {
  try {
    storage?.setItem(PRELOADER_STORAGE_KEY, '1');
  } catch {
    // Ignore restricted storage access
  }
}

export function buildConsultationMailto(
  email: string,
  serviceTitle?: string | null,
  lang: 'en' | 'fa' | 'ar' = 'fa'
): string {
  if (!serviceTitle) return `mailto:${email}`;
  const prefix =
    lang === 'ar'
      ? 'طلب استشارة'
      : lang === 'en'
        ? 'Consultation Request'
        : 'درخواست مشاوره';
  const separator = lang === 'en' ? ', ' : ' — ';
  const subject = encodeURIComponent(`${prefix}${separator}${serviceTitle}`);
  return `mailto:${email}?subject=${subject}`;
}

export function buildWhatsAppUrl(phone: string, text?: string | null): string {
  const digits = phone.replace(/\D/g, '');
  const base = `https://wa.me/${digits}`;
  if (!text) return base;
  return `${base}?text=${encodeURIComponent(text)}`;
}
