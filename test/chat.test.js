import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { JSDOM } from 'jsdom';
import { decorateChatLine, formatClock, TS_ATTR, GROUP_ATTR } from '../src/features/chat.js';

const html = readFileSync(new URL('./fixtures/chat-line.html', import.meta.url), 'utf8');

function line(dom, user = 'loolghg') {
  const el = dom.window.document.querySelector('[data-a-target="chat-line-message"]').cloneNode(true);
  el.setAttribute('data-a-user', user);
  return el;
}

test('setzt Timestamp-Attribut statt Kindknoten', () => {
  const dom = new JSDOM(`<div id="c">${html}</div>`);
  const el = line(dom);
  const childrenBefore = el.querySelectorAll('*').length;
  decorateChatLine(el, null, { timestamp: '12:34', grouping: true });
  assert.equal(el.getAttribute(TS_ATTR), '12:34');
  assert.equal(el.querySelectorAll('*').length, childrenBefore, 'kein neuer Kindknoten');
});

test('markiert erste Zeile und Fortsetzung gleicher Autoren', () => {
  const dom = new JSDOM(`<div id="c">${html}</div>`);
  const a = line(dom, 'alice');
  const b = line(dom, 'alice');
  const c = line(dom, 'bob');
  decorateChatLine(a, null, { timestamp: '1', grouping: true });
  decorateChatLine(b, a, { timestamp: '2', grouping: true });
  decorateChatLine(c, b, { timestamp: '3', grouping: true });
  assert.equal(a.getAttribute(GROUP_ATTR), 'first');
  assert.equal(b.getAttribute(GROUP_ATTR), 'cont');
  assert.equal(c.getAttribute(GROUP_ATTR), 'first');
});

test('ist idempotent', () => {
  const dom = new JSDOM(`<div id="c">${html}</div>`);
  const el = line(dom);
  decorateChatLine(el, null, { timestamp: '10:00', grouping: true });
  decorateChatLine(el, null, { timestamp: '11:11', grouping: true });
  assert.equal(el.getAttribute(TS_ATTR), '10:00');
});

test('formatClock ist HH:MM', () => {
  assert.equal(formatClock(new Date(2026, 11, 4, 9, 5)), '09:05');
});
