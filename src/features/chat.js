// Chat-Dekoration: nur Attribute setzen, CSS rendert daraus (::before / [data-tnova-group]).
export const TS_ATTR = 'data-tnova-ts';
export const GROUP_ATTR = 'data-tnova-group';

export function formatClock(date = new Date()) {
  const h = String(date.getHours()).padStart(2, '0');
  const m = String(date.getMinutes()).padStart(2, '0');
  return `${h}:${m}`;
}

export function decorateChatLine(el, prev, opts = {}) {
  if (!el || typeof el.setAttribute !== 'function') return el;
  if (el.hasAttribute(TS_ATTR)) return el; // idempotent

  const user = el.getAttribute('data-a-user') || '';
  if (opts.timestamp) el.setAttribute(TS_ATTR, opts.timestamp);

  if (!opts.grouping) return el;
  const same = !!prev && !!user && prev.getAttribute('data-a-user') === user;
  el.setAttribute(GROUP_ATTR, same ? 'cont' : 'first');
  return el;
}
