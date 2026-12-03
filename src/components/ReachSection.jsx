import { REACH_STATS } from '../data/festData.js';
import SectionHeader from './SectionHeader.jsx';

/**
 * National participation target stats banner (5 metrics across Nepal).
 */
export default function ReachSection() {
  return (
    <section id="reach" className="mx-auto max-w-[1200px] px-[5vw] py-20">
      <SectionHeader
        title="Our national participation target"
        description="PRATIGYA 2.0 aims to engage students and institutions across Mahendranagar, Dhangadhi, the Far-Western region and Nepal."
      />

      <div className="rv grid grid-cols-2 gap-px overflow-hidden rounded-3xl border border-[#e2e9f0] bg-[#e2e9f0] sm:grid-cols-3 lg:grid-cols-5">
        {REACH_STATS.map((stat) => (
          <div
            key={stat.label}
            className="bg-white p-7 text-center transition-colors duration-200 hover:bg-[#f5f9fb]"
          >
            <b className="font-display mb-1.5 block text-[clamp(1.4rem,3vw,2rem)] font-bold text-[#16877f]">
              {stat.value}
            </b>
            <h4 className="font-display text-base font-bold text-[#203d5c]">
              {stat.label}
            </h4>
          </div>
        ))}
      </div>
    </section>
  );
}
