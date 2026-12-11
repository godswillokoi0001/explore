import test from 'node:test';
import assert from 'node:assert/strict';
import {
  clamp01,
  computeActiveStageIndex,
  computeMagneticOffset,
  computeParallaxOffset,
  computeScrollProgress,
} from './motion';

test('clamp01 bounds values into [0, 1] and handles NaN', () => {
  assert.equal(clamp01(-0.5), 0);
  assert.equal(clamp01(0.42), 0.42);
  assert.equal(clamp01(1.8), 1);
  assert.equal(clamp01(Number.NaN), 0);
});

test('computeScrollProgress maps scroll ranges accurately', () => {
  assert.equal(computeScrollProgress(0, 100, 500), 0);
  assert.equal(computeScrollProgress(300, 100, 500), 0.5);
  assert.equal(computeScrollProgress(600, 100, 500), 1);
  assert.equal(computeScrollProgress(200, 200, 200), 1);
});

test('computeActiveStageIndex maps progress cleanly to 4 pinned scenes', () => {
  assert.equal(computeActiveStageIndex(0, 4), 0);
  assert.equal(computeActiveStageIndex(0.24, 4), 0);
  assert.equal(computeActiveStageIndex(0.25, 4), 1);
  assert.equal(computeActiveStageIndex(0.55, 4), 2);
  assert.equal(computeActiveStageIndex(0.99, 4), 3);
  assert.equal(computeActiveStageIndex(1, 4), 3);
});

test('computeParallaxOffset stays strictly bounded within maxRange', () => {
  assert.equal(computeParallaxOffset(0.5, 1, 80), 0);
  assert.equal(computeParallaxOffset(1, 0.5, 80), 40);
  assert.equal(computeParallaxOffset(0, 0.5, 80), -40);
  assert.equal(computeParallaxOffset(1, 5, 60), 60);
  assert.equal(computeParallaxOffset(0, 5, 60), -60);
});

test('computeMagneticOffset returns centered zero and bounded corner pulls', () => {
  const rect = { left: 100, top: 200, width: 200, height: 50 };
  assert.deepEqual(computeMagneticOffset(200, 225, rect, 8), { x: 0, y: 0 });
  assert.deepEqual(computeMagneticOffset(300, 250, rect, 8), { x: 8, y: 8 });
  assert.deepEqual(computeMagneticOffset(0, 0, rect, 8), { x: -8, y: -8 });
  assert.deepEqual(computeMagneticOffset(200, 225, { left: 0, top: 0, width: 0, height: 0 }, 8), {
    x: 0,
    y: 0,
  });
});
