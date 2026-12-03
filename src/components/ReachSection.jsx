import { REACH_STATS } from '../data/festData.js';
import SectionHeader from './SectionHeader.jsx';

/**
 * National participation target stats banner (5 metrics across Nepal).
 */
export default function ReachSection() {
  return (
    <section id="reach" className="mx-auto max-w-[1200px] px-[5vw] py-14 sm:py-20">
      <SectionHeader
        title="Our national participation target"
        description="PRATIGYA 2.0 aims to engage students and institutions across Mahendranagar, Dhangadhi, the Far-Western region and Nepal."
      />

      <div className="rv grid grid-cols-2 gap-px overflow-hidden rounded-3xl border border-[#e2e9f0] bg-[#e2e9f0] sm:grid-cols-3 lg:grid-cols-5 dark:border-[#1f3463] dark:bg-[#1f3463]">
        {REACH_STATS.map((stat) => (
          <div
            key={stat.label}
            className="bg-white p-5 text-center transition-colors duration-200 hover:bg-[#f5f9fb] sm:p-7 dark:bg-[#08122e]/92 dark:hover:bg-[#102454]"
          >
            <b className="font-display mb-1.5 block text-[clamp(1.35rem,3vw,2rem)] font-bold text-[#16877f] dark:text-[#38e1ff]">
              {stat.value}
            </b>
            <h4 className="font-display text-sm font-bold text-[#203d5c] sm:text-base dark:text-[#eef4ff]">
              {stat.label}
            </h4>
          </div>
        ))}
      </div>
    </section>
  );
}
