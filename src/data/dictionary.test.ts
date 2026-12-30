import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { content, services } from './dictionary';
import {
  salonPlans,
  salonPlansContent,
  comparisonMatrix,
  salonAddons,
  salonFaq,
  resolveMatrixCell,
} from './salonPlans';

// Persian-only letters that must never leak into Arabic text:
// پ (067E), چ (0686), ژ (0698), گ (06AF), Persian ک (06A9), Persian ی (06CC)
const PERSIAN_ONLY_CHAR_REGEX = /[\u067E\u0686\u0698\u06AF\u06A9\u06CC]/;

test('services list matches the exact 4 Executive B2B services in order across fa, en, and ar', () => {
  assert.equal(services.length, 4);
  assert.deepEqual(
    services.map((s) => s.title.fa),
    [
      'هویت بصری و طراحی محصول',
      'مهندسی وب و نرم‌افزار اختصاصی',
      'روابط عمومی و ارتباطات استراتژیک',
      'دیجیتال مارکتینگ و رشد داده‌محور',
    ]
  );
  assert.deepEqual(
    services.map((s) => s.title.en),
    [
      'Visual Identity & Product Design',
      'Custom Web & Software Engineering',
      'Public Relations & Strategic Communications',
      'Digital Marketing & Performance Growth',
    ]
  );
  assert.deepEqual(
    services.map((s) => s.title.ar),
    [
      'الهوية البصرية وتصميم المنتجات',
      'تطوير الويب والبرمجيات المخصصة',
      'العلاقات العامة والاتصال الاستراتيجي',
      'التسويق الرقمي والنمو القائم على البيانات',
    ]
  );
});

