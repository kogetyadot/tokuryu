import { useEffect, useRef, useState } from 'react';

/**
 * Smoothly interpolates numeric HUD counters (rolling score/cash ticker)
 * so gains and losses feel tactile instead of snapping abruptly.
 */
export function useRollingNumber(target: number, durationMs = 420): number {
  const [display, setDisplay] = useState<number>(target);
  const currentRef = useRef<number>(target);

  useEffect(() => {
    const startVal = currentRef.current;
    const diff = target - startVal;
    if (Math.abs(diff) < 0.5) {
      currentRef.current = target;
      setDisplay(target);
      return;
    }

    let rafId = 0;
    const startTime = performance.now();

    const step = (now: number) => {
      const t = Math.min(1, (now - startTime) / durationMs);
      const eased = 1 - Math.pow(1 - t, 3); // easeOutCubic
      const next = startVal + diff * eased;
      currentRef.current = next;
      setDisplay(next);
      if (t < 1) {
        rafId = requestAnimationFrame(step);
      } else {
        currentRef.current = target;
        setDisplay(target);
      }
    };

    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [target, durationMs]);

  return display;
}
