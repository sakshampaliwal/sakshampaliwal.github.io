/** Start animating only once the page has loaded and the browser is idle, so the first paint isn't competing with it. */
export const afterLoadIdle = (cb: () => void) => {
  let cancelled = false;
  const go = () => {
    const ric = (window as unknown as { requestIdleCallback?: (f: () => void, o?: { timeout: number }) => number }).requestIdleCallback;
    if (ric) ric(() => !cancelled && cb(), { timeout: 2500 });
    else window.setTimeout(() => !cancelled && cb(), 1200);
  };
  if (document.readyState === "complete") go(); else window.addEventListener("load", go, { once: true });
  return () => { cancelled = true; window.removeEventListener("load", go); };
};
