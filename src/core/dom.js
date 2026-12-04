// Kleine Helfer ohne this-Bindung.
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
