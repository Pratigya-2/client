import { SPONSOR_TIERS } from '../data/festData.js';
import SectionHeader from './SectionHeader.jsx';

/**
 * Sponsorship opportunities section showcasing all six partner tiers.
 */
export default function SponsorsSection() {
  return (
    <section id="sponsors" className="mx-auto max-w-[1200px] px-[5vw] py-20">
      <SectionHeader
        title="Sponsorship opportunities"
        description="Sponsorship connects your organization with 5,000+ visitors, 500K+ social media reach and a focused audience of students, professionals and industry leaders."
      />

      <div className="rv grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {SPONSOR_TIERS.map((tier) => (
          <article
            key={tier.title}
            className="rounded-3xl border border-[#e0e7ef] bg-white p-6 shadow-[0_8px_28px_rgba(24,49,78,0.045)] transition-colors hover:border-[#b8d2dc]"
          >
            <h4 className="font-display mb-2 text-[1.08rem] font-bold text-[#203d5c]">
              {tier.title}
            </h4>
            <p className="text-[0.88rem] leading-relaxed text-[#5d6e83]">
              {tier.description}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}
