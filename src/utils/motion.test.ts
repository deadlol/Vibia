import test from 'node:test';
import assert from 'node:assert/strict';
import {
  getHomeParallaxState,
  getSidePanelHiddenX,
  SMOOTH_EASE,
  pageVariants,
  modalCardVariants,
} from './motion';

test('getSidePanelHiddenX respects RTL and LTR start/end edges', () => {
  assert.equal(getSidePanelHiddenX('works', true), '100%');
  assert.equal(getSidePanelHiddenX('works', false), '-100%');
  assert.equal(getSidePanelHiddenX('about', true), '-100%');
  assert.equal(getSidePanelHiddenX('about', false), '100%');
});

test('getHomeParallaxState returns identity at home and opposite directional shift per panel', () => {
  assert.deepEqual(getHomeParallaxState('home', true), {
    opacity: 1,
    scale: 1,
    x: '0%',
    y: '0%',
  });

  const worksRtl = getHomeParallaxState('works', true);
  assert.equal(worksRtl.x, '-6%');
  assert.ok(worksRtl.scale < 1);
  assert.equal('filter' in worksRtl, false);

  const worksLtr = getHomeParallaxState('works', false);
  assert.equal(worksLtr.x, '6%');

  const aboutRtl = getHomeParallaxState('about', true);
  assert.equal(aboutRtl.x, '6%');

  const contact = getHomeParallaxState('contact', true);
  assert.equal(contact.y, '-4%');
  assert.equal(contact.x, '0%');
});

test('motion presets define valid cubic-bezier easing and page/modal states', () => {
  assert.equal(SMOOTH_EASE.length, 4);
  assert.ok(pageVariants.initial.opacity === 0 && pageVariants.animate.opacity === 1 && pageVariants.exit.opacity === 0);
  assert.ok(modalCardVariants.hidden.opacity === 0 && modalCardVariants.visible.opacity === 1 && modalCardVariants.exit.opacity === 0);
});
