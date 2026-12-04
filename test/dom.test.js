import test from 'node:test';
import assert from 'node:assert/strict';
import { throttle, once, S } from '../src/core/dom.js';

test('throttle ruft sofort und dann gedrosselt', (t) => {
  t.mock.timers.enable({ apis: ['setTimeout', 'Date'] });
  let calls = 0;
  const fn = throttle(() => calls++, 200);
  fn(); fn(); fn();
  assert.equal(calls, 1, 'nur der erste Aufruf läuft sofort');
  t.mock.timers.tick(200);
  assert.equal(calls, 2, 'der letzte Aufruf läuft nach Ablauf');
});

test('once führt nur einmal aus', () => {
  let n = 0;
  const f = once(() => ++n);
  f(); f();
  assert.equal(n, 1);
});

test('S baut Selektoren aus Hooks', () => {
  assert.equal(S.at('chat-line-message'), '[data-a-target="chat-line-message"]');
  assert.equal(S.ts('chat-input'), '[data-test-selector="chat-input"]');
});
