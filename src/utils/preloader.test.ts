import test from 'node:test';
import assert from 'node:assert/strict';
import {
  PRELOADER_STORAGE_KEY,
  PRELOADER_MIN_MS,
  PRELOADER_MAX_MS,
  shouldShowPreloader,
  markPreloaderSeen,
  buildConsultationMailto,
  buildWhatsAppUrl,
  StorageLike,
} from './preloader';

function createMemoryStorage(initial: Record<string, string> = {}): StorageLike {
  const store = new Map(Object.entries(initial));
  return {
    getItem: (key) => store.get(key) ?? null,
    setItem: (key, value) => {
      store.set(key, value);
    },
  };
}

test('preloader timings stay fast and well-ordered', () => {
  assert.ok(PRELOADER_MIN_MS >= 300 && PRELOADER_MIN_MS <= 600);
  assert.ok(PRELOADER_MAX_MS > PRELOADER_MIN_MS && PRELOADER_MAX_MS <= 1000);
});

test('shouldShowPreloader shows once on fresh home visit and skips after seen, on pricing, or with autostart=1', () => {
  const storage = createMemoryStorage();

  assert.equal(shouldShowPreloader({ route: 'home', search: '', storage }), true);
  assert.equal(shouldShowPreloader({ route: 'pricing', search: '', storage }), false);
  assert.equal(shouldShowPreloader({ route: 'home', search: '?autostart=1', storage }), false);

  markPreloaderSeen(storage);
  assert.equal(storage.getItem(PRELOADER_STORAGE_KEY), '1');
  assert.equal(shouldShowPreloader({ route: 'home', search: '', storage }), false);
});

test('shouldShowPreloader and markPreloaderSeen degrade gracefully when storage throws', () => {
  const brokenStorage: StorageLike = {
    getItem: () => {
      throw new Error('SecurityError');
    },
    setItem: () => {
      throw new Error('QuotaExceededError');
    },
  };

  assert.equal(shouldShowPreloader({ route: 'home', search: '', storage: brokenStorage }), true);
  assert.doesNotThrow(() => markPreloaderSeen(brokenStorage));
});

test('buildConsultationMailto returns plain mailto without service and localized subject with service', () => {
  assert.equal(buildConsultationMailto('vibia.studio@gmail.com'), 'mailto:vibia.studio@gmail.com');
  assert.equal(buildConsultationMailto('vibia.studio@gmail.com', null), 'mailto:vibia.studio@gmail.com');

  const withServiceFa = buildConsultationMailto('vibia.studio@gmail.com', 'دیجیتال مارکتینگ', 'fa');
  assert.equal(
    decodeURIComponent(withServiceFa.split('?subject=')[1]),
    'درخواست مشاوره — دیجیتال مارکتینگ'
  );

  const withServiceAr = buildConsultationMailto('vibia.studio@gmail.com', 'التسويق الرقمي', 'ar');
  assert.equal(
    decodeURIComponent(withServiceAr.split('?subject=')[1]),
    'طلب استشارة — التسويق الرقمي'
  );

  const withServiceEn = buildConsultationMailto('vibia.studio@gmail.com', 'Digital Marketing', 'en');
  assert.equal(
    decodeURIComponent(withServiceEn.split('?subject=')[1]),
    'Consultation Request — Digital Marketing'
  );
});

test('buildWhatsAppUrl formats digits cleanly with optional encoded Arabic message', () => {
  assert.equal(buildWhatsAppUrl('+447547643679'), 'https://wa.me/447547643679');
  const withText = buildWhatsAppUrl('+447547643679', 'مرحباً، أرغب في الاستشارة.');
  assert.ok(withText.startsWith('https://wa.me/447547643679?text='));
  assert.equal(decodeURIComponent(withText.split('?text=')[1]), 'مرحباً، أرغب في الاستشارة.');
});
