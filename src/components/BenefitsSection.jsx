import { BENEFITS } from '../data/festData.js';
import SectionHeader from './SectionHeader.jsx';

/**
 * Benefits section ("Why take part?") highlighting four key outcomes for student participants.
 */
export default function BenefitsSection() {
  return (
    <section id="benefits" className="mx-auto max-w-[1200px] px-[5vw] py-14 sm:py-20">
      <SectionHeader
        title="Why take part?"
        description="PRATIGYA 2.0 gives students a place to learn by doing, share their work and connect with peers from across Nepal."
      />

      <div className="rv grid grid-cols-1 gap-px overflow-hidden rounded-3xl border border-[#e2e9f0] bg-[#e2e9f0] sm:grid-cols-2 lg:grid-cols-4 dark:border-[#1f3463] dark:bg-[#1f3463]">
        {BENEFITS.map((benefit) => (
          <div
            key={benefit.number}
            className="bg-white p-6 transition-colors duration-200 hover:bg-[#f5f9fb] sm:p-7 dark:bg-[#08122e]/92 dark:hover:bg-[#102454]"
          >
            <b className="mb-2 block text-2xl font-bold text-[#16877f] dark:text-[#38e1ff]">
              {benefit.number}
            </b>
            <h4 className="font-display mb-1.5 text-[1.08rem] font-bold text-[#203d5c] dark:text-[#eef4ff]">
              {benefit.title}
            </h4>
            <p className="text-[0.9rem] leading-relaxed text-[#5d6e83] dark:text-[#93a7cf]">
              {benefit.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
