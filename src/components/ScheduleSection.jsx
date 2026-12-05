import { FileText, Clock, Printer } from 'lucide-react';
import SectionHeader from './SectionHeader.jsx';
import TiltCard from './TiltCard.jsx';

/**
 * Program schedule PDF section notifying visitors of the upcoming official downloadable PDF,
 * paired with a structured 3-phase schedule preview and printable brief option.
 */
export default function ScheduleSection() {
  return (
    <section id="program-schedule" className="mx-auto max-w-[1200px] px-[5vw] py-14 sm:py-20">
      <SectionHeader
        eyebrow="SCHEDULE & TIMELINE"
        title="Program schedule PDF"
        description="The official downloadable program schedule PDF will be shared here once finalized by the organizing committee."
      />

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1.15fr_0.85fr]">
        {/* Official PDF Status Card */}
        <TiltCard
          maxTilt={3.5}
          className="rv liquid-glass liquid-glass-hover flex flex-col justify-between rounded-3xl p-6 sm:p-8"
        >
          <div>
            <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
              <span className="inline-flex items-center gap-2 rounded-full border border-[#cfe3f0] bg-white/80 px-3.5 py-1 font-mono text-[11px] font-bold tracking-wider text-[#0f5da8] uppercase dark:border-[#1e4a73] dark:bg-[#062440]/80 dark:text-[#5eead4]">
                <FileText size={14} />
                Official PDF · Pending Release
              </span>
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0e8599] dark:text-[#5eead4]">
                <Clock size={14} />
                Target: Magh 16, 2083 B.S. · 10:00 AM
              </span>
            </div>

            <h4 className="font-display mb-2 text-xl font-bold text-[#0f2942] dark:text-[#ebf8ff]">
              PRATIGYA 2.0 · Official Schedule Document
            </h4>
            <p className="mb-6 text-[0.94rem] leading-relaxed text-[#4b6982] dark:text-[#89b4cf]">
              Detailed session timings, hall allocations for Project Exhibition, Idea-verse 2026
              pitch slots, and Robotics arena inspection windows are coming soon. Please check
              back for the official downloadable PDF.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              disabled
              aria-disabled="true"
              className="btn-glass inline-flex h-11 w-full cursor-not-allowed items-center justify-center gap-2 rounded-full px-6 text-sm font-bold opacity-60 sm:w-auto"
            >
              <FileText size={16} />
              Schedule PDF coming soon
            </button>

            <button
              type="button"
              onClick={() => window.print()}
              className="btn-glass inline-flex h-11 w-full cursor-pointer items-center justify-center gap-2 rounded-full px-6 text-sm font-bold sm:w-auto"
            >
              <Printer size={15} />
              Print programme brief
            </button>
          </div>
        </TiltCard>

        {/* Compact Phase Breakdown Preview */}
        <div className="rv liquid-glass rounded-3xl p-6 sm:p-7">
          <p className="mb-4 font-mono text-[11px] font-bold tracking-[0.16em] text-[#0e8599] uppercase dark:text-[#5eead4]">
            Provisional Flow Outline
          </p>
          <ol className="space-y-4">
            <li className="border-l-2 border-[#0e8599] pl-4 dark:border-[#5eead4]">
              <span className="block text-xs font-bold text-[#4b6982] uppercase dark:text-[#89b4cf]">
                Phase 01 · Opening &amp; Dialogue
              </span>
              <strong className="font-display text-sm font-bold text-[#0f2942] dark:text-[#ebf8ff]">
                Panel Discussion &amp; Technical Orientation
              </strong>
            </li>
            <li className="border-l-2 border-[#0f5da8] pl-4 dark:border-[#38bdf8]">
              <span className="block text-xs font-bold text-[#4b6982] uppercase dark:text-[#89b4cf]">
                Phase 02 · Competitive Showcase
              </span>
              <strong className="font-display text-sm font-bold text-[#0f2942] dark:text-[#ebf8ff]">
                TechNova 2026 · BUILDX 2026 · Robotics · Engineering Darpan
              </strong>
            </li>
            <li className="border-l-2 border-[#b58b35] pl-4 dark:border-[#fbbf24]">
              <span className="block text-xs font-bold text-[#4b6982] uppercase dark:text-[#89b4cf]">
                Phase 03 · Finale
              </span>
              <strong className="font-display text-sm font-bold text-[#0f2942] dark:text-[#ebf8ff]">
                Engineering Darpan Launch, Awards &amp; Grand Closing Ceremony
              </strong>
            </li>
          </ol>
        </div>
      </div>
    </section>
  );
}
