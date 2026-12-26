import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {
  STATIC_ROUTE_CONFIGS,
  applyStaticRouteMeta,
  buildStaticRouteFiles,
} from './staticRoutes';

const PERSIAN_ONLY_CHAR_REGEX = /[\u067E\u0686\u0698\u06AF\u06A9\u06CC]/;

test('buildStaticRouteFiles generates ar, ar/pricing, pricing, and 404.html entries from index.html', () => {
  const indexHtml = fs.readFileSync(path.resolve(process.cwd(), 'index.html'), 'utf8');
  const files = buildStaticRouteFiles(indexHtml);

  assert.deepEqual(
    files.map((f) => f.relativePath),
    ['ar/index.html', 'ar/pricing/index.html', 'pricing/index.html', '404.html']
  );

  const arHome = files.find((f) => f.relativePath === 'ar/index.html')!;
  assert.match(arHome.html, /<html lang="ar" dir="rtl">/);
  assert.match(arHome.html, /<link rel="canonical" href="https:\/\/vibia\.ir\/ar" \/>/);
  assert.match(arHome.html, /<meta property="og:locale" content="ar_AE" \/>/);

  const arPricing = files.find((f) => f.relativePath === 'ar/pricing/index.html')!;
  assert.match(arPricing.html, /<html lang="ar" dir="rtl">/);
  assert.match(arPricing.html, /<link rel="canonical" href="https:\/\/vibia\.ir\/ar\/pricing" \/>/);

  const faPricing = files.find((f) => f.relativePath === 'pricing/index.html')!;
  assert.match(faPricing.html, /<html lang="fa" dir="rtl">/);
  assert.match(faPricing.html, /<link rel="canonical" href="https:\/\/vibia\.ir\/pricing" \/>/);

  const fallback404 = files.find((f) => f.relativePath === '404.html')!;
  assert.equal(fallback404.html, indexHtml);
});

test('Arabic static route metadata has zero Persian-only characters', () => {
  const arabicConfigs = STATIC_ROUTE_CONFIGS.filter((c) => c.lang === 'ar');
  assert.equal(arabicConfigs.length, 2);

  for (const cfg of arabicConfigs) {
    assert.equal(PERSIAN_ONLY_CHAR_REGEX.test(cfg.title), false);
    assert.equal(PERSIAN_ONLY_CHAR_REGEX.test(cfg.description), false);
    const sample = applyStaticRouteMeta(
      '<html lang="fa" dir="rtl"><title>old</title><meta name="description" content="old" /></html>',
      cfg
    );
    assert.equal(sample.includes(cfg.title), true);
  }
});
