import { Link } from 'react-router-dom';
import { ArrowRight, Calendar, Camera, Handshake, HelpCircle } from 'lucide-react';
import Hero from '../components/Hero.jsx';
import CountdownSection from '../components/CountdownSection.jsx';
import CompetitionsSection from '../components/CompetitionsSection.jsx';
import BenefitsSection from '../components/BenefitsSection.jsx';
import ProgrammeSection from '../components/ProgrammeSection.jsx';
import TiltCard from '../components/TiltCard.jsx';
import SectionHeader from '../components/SectionHeader.jsx';

const EXPLORE_CARDS = [
  {
    to: '/programme',
    tag: 'PHASE 01–03 & PDF',
    title: 'Programme, Schedule & Guidelines',
    description:
      'Review the 3-phase national programme, schedule PDF updates, participation rules and fee details.',
    icon: Calendar,
  },
  {
    to: '/gallery',
    tag: 'SEASON 1 · 2079',
    title: 'PRATIGYA Season 1 Gallery',
    description:
      'Explore captured moments from Season 1 project demonstrations, Engineering Darpan & civil models.',
    icon: Camera,
  },
  {
    to: '/sponsors',
    tag: '06 TIERS',
    title: 'Sponsorship Opportunities',
    description:
      'Connect your brand with 5,000+ visitors, 30+ institutions and 500K+ digital reach across Nepal.',
    icon: Handshake,
  },
  {
    to: '/about',
    tag: 'SOES · FWU',
    title: 'FAQs & Organizing Committee',
    description:
      'Find answers to common questions and reach the School of Engineering committee directly.',
    icon: HelpCircle,
  },
];

/**
 * Primary PRATIGYA 2.0 Landing Page (`/`).
 * Presents the 3D Intro Hero, Feb 1 Live Countdown, all 3 Competitions snapshot,
 * Why Take Part benefits, 3-Phase Programme overview, and navigation hub to dedicated pages.
 */
export default function HomePage({ onOpenRegistration }) {
  return (
    <div className="page-enter">
      <Hero />
      <CountdownSection onOpenRegistration={onOpenRegistration} />
      <CompetitionsSection onRegister={onOpenRegistration} showThemeLinks />
      <BenefitsSection />
      <ProgrammeSection />

      {/* Multi-Page Navigation Hub */}
      <section className="mx-auto max-w-[1200px] px-[5vw] py-14 sm:py-20">
        <SectionHeader
          eyebrow="EXPLORE PRATIGYA 2.0"
          title="Navigate event resources & pages"
          description="Every part of PRATIGYA 2.0 is organized into dedicated pages for fast, focused exploration."
        />

        <div className="rv grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {EXPLORE_CARDS.map((card) => {
            const Icon = card.icon;
            return (
              <TiltCard
                key={card.to}
                maxTilt={5}
                className="group flex flex-col rounded-3xl border border-[#e0e7ef] bg-white p-6 shadow-[0_8px_28px_rgba(24,49,78,0.045)] hover:border-[#b8d2dc] hover:shadow-[0_16px_36px_rgba(24,49,78,0.09)] dark:border-[#1f3463] dark:bg-[#08122e]/82 dark:shadow-[0_12px_36px_rgba(0,0,0,0.4)] dark:hover:border-[#38e1ff]/45"
              >
                <div className="mb-4 flex items-center justify-between gap-2">
                  <span className="grid h-10 w-10 place-items-center rounded-2xl bg-[#edf4f8] text-[#174e91] dark:bg-[#102652] dark:text-[#38e1ff]">
                    <Icon size={18} />
                  </span>
                  <span className="font-mono text-[10px] font-bold tracking-[0.14em] text-[#5d6e83] uppercase dark:text-[#93a7cf]">
                    {card.tag}
                  </span>
                </div>

                <h4 className="font-display mb-2 text-lg font-bold text-[#203d5c] dark:text-[#eef4ff]">
                  {card.title}
                </h4>
                <p className="mb-5 text-[0.88rem] leading-relaxed text-[#5d6e83] dark:text-[#93a7cf]">
                  {card.description}
                </p>

                <Link
                  to={card.to}
                  className="mt-auto inline-flex items-center gap-1.5 text-sm font-bold text-[#174e91] transition-colors group-hover:text-[#16877f] dark:text-[#38e1ff] dark:group-hover:text-white"
                >
                  Open page <ArrowRight size={15} />
                </Link>
              </TiltCard>
            );
          })}
        </div>
      </section>
    </div>
  );
}
