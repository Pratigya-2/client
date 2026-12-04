import PageHeader from '../components/PageHeader.jsx';
import SponsorsSection from '../components/SponsorsSection.jsx';
import ReachSection from '../components/ReachSection.jsx';

/**
 * Dedicated Sponsorship Opportunities & Audience Reach Page (`/sponsors`).
 */
export default function SponsorsPage() {
  return (
    <div className="page-enter">
      <PageHeader
        eyebrow="PARTNER WITH US"
        title="Sponsorship Opportunities"
        description="Collaborate with the School of Engineering, Far Western University to connect with students, faculty, and engineering innovators across Nepal."
        badge="PARTNERSHIPS // 06 TIERS"
        currentLabel="Sponsors"
      />

      <SponsorsSection />
      <ReachSection />
    </div>
  );
}
