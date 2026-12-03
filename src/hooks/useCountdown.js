import { useEffect, useMemo, useState } from 'react';
import {
  calculateTimeRemaining,
  resolveCountdownTarget,
} from '../utils/countdownConfig.js';

/**
 * React hook powering the 60-Day Live Countdown timer.
 * Computes remaining Days, Hours, Minutes, and Seconds every second relative to
 * the configured target timestamp (`VITE_TARGET_DATE` or fixed fallback constant),
 * so the timer stays accurate across reloads and never resets on page refresh.
 */
export function useCountdown() {
  const { targetMs, targetIso, formattedTarget } = useMemo(
    () => resolveCountdownTarget(),
    []
  );

  // Store remaining time parts in React state, initialized synchronously on first render
  const [remaining, setRemaining] = useState(() => calculateTimeRemaining(targetMs));

  useEffect(() => {
    // Recalculate immediately in case targetMs changed or mount took a tick
    setRemaining(calculateTimeRemaining(targetMs));

    const timerId = window.setInterval(() => {
      const next = calculateTimeRemaining(targetMs);
      setRemaining(next);

      if (next.isExpired) {
        window.clearInterval(timerId);
      }
    }, 1000);

    return () => window.clearInterval(timerId);
  }, [targetMs]);

  return {
    ...remaining,
    targetIso,
    formattedTarget,
  };
}
