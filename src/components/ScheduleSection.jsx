import SectionHeader from './SectionHeader.jsx';

/**
 * Program schedule placeholder panel notifying visitors of the upcoming official PDF.
 */
export default function ScheduleSection() {
  return (
    <section id="program-schedule" className="mx-auto max-w-[1200px] px-[5vw] py-20">
      <SectionHeader
        title="Program schedule"
        description="The official program schedule PDF will be shared here once it is ready."
      />

      <div className="rv max-w-[820px] rounded-3xl border border-[#e0e7ef] bg-white p-7 shadow-[0_8px_28px_rgba(24,49,78,0.045)]">
        <h4 className="font-display mb-2 text-lg font-bold text-[#203d5c]">
          PRATIGYA 2.0 · 2026
        </h4>
        <p className="mb-5 text-[0.95rem] text-[#5d6e83]">
          Detailed event timings and session information are coming soon. Please check back for
          the downloadable schedule.
        </p>
        <button
          type="button"
          disabled
          aria-disabled="true"
          className="inline-flex cursor-not-allowed items-center justify-center rounded-full border border-[#cbd9e6] bg-white px-7 py-3.5 text-sm font-bold text-[#21486f] opacity-60"
        >
          Schedule PDF coming soon
        </button>
      </div>
    </section>
  );
}
