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

      <div className="rv grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {BENEFITS.map((benefit) => (
          <div
            key={benefit.number}
            className="liquid-glass liquid-glass-hover rounded-3xl p-6 sm:p-7"
          >
            <b className="mb-2 block text-2xl font-bold text-[#0e8599] dark:text-[#5eead4]">
              {benefit.number}
            </b>
            <h4 className="font-display mb-1.5 text-[1.08rem] font-bold text-[#0f2942] dark:text-[#ebf8ff]">
              {benefit.title}
            </h4>
            <p className="text-[0.9rem] leading-relaxed text-[#4b6982] dark:text-[#89b4cf]">
              {benefit.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
