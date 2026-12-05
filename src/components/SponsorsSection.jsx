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
            className="liquid-glass liquid-glass-hover flex flex-col justify-between rounded-3xl p-6"
          >
            <div>
              <span className="mb-3 inline-block rounded-full border border-[#cfe3f0] bg-white/80 px-2.5 py-0.5 font-mono text-[10px] font-bold tracking-[0.14em] text-[#0f5da8] uppercase dark:border-[#1e4a73] dark:bg-[#062440]/80 dark:text-[#5eead4]">
                Tier {String(index + 1).padStart(2, '0')}
              </span>
              <h4 className="font-display mb-2 text-[1.12rem] font-bold text-[#0f2942] dark:text-[#ebf8ff]">
                {tier.title}
              </h4>
              <p className="text-[0.9rem] leading-relaxed text-[#4b6982] dark:text-[#89b4cf]">
                {tier.description}
              </p>
            </div>
          </TiltCard>
        ))}
      </div>

      <div className="rv liquid-glass mt-8 flex flex-col items-start justify-between gap-4 rounded-3xl p-6 sm:flex-row sm:items-center sm:p-7">
        <div>
          <h4 className="font-display text-lg font-bold text-[#0f2942] dark:text-[#ebf8ff]">
            Interested in partnering with PRATIGYA 2.0?
          </h4>
          <p className="mt-1 text-sm text-[#4b6982] dark:text-[#89b4cf]">
            Reach the SOES organizing committee directly for the official sponsorship prospectus.
          </p>
        </div>
        <a
          href="mailto:societyofengineeringstudent@gmail.com?subject=PRATIGYA%202.0%20Sponsorship%20Inquiry"
          className="btn-primary inline-flex h-11 shrink-0 items-center justify-center rounded-full px-6 text-sm font-bold text-white"
        >
          Request sponsorship deck
        </a>
      </div>
    </section>
  );
}
