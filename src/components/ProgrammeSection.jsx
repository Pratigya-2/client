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

      <div className="rv grid grid-cols-1 gap-5 lg:grid-cols-3">
        {PROGRAM_PHASES.map((phase) => (
          <div
            key={phase.number}
            className="liquid-glass liquid-glass-hover rounded-3xl p-6 sm:p-7"
          >
            <b className="mb-2 block text-2xl font-bold text-[#0e8599] dark:text-[#5eead4]">
              {phase.number}
            </b>
            <h4 className="font-display mb-3 text-[1.12rem] font-bold text-[#0f2942] dark:text-[#ebf8ff]">
              {phase.title}
            </h4>
            <div className="space-y-2.5 text-[0.9rem] leading-relaxed text-[#4b6982] dark:text-[#89b4cf]">
              {phase.paragraphs.map((text) => {
                const colonIndex = text.indexOf(':');
                const hasHighlightedPrefix =
                  colonIndex > 0 && colonIndex < 35 && phase.number === '02';

                if (!hasHighlightedPrefix) {
                  return <p key={text}>{text}</p>;
                }

                return (
                  <p key={text}>
                    <strong className="font-bold text-[#0f2942] dark:text-[#ebf8ff]">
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
