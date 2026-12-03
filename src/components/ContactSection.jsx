import { CONTACT_CARDS } from '../data/festData.js';
import SectionHeader from './SectionHeader.jsx';

/**
 * Organizing committee contact cards (SOES, FWU, emails, phones, coordinator, president, Facebook).
 */
export default function ContactSection() {
  return (
    <section id="contact" className="mx-auto max-w-[1200px] px-[5vw] py-14 sm:py-20">
      <SectionHeader
        title="Organizing committee"
        description="Reach the team at the School of Engineering, Far Western University."
      />

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
        {CONTACT_CARDS.map((card) => (
          <div
            key={card.title}
            className="rv flex flex-col rounded-3xl border border-[#e0e7ef] bg-white p-6 shadow-[0_8px_28px_rgba(24,49,78,0.045)] transition-all duration-300 hover:-translate-y-2 hover:border-[#b8d2dc] hover:shadow-[0_16px_36px_rgba(24,49,78,0.09)] sm:p-7 dark:border-[#1f3463] dark:bg-[#08122e]/82 dark:shadow-[0_12px_36px_rgba(0,0,0,0.4)] dark:hover:border-[#38e1ff]/45 dark:hover:shadow-[0_22px_52px_rgba(20,80,255,0.28)]"
          >
            <h4 className="font-display mb-2 text-[1.12rem] font-bold text-[#203d5c] sm:text-[1.15rem] dark:text-[#eef4ff]">
              {card.title}
            </h4>

            <div className="space-y-1 text-[0.92rem] text-[#5d6e83] dark:text-[#93a7cf]">
              {card.lines?.map((line) => (
                <p key={line}>{line}</p>
              ))}
              {card.links?.map((link) => (
                <p key={link.label}>
                  <a
                    href={link.href}
                    target={link.external ? '_blank' : undefined}
                    rel={link.external ? 'noopener noreferrer' : undefined}
                    className="break-words transition-colors hover:text-[#174e91] hover:underline dark:hover:text-[#38e1ff]"
                  >
                    {link.label}
                  </a>
                </p>
              ))}
            </div>

            {card.action && (
              <div className="mt-5">
                <a
                  href={card.action.href}
                  className="inline-flex min-h-[42px] items-center justify-center rounded-full border border-[#cbd9e6] bg-white px-5 py-2 text-[0.85rem] font-bold text-[#21486f] transition-all hover:border-[#16877f] hover:shadow-[0_4px_14px_rgba(22,135,127,0.1)] dark:border-[#2a457a] dark:bg-[#0c1b42] dark:text-[#dbe8ff] dark:hover:border-[#38e1ff]"
                >
                  {card.action.label}
                </a>
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
