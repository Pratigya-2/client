import { useState } from 'react';
import { FAQ_ITEMS } from '../data/festData.js';
import SectionHeader from './SectionHeader.jsx';

/**
 * Interactive single-open FAQ accordion with keyboard accessibility and smooth collapse.
 */
export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState(null);

  const toggleQuestion = (index) => {
    setOpenIndex((prev) => (prev === index ? null : index));
  };

  return (
    <section id="faq" className="mx-auto max-w-[1200px] px-[5vw] py-14 sm:py-20">
      <SectionHeader title="Frequently asked questions" />

      <div className="max-w-[820px] space-y-3.5">
        {FAQ_ITEMS.map((item, index) => {
          const isOpen = openIndex === index;

          return (
            /* Keep `.rv` on a static-className wrapper so toggling `isOpen` never overwrites `.in` */
            <div key={item.question} className="rv">
              <div
                data-open={isOpen}
                className={`faq-item liquid-glass rounded-3xl transition-colors ${
                  isOpen
                    ? 'border-[#0e8599]/45 dark:border-[#5eead4]/50'
                    : ''
                }`}
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => toggleQuestion(index)}
                  className="flex min-h-[56px] w-full cursor-pointer items-center justify-between gap-4 rounded-3xl px-5 py-4 text-left text-[0.95rem] font-bold text-[#0f2942] sm:px-6 sm:py-5 sm:text-base dark:text-[#ebf8ff]"
                >
                  <span>{item.question}</span>
                  <span
                    aria-hidden="true"
                    className={`grid h-7 w-7 shrink-0 place-items-center rounded-full text-lg transition-all duration-300 ${
                      isOpen
                        ? 'btn-primary rotate-45 text-white'
                        : 'bg-[#e0f2fe] text-[#0f5da8] dark:bg-[#0c3559] dark:text-[#5eead4]'
                    }`}
                  >
                    +
                  </span>
                </button>

                <div className="faq-answer-grid">
                  <div className="overflow-hidden">
                    <p className="px-5 pb-5 text-[0.92rem] leading-relaxed text-[#4b6982] sm:px-6 sm:pb-6 sm:text-[0.95rem] dark:text-[#89b4cf]">
                      {item.answer}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
