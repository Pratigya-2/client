import { CalendarClock, ArrowRight } from 'lucide-react';
import { useCountdown } from '../hooks/useCountdown.js';

/**
 * Formats a numeric timer value with a leading zero (e.g., 5 -> "05").
 */
function padTwoDigits(value) {
  return String(value).padStart(2, '0');
}

/**
 * Dedicated 60-Day Live Countdown Section.
 * Reads its target timestamp from `VITE_TARGET_DATE` (or fixed default constant) via `useCountdown`,
 * continuously counting down Days, Hours, Minutes, and Seconds every second without resetting on reload.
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
    <section id="countdown" className="mx-auto max-w-[1200px] px-[5vw] py-8">
      <div className="rv relative overflow-hidden rounded-[26px] border border-[#dce5ef] bg-white p-6 shadow-[0_12px_36px_rgba(24,49,78,0.06)] sm:p-10">
        {/* Subtle top gradient accent stripe */}
        <div
          aria-hidden="true"
          className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-[#174e91] via-[#16877f] to-[#b94a3b]"
        />

        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-center">
          {/* Left Narrative */}
          <div className="max-w-lg">
            <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-[#d6e7e4] bg-[#eef7f6] px-3.5 py-1 text-xs font-bold tracking-wider text-[#16877f] uppercase">
              <span
                aria-hidden="true"
                className={`h-2 w-2 rounded-full ${
                  isExpired ? 'bg-[#b94a3b]' : 'animate-pulse bg-[#16877f]'
                }`}
              />
              {isExpired ? 'Event Window Active' : '60-Day Live Countdown'}
            </div>

            <h3 className="font-display text-2xl font-bold text-[#193b5d] sm:text-3xl">
              {isExpired
                ? 'PRATIGYA 2.0 Showcase Window Has Arrived'
                : 'Countdown to PRATIGYA 2.0'}
            </h3>

            <p className="mt-2 text-sm leading-relaxed text-[#5d6e83] sm:text-base">
              {isExpired
                ? 'The countdown target has been reached. Follow official SOES channels for live showcase timings.'
                : 'Prepare your engineering prototypes, physical models, and Idea-verse 2026 pitch decks before the national showcase begins.'}
            </p>

            <div className="mt-4 flex flex-wrap items-center gap-4 text-xs font-semibold text-[#53677f]">
              <span className="inline-flex items-center gap-1.5">
                <CalendarClock size={15} className="text-[#174e91]" />
                Target date: {formattedTarget} (NPT)
              </span>
              <button
                type="button"
                onClick={() => onOpenRegistration?.('exhibition')}
                className="inline-flex items-center gap-1 font-bold text-[#174e91] transition-colors hover:text-[#16877f]"
              >
                Register your team now <ArrowRight size={14} />
              </button>
            </div>
          </div>

          {/* Right Live Timer Grid */}
          <div
            role="timer"
            aria-label={`Time remaining until PRATIGYA 2.0: ${days} days, ${hours} hours, ${minutes} minutes, ${seconds} seconds`}
            className="grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4"
          >
            {units.map((unit) => (
              <div
                key={unit.label}
                className="flex min-w-[92px] flex-col items-center justify-center rounded-2xl border border-[#dce5ef] bg-gradient-to-b from-[#f8fbfe] to-[#eff4fa] px-4 py-4 text-center shadow-xs transition-colors hover:border-[#16877f]/50 sm:min-w-[106px] sm:py-5"
              >
                <span className="font-display text-3xl font-bold tabular-nums text-[#174e91] sm:text-4xl">
                  {unit.value}
                </span>
                <span className="mt-1 text-[11px] font-bold tracking-[0.16em] text-[#5d6e83] uppercase">
                  {unit.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
