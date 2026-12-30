import test from 'node:test';
import assert from 'node:assert/strict';
import {
  isValidContactChannel,
  validateInquiryForm,
  toggleServiceSelection,
  formatInquiryBrief,
  buildInquiryWhatsAppUrl,
  buildInquiryMailtoUrl,
} from './contactForm';

test('isValidContactChannel validates emails and international/Persian/Arabic phone numbers', () => {
  assert.equal(isValidContactChannel('alex@horizon.com'), true);
  assert.equal(isValidContactChannel('+98 912 345 6789'), true);
  assert.equal(isValidContactChannel('۰۹۱۲۳۴۵۶۷۸۹'), true);
  assert.equal(isValidContactChannel('٩٦٨٩١٢٣٤٥٦٧'), true);
  assert.equal(isValidContactChannel(''), false);
  assert.equal(isValidContactChannel('12345'), false);
  assert.equal(isValidContactChannel('not-an-email'), false);
});

test('validateInquiryForm requires name and valid contact channel', () => {
  const invalid = validateInquiryForm({
    name: 'A',
    contact: 'bad',
    selectedServices: [],
    overview: '',
  });
  assert.equal(invalid.valid, false);
  assert.equal(invalid.errors.name, true);
  assert.equal(invalid.errors.contact, true);

  const valid = validateInquiryForm({
    name: 'Arash Rezaei',
    contact: 'arash@novavaran.ir',
    selectedServices: ['web-software'],
    overview: 'Need a scalable B2B portal',
  });
  assert.equal(valid.valid, true);
  assert.deepEqual(valid.errors, {});
});

test('toggleServiceSelection adds and removes service chip IDs cleanly', () => {
  const added = toggleServiceSelection(['brand-product'], 'web-software');
  assert.deepEqual(added, ['brand-product', 'web-software']);
  const removed = toggleServiceSelection(added, 'brand-product');
  assert.deepEqual(removed, ['web-software']);
});

test('formatInquiryBrief and handoff URLs format clean trilingual briefs without English em-dashes', () => {
  const draft = {
    name: 'Alex Morgan',
    contact: 'alex@horizon.com',
    selectedServices: ['web-software'],
    overview: 'Launch Q3 platform',
  };
  const enBrief = formatInquiryBrief(draft, ['Custom Software & Web'], 'en');
  assert.equal(enBrief.includes('—'), false);
  assert.equal(enBrief.includes('Alex Morgan'), true);
  assert.equal(enBrief.includes('Custom Software & Web'), true);

  const enMailto = buildInquiryMailtoUrl('hello@vibia.ir', draft, ['Custom Software & Web'], 'en');
  assert.ok(enMailto.startsWith('mailto:hello@vibia.ir?subject='));
  assert.equal(decodeURIComponent(enMailto).includes('—'), false);

  const arWa = buildInquiryWhatsAppUrl(
    '+989197970536',
    {
      name: 'طارق المنصور',
      contact: 'tariq@alofoq.om',
      selectedServices: ['brand-product'],
      overview: 'تطوير الهوية والمنصة الرقمية',
    },
    ['الهوية البصرية والتصميم'],
    'ar'
  );
  assert.ok(arWa.startsWith('https://wa.me/989197970536?text='));
  assert.equal(decodeURIComponent(arWa).includes('مرحباً فريق فيبيا'), true);
});
