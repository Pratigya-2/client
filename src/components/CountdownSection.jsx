import { CalendarClock, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useCountdown } from '../hooks/useCountdown.js';
import TiltCard from './TiltCard.jsx';

/**
 * Formats a numeric timer value with a leading zero (e.g., 5 -> "05").
 */
function padTwoDigits(value) {
  return String(value).padStart(2, '0');
}

/**
 * Dedicated Live Countdown Section targeting Magh 16, 2083 B.S. at 10:00 AM NPT.
 * Reads its target timestamp from `VITE_TARGET_DATE` (or fixed Magh 16 constant)
 * via `useCountdown`, continuously counting down Days, Hours, Minutes, and Seconds.
 */
export default function CountdownSection({ onOpenRegistration }) {
  const { days, hours, minutes, seconds, isExpired, formattedTarget } = useCountdown();

  const units = [
    { label: 'Days', value: padTwoDigits(days) },
    { label: 'Hours', value: padTwoDigits(hours) },
    { label: 'Minutes', value: padTwoDigits(minutes) },
    { label: 'Seconds', value: padTwoDigits(seconds) },
  ];

  return (
    <section id="countdown" className="mx-auto max-w-[1200px] px-[5vw] py-6 sm:py-8">
      <div className="rv liquid-glass relative overflow-hidden rounded-[26px] p-5 sm:p-10">
        {/* Subtle top oceanic refraction line */}
        <div
          aria-hidden="true"
          className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-[#0f5da8] via-[#0e8599] to-[#2dd4bf] dark:from-[#38bdf8] dark:via-[#5eead4] dark:to-[#0284c7]"
        />

        <div className="flex flex-col justify-between gap-7 lg:flex-row lg:items-center lg:gap-8">
          {/* Left Narrative */}
          <div className="max-w-lg">
            <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-[#bce3e6] bg-[#ebf9fa]/90 px-3.5 py-1 text-xs font-bold tracking-wider text-[#0e8599] uppercase dark:border-[#1e5c6b] dark:bg-[#0a2f45]/80 dark:text-[#5eead4]">
              <span
                aria-hidden="true"
                className={`h-2 w-2 rounded-full ${
                  isExpired ? 'bg-[#b94a3b]' : 'animate-pulse bg-[#0e8599] dark:bg-[#5eead4]'
                }`}
              />
              {isExpired ? 'Event Window Active' : 'Countdown to Magh 16'}
            </div>

            <h3 className="font-display text-2xl font-bold text-[#0f2942] sm:text-3xl dark:text-[#ebf8ff]">
              {isExpired
                ? 'PRATIGYA 2.0 Showcase Window Has Arrived'
                : 'Countdown to Magh 16, 2083 B.S. · 10 AM'}
            </h3>

            <p className="mt-2 text-sm leading-relaxed text-[#4b6982] sm:text-base dark:text-[#89b4cf]">
              {isExpired
                ? 'The Magh 16, 10:00 AM target has arrived. Follow official SOES channels for live showcase timings.'
                : 'Prepare your engineering prototypes, Idea-verse 2026 pitch decks, and robotics machines before the national showcase begins on Magh 16 at 10:00 AM.'}
            </p>

            <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2.5 text-xs font-semibold text-[#4b6982] dark:text-[#9ecae6]">
              <span className="inline-flex items-center gap-1.5">
                <CalendarClock size={15} className="shrink-0 text-[#0f5da8] dark:text-[#5eead4]" />
                Target: {formattedTarget} (NPT)
              </span>
              {onOpenRegistration ? (
                <button
                  type="button"
                  onClick={() => onOpenRegistration('exhibition')}
                  className="inline-flex min-h-[36px] cursor-pointer items-center gap-1 font-bold text-[#0f5da8] transition-colors hover:text-[#0e8599] dark:text-[#5eead4] dark:hover:text-white"
                >
                  Register your team now <ArrowRight size={14} />
                </button>
              ) : (
                <Link
                  to="/register"
                  className="inline-flex min-h-[36px] items-center gap-1 font-bold text-[#0f5da8] transition-colors hover:text-[#0e8599] dark:text-[#5eead4] dark:hover:text-white"
                >
                  Register your team now <ArrowRight size={14} />
                </Link>
              )}
            </div>
          </div>

          {/* Right Live 3D-Tilted Timer Grid */}
          <div
            role="timer"
            aria-label={`Time remaining until Magh 16, 10 AM PRATIGYA 2.0: ${days} days, ${hours} hours, ${minutes} minutes, ${seconds} seconds`}
            className="grid grid-cols-2 gap-2.5 sm:grid-cols-4 sm:gap-4"
          >
            {units.map((unit) => (
              <TiltCard
                key={unit.label}
                maxTilt={8}
                className="liquid-glass liquid-glass-hover flex min-w-[84px] flex-col items-center justify-center rounded-2xl px-3 py-3.5 text-center sm:min-w-[104px] sm:px-4 sm:py-5"
              >
                <span className="font-display text-3xl font-bold tabular-nums text-[#0f5da8] sm:text-4xl dark:text-[#5eead4]">
                  {unit.value}
                </span>
                <span className="mt-1 text-[10px] font-bold tracking-[0.16em] text-[#4b6982] uppercase sm:text-[11px] dark:text-[#89b4cf]">
                  {unit.label}
                </span>
              </TiltCard>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
