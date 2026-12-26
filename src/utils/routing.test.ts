import test from 'node:test';
import assert from 'node:assert/strict';
import {
  parseRouteLocation,
  buildRoutePath,
  isRtlLang,
  getLangFontClass,
} from './routing';

test('parseRouteLocation distinguishes default site and standalone /ar edition', () => {
  assert.deepEqual(parseRouteLocation('/'), { route: 'home', isArabicEdition: false });
  assert.deepEqual(parseRouteLocation('/pricing'), { route: 'pricing', isArabicEdition: false });
  assert.deepEqual(parseRouteLocation('/plans/'), { route: 'pricing', isArabicEdition: false });
  assert.deepEqual(parseRouteLocation('/salon'), { route: 'pricing', isArabicEdition: false });

  assert.deepEqual(parseRouteLocation('/ar'), { route: 'home', isArabicEdition: true });
  assert.deepEqual(parseRouteLocation('/ar/'), { route: 'home', isArabicEdition: true });
  assert.deepEqual(parseRouteLocation('/AR'), { route: 'home', isArabicEdition: true });
  assert.deepEqual(parseRouteLocation('/ar/pricing'), { route: 'pricing', isArabicEdition: true });
  assert.deepEqual(parseRouteLocation('/ar/pricing/'), { route: 'pricing', isArabicEdition: true });
  assert.deepEqual(parseRouteLocation('/ar/plans'), { route: 'pricing', isArabicEdition: true });
  assert.deepEqual(parseRouteLocation('/ar/salon'), { route: 'pricing', isArabicEdition: true });
  assert.deepEqual(parseRouteLocation('/ar', '#pricing'), { route: 'pricing', isArabicEdition: true });
});

test('parseRouteLocation does not false-match paths starting with /ar like /archive', () => {
  assert.deepEqual(parseRouteLocation('/archive'), { route: 'home', isArabicEdition: false });
});

test('buildRoutePath preserves standalone /ar prefix', () => {
  assert.equal(buildRoutePath('home', false), '/');
  assert.equal(buildRoutePath('pricing', false), '/pricing');
  assert.equal(buildRoutePath('home', true), '/ar');
  assert.equal(buildRoutePath('pricing', true), '/ar/pricing');
});

test('isRtlLang and getLangFontClass map fa, ar, and en properly', () => {
  assert.equal(isRtlLang('fa'), true);
  assert.equal(isRtlLang('ar'), true);
  assert.equal(isRtlLang('en'), false);

  assert.equal(getLangFontClass('fa'), 'font-vazirmatn');
  assert.equal(getLangFontClass('ar'), 'font-arabic');
  assert.equal(getLangFontClass('en'), 'font-montserrat');
});
