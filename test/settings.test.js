import test from 'node:test';
import assert from 'node:assert/strict';
import { DEFAULTS, mergeSettings, loadSettings, saveSettings, STORAGE_KEY } from '../src/core/settings.js';

test('mergeSettings ignoriert unbekannte Keys', () => {
  const out = mergeSettings(DEFAULTS, { hack: 1, theme: 'mono' });
  assert.equal(out.theme, 'mono');
  assert.equal('hack' in out, false);
});

test('mergeSettings übernimmt bekannte Werte und lässt den Rest stehen', () => {
  const out = mergeSettings(DEFAULTS, { radius: 4 });
  assert.equal(out.radius, 4);
  assert.equal(out.theme, DEFAULTS.theme);
  assert.equal(out.glow, DEFAULTS.glow);
});

test('loadSettings liefert Defaults bei kaputtem JSON', () => {
  const storage = { getItem: () => '{kaputt', setItem: () => {} };
  assert.deepEqual(loadSettings(storage), DEFAULTS);
});

test('save/load Roundtrip', () => {
  const mem = new Map();
  const storage = { getItem: (k) => mem.get(k) ?? null, setItem: (k, v) => mem.set(k, v) };
  saveSettings({ ...DEFAULTS, theme: 'midnight' }, storage);
  assert.equal(loadSettings(storage).theme, 'midnight');
  assert.ok(mem.get(STORAGE_KEY).includes('midnight'));
});
