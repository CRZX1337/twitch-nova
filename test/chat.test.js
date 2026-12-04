import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { JSDOM } from 'jsdom';
import { decorateChatLine, GROUP_ATTR } from '../src/features/chat.js';

const html = readFileSync(new URL('./fixtures/chat-line.html', import.meta.url), 'utf8');

function line(dom, user = 'loolghg') {
  const el = dom.window.document.querySelector('[data-a-target="chat-line-message"]').cloneNode(true);
  el.setAttribute('data-a-user', user);
  return el;
}

test('markiert erste Zeile und Fortsetzung gleicher Autoren', () => {
  const dom = new JSDOM(`<div id="c">${html}</div>`);
  const a = line(dom, 'alice');
  const b = line(dom, 'alice');
  const c = line(dom, 'bob');
  decorateChatLine(a, null, { grouping: true });
  decorateChatLine(b, a, { grouping: true });
  decorateChatLine(c, b, { grouping: true });
  assert.equal(a.getAttribute(GROUP_ATTR), 'first');
  assert.equal(b.getAttribute(GROUP_ATTR), 'cont');
  assert.equal(c.getAttribute(GROUP_ATTR), 'first');
});

test('fügt keinen Kindknoten ein', () => {
  const dom = new JSDOM(`<div id="c">${html}</div>`);
  const el = line(dom);
  const before = el.querySelectorAll('*').length;
  decorateChatLine(el, null, { grouping: true });
  assert.equal(el.querySelectorAll('*').length, before);
});

test('idempotent: Attribute werden nicht überschrieben', () => {
  const dom = new JSDOM(`<div id="c">${html}</div>`);
  const el = line(dom);
  decorateChatLine(el, null, { grouping: true });
  decorateChatLine(el, line(dom, 'loolghg'), { grouping: true });
  assert.equal(el.getAttribute(GROUP_ATTR), 'first');
});

test('ohne grouping wird nichts gesetzt', () => {
  const dom = new JSDOM(`<div id="c">${html}</div>`);
  const el = line(dom);
  decorateChatLine(el, null, { grouping: false });
  assert.equal(el.hasAttribute(GROUP_ATTR), false);
});
