// Kleine DOM-Helfer. Keine this-Bindung, keine Klassen — nur Funktionen.
export const S = {
  at: (name) => `[data-a-target="${name}"]`,
  ts: (name) => `[data-test-selector="${name}"]`,
};

export function throttle(fn, ms) {
  let last = -Infinity; // erster Aufruf läuft immer sofort
  let timer = null;
  let lastArgs;
  return (...args) => {
    lastArgs = args;
    const now = Date.now();
    if (now - last >= ms) {
      last = now;
      fn(...args);
    } else if (!timer) {
      timer = setTimeout(() => {
        timer = null;
        last = Date.now();
        fn(...lastArgs);
      }, ms - (now - last));
    }
  };
}

export function once(fn) {
  let done = false;
  return (...args) => {
    if (done) return undefined;
    done = true;
    return fn(...args);
  };
}
