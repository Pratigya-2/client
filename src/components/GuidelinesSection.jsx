import { GUIDELINE_GROUPS } from '../data/festData.js';
import SectionHeader from './SectionHeader.jsx';

/**
 * Participation guidelines and fee/logistics overview section.
 */
export default function GuidelinesSection() {
  return (
    <section id="guidelines" className="mx-auto max-w-[1200px] px-[5vw] py-14 sm:py-20">
      <SectionHeader
        title="Participation & event information"
        description="Use this overview to start preparing. The organizing committee will publish confirmed rules and logistics before registration opens."
      />

      <div className="rv grid grid-cols-1 gap-4 md:grid-cols-3">
        {GUIDELINE_GROUPS.map((group) => (
          <div
            key={group.title}
            className="liquid-glass liquid-glass-hover rounded-3xl p-6 sm:p-7"
          >
            <h4 className="font-display mb-3 text-lg font-bold text-[#0f2942] dark:text-[#ebf8ff]">
              {group.title}
            </h4>
            <ul className="space-y-2.5">
              {group.items.map((item) => {
                const [prefix, hasTba] = item.split('To be announced');
                return (
                  <li
                    key={item}
                    className="relative pl-6 text-[0.91rem] leading-relaxed text-[#4b6982] dark:text-[#cbe7f7]"
                  >
                    <span
                      aria-hidden="true"
                      className="absolute top-2.5 left-0.5 h-2 w-2 rounded-[2px] bg-[#0e8599] dark:bg-gradient-to-br dark:from-[#38bdf8] dark:to-[#5eead4]"
                    />
                    {prefix}
                    {hasTba !== undefined && (
                      <span className="font-semibold text-[#0e8599] dark:text-[#5eead4]">
                        To be announced
                      </span>
                    )}
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
