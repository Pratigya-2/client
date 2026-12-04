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
 * Dedicated Live Countdown Section targeting February 1, 2027.
 * Reads its target timestamp from `VITE_TARGET_DATE` (or fixed default Feb 1 constant)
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
      <div className="rv relative overflow-hidden rounded-[26px] border border-[#dce5ef] bg-white p-5 shadow-[0_12px_36px_rgba(24,49,78,0.06)] sm:p-10 dark:border-[#1f3463] dark:bg-[#08122e]/85 dark:shadow-[0_18px_48px_rgba(0,0,0,0.45)] dark:backdrop-blur-md">
        {/* Subtle top gradient accent stripe */}
        <div
          aria-hidden="true"
          className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-[#174e91] via-[#16877f] to-[#b94a3b] dark:from-[#3b82ff] dark:via-[#38e1ff] dark:to-[#3b82ff]"
        />

        <div className="flex flex-col justify-between gap-7 lg:flex-row lg:items-center lg:gap-8">
          {/* Left Narrative */}
          <div className="max-w-lg">
            <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-[#d6e7e4] bg-[#eef7f6] px-3.5 py-1 text-xs font-bold tracking-wider text-[#16877f] uppercase dark:border-[#38e1ff]/30 dark:bg-[#102652] dark:text-[#38e1ff]">
              <span
                aria-hidden="true"
                className={`h-2 w-2 rounded-full ${
                  isExpired ? 'bg-[#b94a3b]' : 'animate-pulse bg-[#16877f] dark:bg-[#4ade80]'
                }`}
              />
              {isExpired ? 'Event Window Active' : 'Countdown to Feb 1'}
            </div>

            <h3 className="font-display text-2xl font-bold text-[#193b5d] sm:text-3xl dark:text-[#eef4ff]">
              {isExpired
                ? 'PRATIGYA 2.0 Showcase Window Has Arrived'
                : 'Countdown to February 1, 2027'}
            </h3>

            <p className="mt-2 text-sm leading-relaxed text-[#5d6e83] sm:text-base dark:text-[#93a7cf]">
              {isExpired
                ? 'The February 1 target has arrived. Follow official SOES channels for live showcase timings.'
                : 'Prepare your engineering prototypes, Idea-verse 2026 pitch decks, and robotics machines before the national showcase begins on Feb 1.'}
            </p>

            <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2.5 text-xs font-semibold text-[#53677f] dark:text-[#adc2eb]">
              <span className="inline-flex items-center gap-1.5">
                <CalendarClock size={15} className="shrink-0 text-[#174e91] dark:text-[#38e1ff]" />
                Target: {formattedTarget} (NPT)
              </span>
              {onOpenRegistration ? (
                <button
                  type="button"
                  onClick={() => onOpenRegistration('exhibition')}
                  className="inline-flex min-h-[36px] cursor-pointer items-center gap-1 font-bold text-[#174e91] transition-colors hover:text-[#16877f] dark:text-[#38e1ff] dark:hover:text-white"
                >
                  Register your team now <ArrowRight size={14} />
                </button>
              ) : (
                <Link
                  to="/register"
                  className="inline-flex min-h-[36px] items-center gap-1 font-bold text-[#174e91] transition-colors hover:text-[#16877f] dark:text-[#38e1ff] dark:hover:text-white"
                >
                  Register your team now <ArrowRight size={14} />
                </Link>
              )}
            </div>
          </div>

          {/* Right Live 3D-Tilted Timer Grid */}
          <div
            role="timer"
            aria-label={`Time remaining until February 1 PRATIGYA 2.0: ${days} days, ${hours} hours, ${minutes} minutes, ${seconds} seconds`}
            className="grid grid-cols-2 gap-2.5 sm:grid-cols-4 sm:gap-4"
          >
            {units.map((unit) => (
              <TiltCard
                key={unit.label}
                maxTilt={8}
                className="flex min-w-[84px] flex-col items-center justify-center rounded-2xl border border-[#dce5ef] bg-gradient-to-b from-[#f8fbfe] to-[#eff4fa] px-3 py-3.5 text-center shadow-xs hover:border-[#16877f]/50 sm:min-w-[104px] sm:px-4 sm:py-5 dark:border-[#243d70] dark:from-[#0e1f4d] dark:to-[#081331] dark:hover:border-[#38e1ff]/60"
              >
                <span className="font-display text-3xl font-bold tabular-nums text-[#174e91] sm:text-4xl dark:text-[#38e1ff]">
                  {unit.value}
                </span>
                <span className="mt-1 text-[10px] font-bold tracking-[0.16em] text-[#5d6e83] uppercase sm:text-[11px] dark:text-[#93a7cf]">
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
