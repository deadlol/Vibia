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

test('buildStaticRouteFiles generates valid localized HTML, JSON-LD, hreflang, and noscript content for all routes', () => {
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
  assert.match(arHome.html, /<meta property="og:site_name" content="وكالة فيبيا \| VIBIA Agency" \/>/);
  assert.equal(arHome.html.includes('+989197970536'), true);
  assert.equal(arHome.html.includes('https://wa.me/989197970536'), true);
  assert.equal(arHome.html.includes('+989964222821'), false);
  assert.equal(arHome.html.includes('+447547643679'), false);

  const arPricing = files.find((f) => f.relativePath === 'ar/pricing/index.html')!;
  assert.match(arPricing.html, /<html lang="ar" dir="rtl">/);
  assert.match(arPricing.html, /<link rel="canonical" href="https:\/\/vibia\.ir\/ar\/pricing" \/>/);
  assert.match(arPricing.html, /<link rel="alternate" hreflang="ar" href="https:\/\/vibia\.ir\/ar\/pricing" \/>/);
  assert.equal(arPricing.html.includes('+989197970536'), true);
  assert.equal(arPricing.html.includes('+989964222821'), false);
  assert.equal(arPricing.html.includes('+447547643679'), false);
  assert.equal(arPricing.html.includes('"price": "750"'), true);
  assert.equal(arPricing.html.includes('"price": "1000"'), true);
  assert.equal(arPricing.html.includes('"price": "1400"'), true);

  const faPricing = files.find((f) => f.relativePath === 'pricing/index.html')!;
  assert.match(faPricing.html, /<html lang="fa" dir="rtl">/);
  assert.match(faPricing.html, /<link rel="canonical" href="https:\/\/vibia\.ir\/pricing" \/>/);
  assert.equal(faPricing.html.includes('+989964222821'), true);
  assert.equal(faPricing.html.includes('۴۵,۰۰۰,۰۰۰'), true);
  assert.equal(faPricing.html.includes('۶۰,۰۰۰,۰۰۰'), true);
  assert.equal(faPricing.html.includes('۸۵,۰۰۰,۰۰۰'), true);

  // Validate JSON-LD in every generated route parses cleanly as JSON
  for (const file of files) {
    const ldMatch = file.html.match(/<script\s+type="application\/ld\+json">([\s\S]*?)<\/script>/i);
    assert.ok(ldMatch, `Expected JSON-LD script in ${file.relativePath}`);
    assert.doesNotThrow(() => JSON.parse(ldMatch[1]), `Invalid JSON-LD in ${file.relativePath}`);
  }
});

test('Arabic static route metadata, JSON-LD, and noscript HTML have zero Persian-only characters', () => {
  const arabicConfigs = STATIC_ROUTE_CONFIGS.filter((c) => c.lang === 'ar');
  assert.equal(arabicConfigs.length, 2);

  for (const cfg of arabicConfigs) {
    const combined = [
      cfg.title,
      cfg.description,
      cfg.keywords,
      cfg.siteName,
      cfg.imageAlt,
      JSON.stringify(cfg.jsonLd),
      cfg.noscriptHtml,
    ].join('\n');
    assert.equal(
      PERSIAN_ONLY_CHAR_REGEX.test(combined),
      false,
      `Found Persian-only character leaking into Arabic SEO for ${cfg.routeDir}`
    );
    const sample = applyStaticRouteMeta(
      '<html lang="fa" dir="rtl"><head><title>old</title><meta name="description" content="old" /><script type="application/ld+json">{}</script></head><body><div id="root"></div><noscript></noscript></body></html>',
      cfg
    );
    assert.equal(sample.includes(cfg.title), true);
  }
});

test('public/llms.txt exists and stays synchronized with current pricing, corporate email, and contact numbers', () => {
  const llmsTxt = fs.readFileSync(path.resolve(process.cwd(), 'public', 'llms.txt'), 'utf8');
  assert.equal(llmsTxt.includes('+98 919 797 0536') || llmsTxt.includes('+989197970536'), true);
  assert.equal(llmsTxt.includes('+98 996 422 2821') || llmsTxt.includes('+989964222821'), true);
  assert.equal(llmsTxt.includes('hello@vibia.ir'), true);
  assert.equal(llmsTxt.includes('vibia.studio@gmail.com'), false);
  assert.equal(llmsTxt.includes('+447547643679'), false);
  assert.equal(llmsTxt.includes('$1,000'), true);
  assert.equal(llmsTxt.includes('۶۰,۰۰۰,۰۰۰'), true);
});
