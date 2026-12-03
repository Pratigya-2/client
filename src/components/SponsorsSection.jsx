import { SPONSOR_TIERS } from '../data/festData.js';
import SectionHeader from './SectionHeader.jsx';

/**
 * Sponsorship opportunities section showcasing all six partner tiers.
 */
export default function SponsorsSection() {
  return (
    <section id="sponsors" className="mx-auto max-w-[1200px] px-[5vw] py-14 sm:py-20">
      <SectionHeader
        title="Sponsorship opportunities"
        description="Sponsorship connects your organization with 5,000+ visitors, 500K+ social media reach and a focused audience of students, professionals and industry leaders."
      />

      <div className="rv grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {SPONSOR_TIERS.map((tier) => (
          <article
            key={tier.title}
            className="rounded-3xl border border-[#e0e7ef] bg-white p-6 shadow-[0_8px_28px_rgba(24,49,78,0.045)] transition-colors hover:border-[#b8d2dc] dark:border-[#1f3463] dark:bg-[#08122e]/82 dark:shadow-[0_12px_36px_rgba(0,0,0,0.4)] dark:hover:border-[#38e1ff]/45"
          >
            <h4 className="font-display mb-2 text-[1.08rem] font-bold text-[#203d5c] dark:text-[#eef4ff]">
              {tier.title}
            </h4>
            <p className="text-[0.88rem] leading-relaxed text-[#5d6e83] dark:text-[#93a7cf]">
              {tier.description}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}
