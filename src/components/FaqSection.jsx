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
    <section id="faq" className="mx-auto max-w-[1200px] px-[5vw] py-20">
      <SectionHeader title="Frequently asked questions" />

      <div className="max-w-[820px] space-y-3.5">
        {FAQ_ITEMS.map((item, index) => {
          const isOpen = openIndex === index;

          return (
            <div
              key={item.question}
              data-open={isOpen}
              className={`faq-item rv rounded-3xl border bg-white shadow-[0_8px_28px_rgba(24,49,78,0.045)] transition-colors ${
                isOpen ? 'border-[#b9d5d8]' : 'border-[#e0e7ef]'
              }`}
            >
              <button
                type="button"
                aria-expanded={isOpen}
                onClick={() => toggleQuestion(index)}
                className="flex w-full cursor-pointer items-center justify-between gap-4 rounded-3xl px-6 py-5 text-left font-bold text-[#172b46]"
              >
                <span>{item.question}</span>
                <span
                  aria-hidden="true"
                  className={`grid h-7 w-7 shrink-0 place-items-center rounded-full text-lg transition-all duration-300 ${
                    isOpen
                      ? 'rotate-45 bg-[#176f83] text-white'
                      : 'bg-[#edf4f7] text-[#23566e]'
                  }`}
                >
                  +
                </span>
              </button>

              <div className="faq-answer-grid">
                <div className="overflow-hidden">
                  <p className="px-6 pb-6 text-[0.95rem] leading-relaxed text-[#5d6e83]">
                    {item.answer}
                  </p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
