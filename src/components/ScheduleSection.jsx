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
          className="rv flex flex-col justify-between rounded-3xl border border-[#e0e7ef] bg-white p-6 shadow-[0_8px_28px_rgba(24,49,78,0.045)] sm:p-8 dark:border-[#1f3463] dark:bg-[#08122e]/82 dark:shadow-[0_12px_36px_rgba(0,0,0,0.4)]"
        >
          <div>
            <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
              <span className="inline-flex items-center gap-2 rounded-full border border-[#dce5ef] bg-[#f4f7fb] px-3.5 py-1 font-mono text-[11px] font-bold tracking-wider text-[#174e91] uppercase dark:border-[#243d70] dark:bg-[#0b193d] dark:text-[#38e1ff]">
                <FileText size={14} />
                OFFICIAL PDF // PENDING RELEASE
              </span>
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#16877f] dark:text-[#38e1ff]">
                <Clock size={14} />
                Target: Feb 1, 2027
              </span>
            </div>

            <h4 className="font-display mb-2 text-xl font-bold text-[#203d5c] dark:text-[#eef4ff]">
              PRATIGYA 2.0 · Official Schedule Document
            </h4>
            <p className="mb-6 text-[0.94rem] leading-relaxed text-[#5d6e83] dark:text-[#93a7cf]">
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
              className="inline-flex min-h-[44px] w-full cursor-not-allowed items-center justify-center gap-2 rounded-full border border-[#cbd9e6] bg-white px-7 py-3 text-sm font-bold text-[#21486f] opacity-60 sm:w-auto dark:border-[#2a457a] dark:bg-[#0c1b42] dark:text-[#c9dbff]"
            >
              <FileText size={16} />
              Schedule PDF coming soon
            </button>

            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex min-h-[44px] w-full cursor-pointer items-center justify-center gap-2 rounded-full border border-[#cbd9e6] bg-[#f4f7fb] px-5 py-3 text-sm font-bold text-[#21486f] transition-colors hover:border-[#16877f] sm:w-auto dark:border-[#2a457a] dark:bg-[#0d1d46] dark:text-[#dbe8ff] dark:hover:border-[#38e1ff]"
            >
              <Printer size={15} />
              Print programme brief
            </button>
          </div>
        </TiltCard>

        {/* Compact Phase Breakdown Preview */}
        <div className="rv rounded-3xl border border-[#e0e7ef] bg-gradient-to-br from-[#f6f9fc] to-white p-6 shadow-[0_8px_28px_rgba(24,49,78,0.04)] sm:p-7 dark:border-[#1f3463] dark:from-[#0b193d]/85 dark:to-[#08122e]/90">
          <p className="mb-4 font-mono text-[11px] font-bold tracking-[0.16em] text-[#16877f] uppercase dark:text-[#38e1ff]">
            PROVISIONAL FLOW OUTLINE
          </p>
          <ol className="space-y-4">
            <li className="border-l-2 border-[#16877f] pl-4 dark:border-[#38e1ff]">
              <span className="block text-xs font-bold text-[#5d6e83] uppercase dark:text-[#93a7cf]">
                Phase 01 · Opening &amp; Dialogue
              </span>
              <strong className="font-display text-sm font-bold text-[#203d5c] dark:text-[#eef4ff]">
                Panel Discussion &amp; Technical Orientation
              </strong>
            </li>
            <li className="border-l-2 border-[#174e91] pl-4 dark:border-[#3b82ff]">
              <span className="block text-xs font-bold text-[#5d6e83] uppercase dark:text-[#93a7cf]">
                Phase 02 · Competitive Showcase
              </span>
              <strong className="font-display text-sm font-bold text-[#203d5c] dark:text-[#eef4ff]">
                TechNova 2026 · BUILDX 2026 · Robotics · Engineering Darpan
              </strong>
            </li>
            <li className="border-l-2 border-[#b58b35] pl-4 dark:border-[#e6c57d]">
              <span className="block text-xs font-bold text-[#5d6e83] uppercase dark:text-[#93a7cf]">
                Phase 03 · Finale
              </span>
              <strong className="font-display text-sm font-bold text-[#203d5c] dark:text-[#eef4ff]">
                Engineering Darpan Launch, Awards &amp; Grand Closing Ceremony
              </strong>
            </li>
          </ol>
        </div>
      </div>
    </section>
  );
}
