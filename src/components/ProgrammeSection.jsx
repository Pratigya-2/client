import { PROGRAM_PHASES } from '../data/festData.js';
import SectionHeader from './SectionHeader.jsx';

/**
 * Three-phase programme overview covering Panel Discussion, Main Events
 * (TechNova 2026, BUILDX 2026, Engineering Darpan Showcase), and Grand Closing Ceremony.
 */
export default function ProgrammeSection() {
  return (
    <section id="program" className="mx-auto max-w-[1200px] px-[5vw] py-14 sm:py-20">
      <SectionHeader
        title="A three-phase national programme"
        description="The proposal structures PRATIGYA 2.0 for continuous campus engagement, technical skill-building and a grand final showcase."
      />

      <div className="rv grid grid-cols-1 gap-px overflow-hidden rounded-3xl border border-[#e2e9f0] bg-[#e2e9f0] lg:grid-cols-3 dark:border-[#1f3463] dark:bg-[#1f3463]">
        {PROGRAM_PHASES.map((phase) => (
          <div
            key={phase.number}
            className="bg-white p-6 transition-colors duration-200 hover:bg-[#f5f9fb] sm:p-7 dark:bg-[#08122e]/92 dark:hover:bg-[#102454]"
          >
            <b className="mb-2 block text-2xl font-bold text-[#16877f] dark:text-[#38e1ff]">
              {phase.number}
            </b>
            <h4 className="font-display mb-3 text-[1.12rem] font-bold text-[#203d5c] dark:text-[#eef4ff]">
              {phase.title}
            </h4>
            <div className="space-y-2.5 text-[0.9rem] leading-relaxed text-[#5d6e83] dark:text-[#93a7cf]">
              {phase.paragraphs.map((text) => {
                const colonIndex = text.indexOf(':');
                const hasHighlightedPrefix =
                  colonIndex > 0 && colonIndex < 35 && phase.number === '02';

                if (!hasHighlightedPrefix) {
                  return <p key={text}>{text}</p>;
                }

                return (
                  <p key={text}>
                    <strong className="font-bold text-[#203d5c] dark:text-[#eef4ff]">
                      {text.slice(0, colonIndex)}
                    </strong>
                    {text.slice(colonIndex + 1)}
                  </p>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
