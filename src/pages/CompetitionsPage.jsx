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
        eyebrow="COMPETITIONS & THEMES"
        title="Competitions & Official Themes"
        description="Explore all three national competition tracks — Project Exhibition & Model Making Competition, Idea-verse 2026, and Robotics — along with their complete theme domains."
        badge="TRACKS // 03 NATIONAL OPEN"
        currentLabel="Competitions"
      />

      <CompetitionsSection onRegister={onOpenRegistration} />

      {/* Interactive Track Theme Filter */}
      <section className="mx-auto max-w-[1200px] px-[5vw] pt-4">
        <div className="flex flex-wrap items-center justify-between gap-4 rounded-3xl border border-[#dce5ef] bg-white p-3 shadow-xs dark:border-[#1f3463] dark:bg-[#08122e]/85">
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
                  className={`min-h-[42px] cursor-pointer rounded-full px-4 py-2 text-xs font-bold transition-all sm:text-sm ${
                    active
                      ? 'bg-[#174e91] text-white shadow-xs dark:bg-[#2254d1]'
                      : 'bg-[#f4f7fb] text-[#53677f] hover:bg-[#e8f0f7] hover:text-[#172b46] dark:bg-[#0c1b42] dark:text-[#93a7cf] dark:hover:text-white'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          <Link
            to={activeTrack === 'all' ? '/register' : `/register?track=${activeTrack}`}
            className="btn-primary inline-flex min-h-[42px] items-center justify-center rounded-full px-5 py-2 text-xs font-bold text-white sm:text-sm"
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
