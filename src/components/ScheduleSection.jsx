import SectionHeader from './SectionHeader.jsx';

/**
 * Program schedule placeholder panel notifying visitors of the upcoming official PDF.
 */
export default function ScheduleSection() {
  return (
    <section id="program-schedule" className="mx-auto max-w-[1200px] px-[5vw] py-14 sm:py-20">
      <SectionHeader
        title="Program schedule"
        description="The official program schedule PDF will be shared here once it is ready."
      />

      <div className="rv max-w-[820px] rounded-3xl border border-[#e0e7ef] bg-white p-6 shadow-[0_8px_28px_rgba(24,49,78,0.045)] sm:p-7 dark:border-[#1f3463] dark:bg-[#08122e]/82 dark:shadow-[0_12px_36px_rgba(0,0,0,0.4)]">
        <h4 className="font-display mb-2 text-lg font-bold text-[#203d5c] dark:text-[#eef4ff]">
          PRATIGYA 2.0 · 2026
        </h4>
        <p className="mb-5 text-[0.94rem] text-[#5d6e83] dark:text-[#93a7cf]">
          Detailed event timings and session information are coming soon. Please check back for
          the downloadable schedule.
        </p>
        <button
          type="button"
          disabled
          aria-disabled="true"
          className="inline-flex min-h-[44px] w-full cursor-not-allowed items-center justify-center rounded-full border border-[#cbd9e6] bg-white px-7 py-3 text-sm font-bold text-[#21486f] opacity-60 sm:w-auto dark:border-[#2a457a] dark:bg-[#0c1b42] dark:text-[#c9dbff]"
        >
          Schedule PDF coming soon
        </button>
      </div>
    </section>
  );
}
