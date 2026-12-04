import { SPONSOR_TIERS } from '../data/festData.js';
import SectionHeader from './SectionHeader.jsx';
import TiltCard from './TiltCard.jsx';

/**
 * Sponsorship opportunities section showcasing all six partner tiers
 * with 3D tilt cards and formal tier indexing.
 */
export default function SponsorsSection() {
  return (
    <section id="sponsors" className="mx-auto max-w-[1200px] px-[5vw] py-14 sm:py-20">
      <SectionHeader
        eyebrow="PARTNERSHIPS & BRANDING"
        title="Sponsorship opportunities"
        description="Sponsorship connects your organization with 5,000+ visitors, 500K+ social media reach and a focused audience of students, professionals and industry leaders."
      />

      <div className="rv grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {SPONSOR_TIERS.map((tier, index) => (
          <TiltCard
            key={tier.title}
            as="article"
            maxTilt={4.5}
            className="flex flex-col justify-between rounded-3xl border border-[#e0e7ef] bg-white p-6 shadow-[0_8px_28px_rgba(24,49,78,0.045)] hover:border-[#b8d2dc] hover:shadow-[0_16px_36px_rgba(24,49,78,0.09)] dark:border-[#1f3463] dark:bg-[#08122e]/82 dark:shadow-[0_12px_36px_rgba(0,0,0,0.4)] dark:hover:border-[#38e1ff]/45"
          >
            <div>
              <span className="mb-3 inline-block rounded-full border border-[#dce5ef] bg-[#f4f7fb] px-2.5 py-0.5 font-mono text-[10px] font-bold tracking-[0.14em] text-[#174e91] uppercase dark:border-[#243d70] dark:bg-[#0b193d] dark:text-[#38e1ff]">
                TIER {String(index + 1).padStart(2, '0')}
              </span>
              <h4 className="font-display mb-2 text-[1.12rem] font-bold text-[#203d5c] dark:text-[#eef4ff]">
                {tier.title}
              </h4>
              <p className="text-[0.9rem] leading-relaxed text-[#5d6e83] dark:text-[#93a7cf]">
                {tier.description}
              </p>
            </div>
          </TiltCard>
        ))}
      </div>

      <div className="rv mt-8 flex flex-col items-start justify-between gap-4 rounded-3xl border border-[#dce5ef] bg-white p-6 sm:flex-row sm:items-center sm:p-7 dark:border-[#1f3463] dark:bg-[#08122e]/82">
        <div>
          <h4 className="font-display text-lg font-bold text-[#203d5c] dark:text-[#eef4ff]">
            Interested in partnering with PRATIGYA 2.0?
          </h4>
          <p className="mt-1 text-sm text-[#5d6e83] dark:text-[#93a7cf]">
            Reach the SOES organizing committee directly for the official sponsorship prospectus.
          </p>
        </div>
        <a
          href="mailto:societyofengineeringstudent@gmail.com?subject=PRATIGYA%202.0%20Sponsorship%20Inquiry"
          className="btn-primary inline-flex min-h-[44px] shrink-0 items-center justify-center rounded-full px-6 py-2.5 text-sm font-bold text-white"
        >
          Request sponsorship deck
        </a>
      </div>
    </section>
  );
}
