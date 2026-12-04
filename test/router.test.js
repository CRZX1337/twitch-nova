import test from 'node:test';
import assert from 'node:assert/strict';
import { routeFromPath } from '../src/core/router.js';

test('erkennt Routen', () => {
  assert.equal(routeFromPath('/bastighg'), 'channel');
  assert.equal(routeFromPath('/bastighg/'), 'channel');
  assert.equal(routeFromPath('/directory/gaming'), 'directory');
  assert.equal(routeFromPath('/videos/123456789'), 'vod');
  assert.equal(routeFromPath('/bastighg/clip/FunnyClip'), 'clip');
  assert.equal(routeFromPath('/'), 'other');
  assert.equal(routeFromPath('/settings/profile'), 'other');
});
