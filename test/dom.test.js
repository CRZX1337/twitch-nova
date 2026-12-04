import test from 'node:test';
import assert from 'node:assert/strict';
import { throttle } from '../src/core/dom.js';

test('throttle ruft sofort und dann gedrosselt', (t) => {
  t.mock.timers.enable({ apis: ['setTimeout', 'Date'] });
  let calls = 0;
  const fn = throttle(() => calls++, 200);
  fn(); fn(); fn();
  assert.equal(calls, 1, 'nur der erste Aufruf läuft sofort');
  t.mock.timers.tick(200);
  assert.equal(calls, 2, 'der letzte Aufruf läuft nach Ablauf');
});
