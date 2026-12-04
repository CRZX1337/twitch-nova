// Chat-Dekoration: markiert Folgezeilen desselben Autors. Nur Attribute, kein DOM-Umbau.
export const GROUP_ATTR = 'data-tnova-group';

export function decorateChatLine(el, prev, opts = {}) {
  if (!el || typeof el.setAttribute !== 'function') return el;
  if (!opts.grouping) return el;
  if (el.hasAttribute(GROUP_ATTR)) return el; // idempotent

  const user = el.getAttribute('data-a-user') || '';
  const same = !!prev && !!user && prev.getAttribute('data-a-user') === user;
  el.setAttribute(GROUP_ATTR, same ? 'cont' : 'first');
  return el;
}
