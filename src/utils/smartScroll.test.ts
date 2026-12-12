import test from 'node:test';
import assert from 'node:assert/strict';
import { evaluateSmartNavbarState, SmartNavbarState } from './smartScroll';

const INITIAL: SmartNavbarState = {
  isVisible: true,
  isAtTop: true,
  isElevated: false,
};

test('stays visible and non-elevated at top of page (including iOS negative bounce)', () => {
  const res = evaluateSmartNavbarState({
    currentScrollY: -20,
    lastScrollY: 0,
    innerHeight: 844,
    scrollHeight: 4000,
    currentState: INITIAL,
    isLocked: false,
  });
  assert.deepEqual(res.nextState, { isVisible: true, isAtTop: true, isElevated: false });
  assert.equal(res.shouldUpdateAnchor, true);
});

test('ignores micro-oscillations smaller than the 8px delta threshold', () => {
  const scrolledState: SmartNavbarState = {
    isVisible: true,
    isAtTop: false,
    isElevated: true,
  };
  const res = evaluateSmartNavbarState({
    currentScrollY: 205,
    lastScrollY: 200,
    innerHeight: 844,
    scrollHeight: 4000,
    currentState: scrolledState,
    isLocked: false,
    threshold: 8,
  });
  assert.equal(res.nextState.isVisible, true);
  assert.equal(res.shouldUpdateAnchor, false);
});

test('hides navbar on downward scroll beyond hideAfter and threshold', () => {
  const res = evaluateSmartNavbarState({
    currentScrollY: 160,
    lastScrollY: 120,
    innerHeight: 844,
    scrollHeight: 4000,
    currentState: { isVisible: true, isAtTop: false, isElevated: true },
    isLocked: false,
  });
  assert.deepEqual(res.nextState, { isVisible: false, isAtTop: false, isElevated: true });
  assert.equal(res.shouldUpdateAnchor, true);
});

test('reveals navbar immediately with elevation on upward scroll', () => {
  const res = evaluateSmartNavbarState({
    currentScrollY: 320,
    lastScrollY: 340,
    innerHeight: 844,
    scrollHeight: 4000,
    currentState: { isVisible: false, isAtTop: false, isElevated: true },
    isLocked: false,
  });
  assert.deepEqual(res.nextState, { isVisible: true, isAtTop: false, isElevated: true });
  assert.equal(res.shouldUpdateAnchor, true);
});

test('never hides navbar while mobile menu is open (isLocked = true)', () => {
  const res = evaluateSmartNavbarState({
    currentScrollY: 600,
    lastScrollY: 200,
    innerHeight: 844,
    scrollHeight: 4000,
    currentState: { isVisible: true, isAtTop: false, isElevated: true },
    isLocked: true,
  });
  assert.equal(res.nextState.isVisible, true);
});

test('ignores bottom rubber-band bounce without flipping visibility unexpectedly', () => {
  const res = evaluateSmartNavbarState({
    currentScrollY: 3200,
    lastScrollY: 3150,
    innerHeight: 844,
    scrollHeight: 4000,
    currentState: { isVisible: false, isAtTop: false, isElevated: true },
    isLocked: false,
  });
  assert.equal(res.nextState.isVisible, false);
  assert.equal(res.shouldUpdateAnchor, false);
});
