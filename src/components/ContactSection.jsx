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
            className="rv liquid-glass liquid-glass-hover flex flex-col rounded-3xl p-6 hover:-translate-y-1.5 sm:p-7"
          >
            <h4 className="font-display mb-2 text-[1.12rem] font-bold text-[#0f2942] sm:text-[1.15rem] dark:text-[#ebf8ff]">
              {card.title}
            </h4>

            <div className="space-y-1 text-[0.92rem] text-[#4b6982] dark:text-[#89b4cf]">
              {card.lines?.map((line) => (
                <p key={line}>{line}</p>
              ))}
              {card.links?.map((link) => (
                <p key={link.label}>
                  <a
                    href={link.href}
                    target={link.external ? '_blank' : undefined}
                    rel={link.external ? 'noopener noreferrer' : undefined}
                    className="break-words transition-colors hover:text-[#0f5da8] hover:underline dark:hover:text-[#5eead4]"
                  >
                    {link.label}
                  </a>
                </p>
              ))}
            </div>

            {card.action && (
              <div className="mt-auto pt-5">
                <a
                  href={card.action.href}
                  className="btn-glass inline-flex h-10 items-center justify-center rounded-full px-5 text-xs font-bold"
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
