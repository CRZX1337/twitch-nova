import test from 'node:test';
import assert from 'node:assert/strict';
import { DEFAULTS, mergeSettings, loadSettings, saveSettings, STORAGE_KEY } from '../src/core/settings.js';

test('mergeSettings ignoriert unbekannte Keys', () => {
  const out = mergeSettings(DEFAULTS, { hack: 1, radius: 6 });
  assert.equal(out.radius, 6);
  assert.equal('hack' in out, false);
  assert.equal('theme' in out, false, 'alte Theme-Paletten gibt es nicht mehr');
});

test('mergeSettings übernimmt bekannte Werte und lässt den Rest stehen', () => {
  const out = mergeSettings(DEFAULTS, { radius: 4 });
  assert.equal(out.radius, 4);
  assert.equal(out.accent, DEFAULTS.accent);
  assert.equal(out.glow, DEFAULTS.glow);
});

test('loadSettings liefert Defaults bei kaputtem JSON', () => {
  const storage = { getItem: () => '{kaputt', setItem: () => {} };
  assert.deepEqual(loadSettings(storage), DEFAULTS);
});

test('save/load Roundtrip', () => {
  const mem = new Map();
  const storage = { getItem: (k) => mem.get(k) ?? null, setItem: (k, v) => mem.set(k, v) };
  saveSettings({ ...DEFAULTS, accent: '#22d3ee' }, storage);
  assert.equal(loadSettings(storage).accent, '#22d3ee');
  assert.ok(mem.get(STORAGE_KEY).includes('22d3ee'));
});
