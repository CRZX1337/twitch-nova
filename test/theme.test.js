import test from 'node:test';
import assert from 'node:assert/strict';
import { parseHex, hueSaturation, deriveTheme } from '../src/core/theme.js';

test('parseHex versteht 3- und 6-stellige Werte und fällt auf Lila zurück', () => {
  assert.deepEqual(parseHex('#8b5cf6'), { r: 139, g: 92, b: 246 });
  assert.deepEqual(parseHex('8b5cf6'), { r: 139, g: 92, b: 246 });
  assert.deepEqual(parseHex('#f00'), { r: 255, g: 0, b: 0 });
  assert.deepEqual(parseHex('nope'), { r: 139, g: 92, b: 246 });
});

test('hueSaturation liefert Farbton und Sättigung', () => {
  assert.equal(hueSaturation('#ff0000').h, 0);
  assert.equal(hueSaturation('#00ff00').h, 120);
  assert.equal(hueSaturation('#0000ff').h, 240);
  const purple = hueSaturation('#8b5cf6');
  assert.ok(purple.h > 250 && purple.h < 270, `hue war ${purple.h}`);
  assert.ok(purple.s > 70);
});

test('deriveTheme tönt Flächen im Farbton des Akzents', () => {
  const purple = deriveTheme('#8b5cf6');
  const red = deriveTheme('#ff3b30');
  assert.ok(purple.bg.includes(`${purple.hue}`), 'bg trägt den Farbton');
  assert.notEqual(purple.bg, red.bg);
  assert.notEqual(purple.hue, red.hue);
});

test('deriveTheme hält Flächen dunkel und Grau-Akzent neutral', () => {
  const t = deriveTheme('#8b5cf6');
  assert.match(t.bg, /hsl\(\d+ \d+% 6%\)/);
  assert.match(t.surface, /12%\)/);
  const gray = deriveTheme('#808080');
  const tint = Number(gray.bg.match(/hsl\(\d+ (\d+)%/)[1]);
  assert.ok(tint <= 8, `Grau sollte kaum getönt sein, war ${tint}%`);
});
