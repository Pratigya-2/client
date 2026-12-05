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

      <div className="rv grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
        {REACH_STATS.map((stat) => (
          <div
            key={stat.label}
            className="liquid-glass liquid-glass-hover rounded-3xl p-5 text-center sm:p-7"
          >
            <b className="font-display mb-1.5 block text-[clamp(1.35rem,3vw,2rem)] font-bold text-[#0e8599] dark:text-[#5eead4]">
              {stat.value}
            </b>
            <h4 className="font-display text-sm font-bold text-[#0f2942] sm:text-base dark:text-[#ebf8ff]">
              {stat.label}
            </h4>
          </div>
        ))}
      </div>
    </section>
  );
}
