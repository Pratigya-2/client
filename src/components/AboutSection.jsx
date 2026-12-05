import { ABOUT_PILLARS } from '../data/festData.js';
import SectionHeader from './SectionHeader.jsx';

/**
 * About section detailing the Society of Engineering Students (SOES), PRATIGYA Season 1,
 * Engineering Darpan, and FWU YouthMappers alongside a 2x2 engineering pillar grid.
 */
export default function AboutSection() {
  return (
    <section id="about" className="mx-auto max-w-[1200px] px-[5vw] py-14 sm:py-20">
      <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
        <div className="rv">
          <SectionHeader title="A national stage for young engineers" className="mb-5 sm:mb-6" />

          <div className="space-y-4 text-[0.95rem] leading-relaxed text-[#4b6982] sm:text-[0.98rem] dark:text-[#89b4cf]">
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

        {/* Liquid-Glass 2x2 Pillar Grid */}
        <div className="rv grid grid-cols-1 gap-4 sm:grid-cols-2">
          {ABOUT_PILLARS.map((pillar) => (
            <div
              key={pillar.title}
              className="liquid-glass liquid-glass-hover rounded-3xl p-6 sm:p-7"
            >
              <b className="mb-2 block text-2xl text-[#0e8599] dark:text-[#5eead4]">
                {pillar.symbol}
              </b>
              <h4 className="font-display mb-1.5 text-[1.08rem] font-bold text-[#0f2942] dark:text-[#ebf8ff]">
                {pillar.title}
              </h4>
              <p className="text-[0.9rem] text-[#4b6982] dark:text-[#89b4cf]">
                {pillar.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
