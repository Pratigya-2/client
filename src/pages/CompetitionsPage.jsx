import { useMemo } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import PageHeader from '../components/PageHeader.jsx';
import CompetitionsSection from '../components/CompetitionsSection.jsx';
import ExhibitionThemesSection from '../components/ExhibitionThemesSection.jsx';
import IdeathonThemesSection from '../components/IdeathonThemesSection.jsx';
import RoboticsThemesSection from '../components/RoboticsThemesSection.jsx';

const TRACK_TABS = [
  { id: 'all', label: 'All Competition Themes' },
  { id: 'exhibition', label: 'Project Exhibition & Model Making' },
  { id: 'hackathon', label: 'Idea-verse 2026' },
  { id: 'robotics', label: 'Robotics' },
];

/**
 * Dedicated Competitions & Themes Page (`/competitions`).
 * Presents all three national competition tracks and interactive theme filtering
 * across Project Exhibition & Model Making, Idea-verse 2026, and Robotics.
 */
export default function CompetitionsPage({ onOpenRegistration }) {
  const [searchParams, setSearchParams] = useSearchParams();
  const rawTrack = searchParams.get('track') || 'all';
  const activeTrack = useMemo(
    () => (['all', 'exhibition', 'hackathon', 'robotics'].includes(rawTrack) ? rawTrack : 'all'),
    [rawTrack]
  );

  const handleTrackChange = (trackId) => {
    if (trackId === 'all') {
      setSearchParams({});
    } else {
      setSearchParams({ track: trackId });
    }
  };

  return (
    <div className="page-enter">
      <PageHeader
        eyebrow="Competitions & Themes"
        title="Competitions & Official Themes"
        description="Explore all three national competition tracks — Project Exhibition & Model Making Competition, Idea-verse 2026, and Robotics — along with their complete theme domains."
        badge="3 National Open Tracks"
        currentLabel="Competitions"
      />

      <CompetitionsSection onRegister={onOpenRegistration} />

      {/* Interactive Track Theme Filter */}
      <section className="mx-auto max-w-[1200px] px-[5vw] pt-4">
        <div className="liquid-glass flex flex-wrap items-center justify-between gap-4 rounded-3xl p-3">
          <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter competition themes">
            {TRACK_TABS.map((tab) => {
              const active = activeTrack === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => handleTrackChange(tab.id)}
                  className={`h-10 cursor-pointer rounded-full px-4 text-xs font-bold transition-all sm:text-sm ${
                    active
                      ? 'btn-primary text-white shadow-xs'
                      : 'btn-glass'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          <Link
            to={activeTrack === 'all' ? '/register' : `/register?track=${activeTrack}`}
            className="btn-primary inline-flex h-10 items-center justify-center rounded-full px-5 text-xs font-bold text-white sm:text-sm"
          >
            Proceed to registration
          </Link>
        </div>
      </section>

      {(activeTrack === 'all' || activeTrack === 'exhibition') && <ExhibitionThemesSection />}
      {(activeTrack === 'all' || activeTrack === 'hackathon') && <IdeathonThemesSection />}
      {(activeTrack === 'all' || activeTrack === 'robotics') && <RoboticsThemesSection />}
    </div>
  );
}
