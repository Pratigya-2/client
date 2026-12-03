import { GUIDELINE_GROUPS } from '../data/festData.js';
import SectionHeader from './SectionHeader.jsx';

/**
 * Participation guidelines and fee/logistics overview section.
 */
export default function GuidelinesSection() {
  return (
    <section id="guidelines" className="mx-auto max-w-[1200px] px-[5vw] py-20">
      <SectionHeader
        title="Participation & event information"
        description="Use this overview to start preparing. The organizing committee will publish confirmed rules and logistics before registration opens."
      />

      <div className="rv grid grid-cols-1 gap-px overflow-hidden rounded-3xl border border-[#e2e9f0] bg-[#e2e9f0] md:grid-cols-3">
        {GUIDELINE_GROUPS.map((group) => (
          <div
            key={group.title}
            className="bg-white p-7 transition-colors duration-200 hover:bg-[#f5f9fb]"
          >
            <h4 className="font-display mb-3 text-lg font-bold text-[#203d5c]">
              {group.title}
            </h4>
            <ul className="space-y-2.5">
              {group.items.map((item) => {
                const [prefix, hasTba] = item.split('To be announced');
                return (
                  <li
                    key={item}
                    className="relative pl-6 text-[0.92rem] leading-relaxed text-[#3f566f]"
                  >
                    <span
                      aria-hidden="true"
                      className="absolute top-2.5 left-0.5 h-2 w-2 rounded-[2px] bg-[#16877f]"
                    />
                    {prefix}
                    {hasTba !== undefined && (
                      <span className="font-semibold text-[#65798b]">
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
