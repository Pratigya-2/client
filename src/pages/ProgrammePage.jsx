import PageHeader from '../components/PageHeader.jsx';
import ProgrammeSection from '../components/ProgrammeSection.jsx';
import ScheduleSection from '../components/ScheduleSection.jsx';
import GuidelinesSection from '../components/GuidelinesSection.jsx';
import ReachSection from '../components/ReachSection.jsx';

/**
 * Dedicated Programme, Schedule PDF & Participation Information Page (`/programme`).
 */
export default function ProgrammePage() {
  return (
    <div className="page-enter">
      <PageHeader
        eyebrow="NATIONAL PROGRAMME"
        title="Programme, Schedule & Guidelines"
        description="Structured across three core phases — Panel Discussion, Main Events, and the Grand Closing Ceremony — designed for technical excellence and nationwide collaboration."
        badge="STRUCTURE // 3 PHASES"
        currentLabel="Programme"
      />

      <ProgrammeSection />
      <ScheduleSection />
      <GuidelinesSection />
      <ReachSection />
    </div>
  );
}
