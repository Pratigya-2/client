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

      <div className="rv grid grid-cols-1 gap-px overflow-hidden rounded-3xl border border-[#e2e9f0] bg-[#e2e9f0] md:grid-cols-3 dark:border-[#1f3463] dark:bg-[#1f3463]">
        {GUIDELINE_GROUPS.map((group) => (
          <div
            key={group.title}
            className="bg-white p-6 transition-colors duration-200 hover:bg-[#f5f9fb] sm:p-7 dark:bg-[#08122e]/92 dark:hover:bg-[#102454]"
          >
            <h4 className="font-display mb-3 text-lg font-bold text-[#203d5c] dark:text-[#eef4ff]">
              {group.title}
            </h4>
            <ul className="space-y-2.5">
              {group.items.map((item) => {
                const [prefix, hasTba] = item.split('To be announced');
                return (
                  <li
                    key={item}
                    className="relative pl-6 text-[0.91rem] leading-relaxed text-[#3f566f] dark:text-[#c9dbff]"
                  >
                    <span
                      aria-hidden="true"
                      className="absolute top-2.5 left-0.5 h-2 w-2 rounded-[2px] bg-[#16877f] dark:bg-gradient-to-br dark:from-[#3b82ff] dark:to-[#38e1ff]"
                    />
                    {prefix}
                    {hasTba !== undefined && (
                      <span className="font-semibold text-[#65798b] dark:text-[#38e1ff]">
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
