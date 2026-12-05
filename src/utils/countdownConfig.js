/**
 * Default fixed ISO-8601 countdown target: Magh 16, 2083 B.S. at 10:00 AM Nepal Time (+05:45),
 * corresponding to January 30, 2027 10:00 AM NPT in standard ISO format.
 * Because this is a fixed calendar timestamp (or configured via `VITE_TARGET_DATE`),
 * the countdown never resets when a user refreshes or reopens the browser.
 */
export const DEFAULT_TARGET_DATE = '2027-01-30T10:00:00+05:45';
export const DEFAULT_TARGET_BS_LABEL = 'Magh 16, 2083 B.S., 10:00 AM';

/**
 * Resolves the target timestamp (in epoch milliseconds) from `import.meta.env.VITE_TARGET_DATE`
 * with a safe fallback to `DEFAULT_TARGET_DATE` if unset or malformed.
 *
 * @returns {{ targetMs: number, targetIso: string, formattedTarget: string }}
 */
export function resolveCountdownTarget() {
  const configured = import.meta.env?.VITE_TARGET_DATE?.trim();
  const candidateIso = configured || DEFAULT_TARGET_DATE;
  const parsedMs = Date.parse(candidateIso);

  const isValid = Number.isFinite(parsedMs);
  if (!isValid && configured) {
    console.warn(
      `[Countdown] Invalid VITE_TARGET_DATE "${configured}". Falling back to ${DEFAULT_TARGET_DATE}.`
    );
  }

  const defaultMs = Date.parse(DEFAULT_TARGET_DATE);
  const targetIso = isValid ? candidateIso : DEFAULT_TARGET_DATE;
  const targetMs = isValid ? parsedMs : defaultMs;

  const formattedTarget =
    targetMs === defaultMs
      ? DEFAULT_TARGET_BS_LABEL
      : new Intl.DateTimeFormat('en-US', {
          dateStyle: 'long',
          timeStyle: 'short',
          timeZone: 'Asia/Kathmandu',
        }).format(new Date(targetMs));

  return { targetMs, targetIso, formattedTarget };
}

/**
 * Breaks down remaining milliseconds until `targetMs` into Days, Hours, Minutes, and Seconds.
 *
 * @param {number} targetMs - Target UTC epoch timestamp in milliseconds.
 * @param {number} [nowMs=Date.now()] - Reference current time in milliseconds.
 * @returns {{ days: number, hours: number, minutes: number, seconds: number, totalMs: number, isExpired: boolean }}
 */
export function calculateTimeRemaining(targetMs, nowMs = Date.now()) {
  const diff = Math.max(0, targetMs - nowMs);
  const totalSeconds = Math.floor(diff / 1000);

  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  return {
    days,
    hours,
    minutes,
    seconds,
    totalMs: diff,
    isExpired: diff === 0,
  };
}
