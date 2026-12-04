import PageHeader from '../components/PageHeader.jsx';
import AboutSection from '../components/AboutSection.jsx';
import BenefitsSection from '../components/BenefitsSection.jsx';
import FaqSection from '../components/FaqSection.jsx';
import ContactSection from '../components/ContactSection.jsx';

/**
 * Dedicated About, FAQs & Organizing Committee Page (`/about`).
 */
export default function AboutPage() {
  return (
    <div className="page-enter">
      <PageHeader
        eyebrow="SOES · FAR WESTERN UNIVERSITY"
        title="About, FAQs & Organizing Committee"
        description="Learn about the Society of Engineering Students (SOES), answers to frequently asked questions, and official committee contacts."
        badge="COMMITTEE // SOES FWU"
        currentLabel="About & FAQ"
      />

      <AboutSection />
      <BenefitsSection />
      <FaqSection />
      <ContactSection />
    </div>
  );
}
