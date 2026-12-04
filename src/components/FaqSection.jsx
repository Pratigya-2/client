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
                className={`faq-item rounded-3xl border bg-white shadow-[0_8px_28px_rgba(24,49,78,0.045)] transition-colors dark:bg-[#08122e]/82 dark:shadow-[0_12px_36px_rgba(0,0,0,0.4)] ${
                  isOpen
                    ? 'border-[#b9d5d8] dark:border-[#38e1ff]/50'
                    : 'border-[#e0e7ef] dark:border-[#1f3463]'
                }`}
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => toggleQuestion(index)}
                  className="flex min-h-[56px] w-full cursor-pointer items-center justify-between gap-4 rounded-3xl px-5 py-4 text-left text-[0.95rem] font-bold text-[#172b46] sm:px-6 sm:py-5 sm:text-base dark:text-[#eef4ff]"
                >
                  <span>{item.question}</span>
                  <span
                    aria-hidden="true"
                    className={`grid h-7 w-7 shrink-0 place-items-center rounded-full text-lg transition-all duration-300 ${
                      isOpen
                        ? 'rotate-45 bg-[#176f83] text-white dark:bg-[#3b82ff]'
                        : 'bg-[#edf4f7] text-[#23566e] dark:bg-[#3b82ff]/20 dark:text-[#c9dbff]'
                    }`}
                  >
                    +
                  </span>
                </button>

                <div className="faq-answer-grid">
                  <div className="overflow-hidden">
                    <p className="px-5 pb-5 text-[0.92rem] leading-relaxed text-[#5d6e83] sm:px-6 sm:pb-6 sm:text-[0.95rem] dark:text-[#93a7cf]">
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
