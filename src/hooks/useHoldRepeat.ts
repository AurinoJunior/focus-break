import { useRef, useEffect } from 'react';

const INITIAL_DELAY = 400;
const INITIAL_INTERVAL = 120;
const FAST_INTERVAL = 40;
const ACCELERATION_AFTER = 1200;

export function useHoldRepeat(callback: () => void) {
  // Always keep latest callback in a ref to avoid stale closure
  const callbackRef = useRef(callback);
  useEffect(() => { callbackRef.current = callback; }, [callback]);

  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const accelRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  function stop() {
    if (timeoutRef.current) { clearTimeout(timeoutRef.current); timeoutRef.current = null; }
    if (intervalRef.current) { clearInterval(intervalRef.current); intervalRef.current = null; }
    if (accelRef.current) { clearTimeout(accelRef.current); accelRef.current = null; }
  }

  function start() {
    callbackRef.current();

    timeoutRef.current = setTimeout(() => {
      intervalRef.current = setInterval(() => callbackRef.current(), INITIAL_INTERVAL);

      accelRef.current = setTimeout(() => {
        if (intervalRef.current) clearInterval(intervalRef.current);
        intervalRef.current = setInterval(() => callbackRef.current(), FAST_INTERVAL);
      }, ACCELERATION_AFTER);
    }, INITIAL_DELAY);
  }

  return {
    onMouseDown: start,
    onMouseUp: stop,
    onMouseLeave: stop,
    onTouchStart: (e: React.TouchEvent) => { e.preventDefault(); start(); },
    onTouchEnd: stop,
  };
}
