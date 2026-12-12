import test from 'node:test';
import assert from 'node:assert/strict';
import {
  lenisExponentialOut,
  computeMagneticOffset,
  computeTiltAngles,
  computeSwipePower,
  shouldDismissSheetDrag,
  computeNavbarVisibility,
  shouldShowBackToTop,
} from './motionTokens';

test('lenisExponentialOut starts at 0 and saturates at 1', () => {
  assert.ok(lenisExponentialOut(0) < 0.01);
  assert.equal(lenisExponentialOut(1), 1);
  assert.ok(lenisExponentialOut(0.5) > 0.9);
});

test('computeMagneticOffset scales distance from element center by strength', () => {
  const rect = { left: 100, top: 200, width: 100, height: 50 };
  const offset = computeMagneticOffset(170, 245, rect, 0.3);
  assert.ok(Math.abs(offset.x - 6) < 1e-6);
  assert.ok(Math.abs(offset.y - 6) < 1e-6);
});

test('computeTiltAngles maps normalized cursor coordinates to 3D rotation angles', () => {
  const rect = { left: 0, top: 0, width: 200, height: 100 };
  const center = computeTiltAngles(100, 50, rect, 10);
  assert.equal(center.rotateX, 0);
  assert.equal(center.rotateY, 0);

  const bottomRight = computeTiltAngles(200, 100, rect, 10);
  assert.equal(bottomRight.rotateX, -10);
  assert.equal(bottomRight.rotateY, 10);
});

test('computeSwipePower multiplies absolute offset by directional velocity', () => {
  assert.equal(computeSwipePower(-120, -500), -60000);
  assert.equal(computeSwipePower(120, 500), 60000);
});

test('shouldDismissSheetDrag triggers when offset > 100 or velocity > 200', () => {
  assert.equal(shouldDismissSheetDrag(101, 0), true);
  assert.equal(shouldDismissSheetDrag(20, 201), true);
  assert.equal(shouldDismissSheetDrag(80, 150), false);
});

test('computeNavbarVisibility hides on scroll down in hero and reveals on scroll up or top proximity', () => {
  assert.equal(
    computeNavbarVisibility({
      latestScrollY: 10,
      previousScrollY: 0,
      innerHeight: 900,
      currentVisible: true,
    }),
    true
  );
  assert.equal(
    computeNavbarVisibility({
      latestScrollY: 200,
      previousScrollY: 180,
      innerHeight: 900,
      currentVisible: true,
    }),
    false
  );
  assert.equal(
    computeNavbarVisibility({
      latestScrollY: 1200,
      previousScrollY: 1250,
      innerHeight: 900,
      currentVisible: false,
    }),
    true
  );
  assert.equal(
    computeNavbarVisibility({
      latestScrollY: 400,
      previousScrollY: 380,
      innerHeight: 900,
      currentVisible: false,
      mouseNearTop: true,
    }),
    true
  );
});

test('shouldShowBackToTop triggers within 150px of page bottom', () => {
  assert.equal(shouldShowBackToTop(200, 900, 5000), false);
  assert.equal(shouldShowBackToTop(3949, 900, 5000), false);
  assert.equal(shouldShowBackToTop(3950, 900, 5000), true);
});
