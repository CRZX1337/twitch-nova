import test from 'node:test';
import assert from 'node:assert/strict';
import { SPEEDS, nextSpeed, formatSpeed, glowColor } from '../src/features/player.js';

test('nextSpeed zyklisch durch alle Stufen', () => {
  assert.equal(nextSpeed(1), 1.25);
  assert.equal(nextSpeed(2), SPEEDS[0]);
  assert.equal(nextSpeed(0.5), 0.75);
  assert.equal(nextSpeed(1.13), SPEEDS[0], 'unbekannter Wert startet vorn');
});

test('formatSpeed ohne überflüssige Nullen', () => {
  assert.equal(formatSpeed(1), '1×');
  assert.equal(formatSpeed(1.25), '1.25×');
  assert.equal(formatSpeed(0.5), '0.5×');
});

test('glowColor mittelt RGBA-Pixel', () => {
  const px = new Uint8ClampedArray([10, 20, 30, 255, 20, 40, 60, 255]);
  assert.equal(glowColor(px), 'rgb(15 30 45)');
  assert.equal(glowColor(new Uint8ClampedArray(0)), null);
});
