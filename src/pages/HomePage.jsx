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
 * Presents the 3D Intro Hero, Magh 16 Live Countdown, all 3 Competitions snapshot,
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
                className="group liquid-glass liquid-glass-hover flex flex-col rounded-3xl p-6"
              >
                <div className="mb-4 flex items-center justify-between gap-2">
                  <span className="grid h-10 w-10 place-items-center rounded-2xl bg-[#e0f2fe]/85 text-[#0f5da8] dark:bg-[#0c3559]/85 dark:text-[#5eead4]">
                    <Icon size={18} />
                  </span>
                  <span className="font-mono text-[10px] font-bold tracking-[0.14em] text-[#4b6982] uppercase dark:text-[#89b4cf]">
                    {card.tag}
                  </span>
                </div>

                <h4 className="font-display mb-2 text-lg font-bold text-[#0f2942] dark:text-[#ebf8ff]">
                  {card.title}
                </h4>
                <p className="mb-5 text-[0.88rem] leading-relaxed text-[#4b6982] dark:text-[#89b4cf]">
                  {card.description}
                </p>

                <Link
                  to={card.to}
                  className="mt-auto inline-flex items-center gap-1.5 text-sm font-bold text-[#0f5da8] transition-colors group-hover:text-[#0e8599] dark:text-[#5eead4] dark:group-hover:text-white"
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