test('all service entries have complete trilingual copy, deliverables, CTAs, spaced English tags, Arabic tags, and existing local image files', () => {
  for (const service of services) {
    assert.ok(service.id.length > 0);
    for (const lang of ['fa', 'en', 'ar'] as const) {
      assert.ok(service.title[lang].trim().length > 0);
      assert.ok(service.category[lang].trim().length > 0);
      assert.ok(service.modalSubtitle[lang].trim().length > 0);
      assert.ok(service.description[lang].trim().length > 40);
      assert.ok(service.deliverables[lang].trim().length > 20);
      assert.ok(service.ctaLabel[lang].trim().length > 5);
    }
    assert.match(service.bgHex, /^#[0-9a-fA-F]{6}$/);
    assert.match(service.accentColor, /^#[0-9a-fA-F]{6}$/);
    assert.ok(service.tags.length >= 4);
    assert.ok(service.tagsAr.length >= 4);
    for (const tag of service.tags) {
      assert.equal(tag.includes('_'), false, `Tag "${tag}" must not contain underscores`);
      assert.equal(/[a-z][A-Z]/.test(tag), false, `Tag "${tag}" must use spaces instead of concatenated PascalCase`);
    }

    if (service.image.startsWith('/')) {
      const publicPath = path.resolve(process.cwd(), 'public', service.image.slice(1));
      assert.ok(fs.existsSync(publicPath), `Expected image file to exist at ${publicPath}`);
    }
  }
});

test('trilingual content dictionary has complete parity and no stale legacy terms', () => {
  const enKeys = Object.keys(content.en).sort();
  const faKeys = Object.keys(content.fa).sort();
  const arKeys = Object.keys(content.ar).sort();
  assert.deepEqual(faKeys, enKeys);
  assert.deepEqual(arKeys, enKeys);

  const combinedCopy = JSON.stringify({ content, services });
  const staleTerms = ['drop-servicing', 'آربیتراژ', 'OWASP', 'ممیزی کد', 'اتوماسیون هوش مصنوعی'];
  for (const term of staleTerms) {
    assert.equal(combinedCopy.includes(term), false, `Found stale term "${term}" in updated copy`);
  }

  const englishCopy = JSON.stringify({
    content: content.en,
    services: services.map((s) => ({
      title: s.title.en,
      category: s.category.en,
      modalSubtitle: s.modalSubtitle.en,
      description: s.description.en,
      deliverables: s.deliverables.en,
      ctaLabel: s.ctaLabel.en,
    })),
    salonPlansContent: salonPlansContent.en,
  });
  assert.equal(englishCopy.includes('—'), false, 'English copy must use commas instead of em-dashes');
});

test('about collaboration process and portfolio projects are complete in all three languages', () => {
  for (const lang of ['fa', 'en', 'ar'] as const) {
    const d = content[lang];
    assert.equal(d.processSteps.length, 4);
    for (const step of d.processSteps) {
      assert.ok(step.number.trim().length > 0);
      assert.ok(step.title.trim().length > 0);
      assert.ok(step.summary.trim().length > 15);
    }

    assert.equal(d.projects.length, 3);
    for (const proj of d.projects) {
      assert.ok(proj.title.trim().length > 0);
      assert.ok(proj.role.trim().length > 0);
      assert.ok(proj.url.startsWith('https://'));
    }
  }
});

test('beauty salon plans data has complete Arabic translation and zero Persian leakage in Arabic copy', () => {
  assert.equal(salonPlans.length, 3);
  assert.deepEqual(Object.keys(salonPlansContent.ar).sort(), Object.keys(salonPlansContent.fa).sort());

  const arabicChunks: string[] = [
    JSON.stringify(content.ar),
    ...services.flatMap((s) => [
      s.title.ar,
      s.category.ar,
      s.modalSubtitle.ar,
      s.description.ar,
      s.deliverables.ar,
      s.ctaLabel.ar,
      ...s.tagsAr,
    ]),
    JSON.stringify(salonPlansContent.ar),
    ...salonPlans.flatMap((p) => [
      p.badge?.ar ?? '',
      p.name.ar,
      p.tagline.ar,
      p.targetAudience.ar,
      p.setupPrice.formattedAr,
      p.monthlyPrice.formattedAr,
      ...p.highlights.map((h) => h.ar),
      ...p.modules.flatMap((m) => [m.name.ar, m.description.ar, ...m.features.map((f) => f.ar)]),
    ]),
    ...comparisonMatrix.flatMap((r) => [
      r.category.ar,
      r.feature.ar,
      String(resolveMatrixCell(r.starter, 'ar')),
      String(resolveMatrixCell(r.professional, 'ar')),
      String(resolveMatrixCell(r.premium, 'ar')),
    ]),
    ...salonAddons.flatMap((a) => [a.title.ar, a.desc.ar, a.tag.ar]),
    ...salonFaq.flatMap((f) => [f.q.ar, f.a.ar]),
  ];

  for (const chunk of arabicChunks) {
    assert.equal(
      PERSIAN_ONLY_CHAR_REGEX.test(chunk),
      false,
      `Found Persian-only character leaking into Arabic copy: ${chunk.slice(0, 120)}`
    );
  }
});

test('salon pricing uses Tomans for Persian and clean round USD values for English and Arabic', () => {
  const starter = salonPlans.find((p) => p.id === 'starter');
  const professional = salonPlans.find((p) => p.id === 'professional');
  const premium = salonPlans.find((p) => p.id === 'premium');

  assert.ok(starter && professional && premium);
  // Persian Toman prices
  assert.equal(starter.setupPrice.irr, 45000000);
  assert.equal(starter.monthlyPrice.irr, 5000000);
  assert.equal(professional.setupPrice.irr, 60000000);
  assert.equal(professional.monthlyPrice.irr, 8000000);
  assert.equal(premium.setupPrice.irr, 85000000);
  assert.equal(premium.monthlyPrice.irr, 10000000);

  // English & Arabic round USD prices (anchored at $1,000 for recommended setup)
  assert.equal(starter.setupPrice.usd, 750);
  assert.equal(starter.monthlyPrice.usd, 80);
  assert.equal(professional.setupPrice.usd, 1000);
  assert.equal(professional.monthlyPrice.usd, 130);
  assert.equal(premium.setupPrice.usd, 1400);
  assert.equal(premium.monthlyPrice.usd, 170);

  for (const plan of salonPlans) {
    assert.ok(Number.isInteger(plan.setupPrice.irr));
    assert.ok(Number.isInteger(plan.monthlyPrice.irr));
    assert.ok(Number.isInteger(plan.setupPrice.usd));
    assert.ok(Number.isInteger(plan.monthlyPrice.usd));
    // Annual 20% discount must yield exact whole numbers in both currencies
    assert.ok(Number.isInteger(plan.monthlyPrice.irr * 0.8));
    assert.ok(Number.isInteger(plan.monthlyPrice.usd * 0.8));
    for (const formatted of [
      plan.setupPrice.formattedFa,
      plan.setupPrice.formattedEn,
      plan.setupPrice.formattedAr,
      plan.monthlyPrice.formattedFa,
      plan.monthlyPrice.formattedEn,
      plan.monthlyPrice.formattedAr,
    ]) {
      assert.equal(formatted.includes('.'), false);
      assert.equal(formatted.includes('~'), false);
    }
  }

  assert.equal(salonPlansContent.fa.currency, 'تومان');
  assert.equal(salonPlansContent.en.currency, 'USD');
  assert.equal(salonPlansContent.ar.currency, 'دولار');

  const enAndArContent = JSON.stringify({ en: salonPlansContent.en, ar: salonPlansContent.ar });
  assert.equal(enAndArContent.includes('تومان'), false);
  assert.equal(enAndArContent.includes('Tomans'), false);
});

