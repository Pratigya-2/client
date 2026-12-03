import Navbar from '../components/Navbar.jsx';
import Hero from '../components/Hero.jsx';
import CountdownSection from '../components/CountdownSection.jsx';
import CompetitionsSection from '../components/CompetitionsSection.jsx';
import ExhibitionThemesSection from '../components/ExhibitionThemesSection.jsx';
import IdeathonThemesSection from '../components/IdeathonThemesSection.jsx';
import AboutSection from '../components/AboutSection.jsx';
import BenefitsSection from '../components/BenefitsSection.jsx';
import ProgrammeSection from '../components/ProgrammeSection.jsx';
import ScheduleSection from '../components/ScheduleSection.jsx';
import ReachSection from '../components/ReachSection.jsx';
import GuidelinesSection from '../components/GuidelinesSection.jsx';
import RegistrationSection from '../components/RegistrationSection.jsx';
import GallerySection from '../components/GallerySection.jsx';
import SponsorsSection from '../components/SponsorsSection.jsx';
import FaqSection from '../components/FaqSection.jsx';
import ContactSection from '../components/ContactSection.jsx';
import Footer from '../components/Footer.jsx';

/**
 * Primary PRATIGYA 2.0 landing page composing every modular section in order:
 * Hero -> 60-Day Live Countdown -> Competitions -> Themes -> About -> Benefits ->
 * Three-Phase Programme -> Schedule -> Reach -> Guidelines -> Registration ->
 * Season 1 Gallery -> Sponsors -> FAQ -> Organizing Committee Contact -> Footer.
 */
export default function HomePage({
  isScrolled,
  scrollProgress,
  onOpenRegistration,
  theme,
  systemTheme,
  onChangeTheme,
}) {
  return (
    <>
      {/* Fixed top scroll-progress bar */}
      <div
        aria-hidden="true"
        className="fixed top-0 left-0 z-50 h-0.5 w-full origin-left bg-gradient-to-r from-[#174e91] to-[#16877f] dark:from-[#3b82ff] dark:to-[#38e1ff]"
        style={{ transform: `scaleX(${scrollProgress})` }}
      />

      <Navbar
        isScrolled={isScrolled}
        theme={theme}
        systemTheme={systemTheme}
        onChangeTheme={onChangeTheme}
      />

      <main>
        <Hero />
        <CountdownSection onOpenRegistration={onOpenRegistration} />
        <CompetitionsSection onRegister={onOpenRegistration} />
        <ExhibitionThemesSection />
        <IdeathonThemesSection />
        <AboutSection />
        <BenefitsSection />
        <ProgrammeSection />
        <ScheduleSection />
        <ReachSection />
        <GuidelinesSection />
        <RegistrationSection onRegister={onOpenRegistration} />
        <GallerySection />
        <SponsorsSection />
        <FaqSection />
        <ContactSection />
      </main>

      <Footer />
    </>
  );
}
