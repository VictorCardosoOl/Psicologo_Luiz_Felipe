import test from 'node:test';
import assert from 'node:assert/strict';
import {
  normalizePreLayerColors,
  buildTextCycleSequence,
  computeStaggerTimings,
  DEFAULT_MENU_COLORS,
} from './staggeredMenu';

test('normalizePreLayerColors uses warm stone defaults when empty', () => {
  assert.deepEqual(normalizePreLayerColors([]), [...DEFAULT_MENU_COLORS]);
  assert.deepEqual(normalizePreLayerColors(undefined), [...DEFAULT_MENU_COLORS]);
});

test('normalizePreLayerColors trims middle element when 3 or 4 colors provided', () => {
  assert.deepEqual(normalizePreLayerColors(['#a', '#b']), ['#a', '#b']);
  assert.deepEqual(normalizePreLayerColors(['#a', '#b', '#c']), ['#a', '#c']);
  assert.deepEqual(normalizePreLayerColors(['#a', '#b', '#c', '#d']), ['#a', '#b', '#d']);
});

test('buildTextCycleSequence starts at current label, ends at target, and computes shift percentage', () => {
  const openSeq = buildTextCycleSequence(true, 'Menu', 'Fechar', 3);
  assert.equal(openSeq.lines[0], 'Menu');
  assert.equal(openSeq.lines[openSeq.lines.length - 1], 'Fechar');
  assert.equal(openSeq.lines.length, 5);
  assert.equal(openSeq.finalShiftPercent, 80);
  assert.ok(Math.abs(openSeq.duration - 0.85) < 1e-9);

  const closeSeq = buildTextCycleSequence(false, 'Menu', 'Fechar', 3);
  assert.equal(closeSeq.lines[0], 'Fechar');
  assert.equal(closeSeq.lines[closeSeq.lines.length - 1], 'Menu');
});

test('computeStaggerTimings orders layers -> panel -> items -> numbers -> socials monotonically', () => {
  const t = computeStaggerTimings(2);
  assert.equal(t.layerStep, 0.07);
  assert.ok(Math.abs(t.panelInsertTime - 0.15) < 1e-9);
  assert.ok(t.itemsStart > t.panelInsertTime);
  assert.ok(t.numbersStart > t.itemsStart);
  assert.ok(t.socialsStart > t.itemsStart);
});
