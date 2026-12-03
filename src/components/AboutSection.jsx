import { ABOUT_PILLARS } from '../data/festData.js';
import SectionHeader from './SectionHeader.jsx';

/**
 * About section detailing the Society of Engineering Students (SOES), PRATIGYA Season 1,
 * Engineering Darpan, and FWU YouthMappers alongside a 2x2 engineering pillar grid.
 */
export default function AboutSection() {
  return (
    <section id="about" className="mx-auto max-w-[1200px] px-[5vw] py-20">
      <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
        <div className="rv">
          <SectionHeader title="A national stage for young engineers" className="mb-6" />

          <div className="space-y-4 text-[0.98rem] leading-relaxed text-[#5d6e83]">
            <p>
              प्रतिज्ञा 2.0 is the second edition of the annual student-focused initiative of
              the Society of Engineering Students (SOES), organized at Far Western University.
              It brings technical and non-technical activities, competitions, innovation and
              exhibitions into one national platform.
            </p>
            <p>
              Building on PRATIGYA Season 1, a two-day university-level student festival held in
              2079, the second edition promotes innovation, research, teamwork and practical
              learning beyond the classroom. Participants connect with fellow students,
              professionals and the wider engineering community.
            </p>
            <p>
              SOES, founded in 2013, also promotes initiatives including Engineering Darpan. Far
              Western University YouthMappers, established in 2024, contributes mapping,
              geospatial skills and collaborative capacity-building.
            </p>
          </div>
        </div>

        {/* Hairline 2x2 Pillar Grid */}
        <div className="rv grid grid-cols-1 gap-px overflow-hidden rounded-3xl border border-[#e2e9f0] bg-[#e2e9f0] sm:grid-cols-2">
          {ABOUT_PILLARS.map((pillar) => (
            <div
              key={pillar.title}
              className="bg-white p-7 transition-colors duration-200 hover:bg-[#f5f9fb]"
            >
              <b className="mb-2 block text-2xl text-[#16877f]">{pillar.symbol}</b>
              <h4 className="font-display mb-1.5 text-[1.1rem] font-bold text-[#203d5c]">
                {pillar.title}
              </h4>
              <p className="text-[0.9rem] text-[#5d6e83]">{pillar.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
