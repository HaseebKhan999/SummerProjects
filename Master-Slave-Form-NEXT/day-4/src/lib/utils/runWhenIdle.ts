// Defers work until the browser is idle (or shortly after paint, as a
// fallback), so background prefetching never competes with rendering
// the record the user is actively waiting on.
export const runWhenIdle = (fn: () => void) => {
  if (typeof window !== 'undefined' && 'requestIdleCallback' in window) {
    (window as any).requestIdleCallback(fn);
  } else {
    setTimeout(fn, 0);
  }
};