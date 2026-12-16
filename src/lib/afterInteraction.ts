const EVENTS = ["pointerdown", "pointermove", "keydown", "touchstart", "scroll", "wheel"] as const;

/**
 * Runs `task` once, when the browser is idle after the visitor first moves,
 * scrolls, taps or types. Keeps non-essential work (such as route
 * prefetching) out of the initial page load. Returns a cancel function.
 */
export function afterInteraction(task: () => void) {
  let done = false;
  let idleId: number | undefined;
  let timer: ReturnType<typeof setTimeout> | undefined;

  const cleanup = () => {
    for (const event of EVENTS) window.removeEventListener(event, start);
    if (timer) clearTimeout(timer);
  };

  function start() {
    if (done) return;
    done = true;
    cleanup();
    if ("requestIdleCallback" in window) {
      idleId = window.requestIdleCallback(task, { timeout: 2000 });
    } else {
      timer = setTimeout(task, 200);
    }
  }

  for (const event of EVENTS) {
    window.addEventListener(event, start, { once: true, passive: true });
  }

  return () => {
    done = true;
    cleanup();
    if (idleId !== undefined) window.cancelIdleCallback(idleId);
  };
}
