import { Link } from 'react-router-dom';
import { COMPETITIONS } from '../data/festData.js';
import SectionHeader from './SectionHeader.jsx';
import TiltCard from './TiltCard.jsx';

/**
 * Renders the bespoke inline SVG header artwork for each competition track
 * (Project Exhibition, Idea-verse 2026, and Robotics).
 */
export function CompetitionArtwork({ type }) {
  if (type === 'exhibition') {
    return (
      <svg
        className="block h-auto w-full transition-transform duration-700 ease-out group-hover:scale-105"
        viewBox="0 0 400 220"
        role="img"
        aria-label="Illustration of project exhibition screens"
      >
        <defs>
          <linearGradient id="compGradA" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#3b82ff" />
            <stop offset="100%" stopColor="#38e1ff" />
          </linearGradient>
          <linearGradient id="compGradB" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#0d2158" />
            <stop offset="100%" stopColor="#050f33" />
          </linearGradient>
        </defs>
        <rect width="400" height="220" fill="url(#compGradB)" />
        <g fill="rgba(59,130,255,.14)" stroke="url(#compGradA)" strokeWidth="2">
          <rect x="30" y="70" width="90" height="80" rx="8" />
          <rect x="155" y="44" width="90" height="106" rx="8" />
          <rect x="280" y="70" width="90" height="80" rx="8" />
        </g>
        <path
          d="M44 92h40M44 108h60M44 124h30M294 92h40M294 108h60M294 124h30"
          stroke="#38e1ff"
          strokeWidth="2"
          strokeLinecap="round"
          opacity="0.7"
        />
        <g className="svg-float">
          <circle cx="200" cy="86" r="20" fill="url(#compGradA)" />
          <rect x="192" y="110" width="16" height="8" rx="3" fill="#38e1ff" />
        </g>
        <path
          d="M20 176H380M60 176v14M340 176v14"
          stroke="url(#compGradA)"
          strokeWidth="2"
        />
      </svg>
    );
  }

  if (type === 'robotics') {
    return (
      <svg
        className="block h-auto w-full transition-transform duration-700 ease-out group-hover:scale-105"
        viewBox="0 0 400 220"
        role="img"
        aria-label="Illustration of robotics autonomous chassis and servo sensors"
      >
        <defs>
          <linearGradient id="roboGradA" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#3b82ff" />
            <stop offset="100%" stopColor="#38e1ff" />
          </linearGradient>
          <linearGradient id="roboGradB" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#0d2158" />
            <stop offset="100%" stopColor="#050f33" />
          </linearGradient>
        </defs>
        <rect width="400" height="220" fill="url(#roboGradB)" />
        {/* Subtle blueprint grid lines */}
        <g stroke="rgba(56,225,255,0.12)" strokeWidth="1">
          <path d="M0 55H400M0 110H400M0 165H400" />
          <path d="M100 0V220M200 0V220M300 0V220" />
        </g>
        {/* Rotating radar/gear ring */}
        <g className="svg-spin">
          <circle
            cx="200"
            cy="110"
            r="72"
            fill="none"
            stroke="url(#roboGradA)"
            strokeWidth="2.5"
            strokeDasharray="10 8"
            opacity="0.7"
          />
        </g>
        {/* Floating rover/bot chassis */}
        <g className="svg-float">
          <rect
            x="148"
            y="74"
            width="104"
            height="64"
            rx="14"
            fill="rgba(59,130,255,0.22)"
            stroke="url(#roboGradA)"
            strokeWidth="2.5"
          />
          {/* Sensor visor */}
          <rect x="166" y="90" width="68" height="20" rx="10" fill="#06143a" stroke="#38e1ff" strokeWidth="1.5" />
          <circle cx="185" cy="100" r="5" fill="#38e1ff" />
          <circle cx="215" cy="100" r="5" fill="#38e1ff" />
          {/* Antenna */}
          <path d="M200 74V54" stroke="#38e1ff" strokeWidth="2.5" strokeLinecap="round" />
          <circle cx="200" cy="50" r="5" fill="#38e1ff" />
          {/* Wheels / treads */}
          <rect x="134" y="88" width="12" height="36" rx="5" fill="url(#roboGradA)" />
          <rect x="254" y="88" width="12" height="36" rx="5" fill="url(#roboGradA)" />
        </g>
        <text
          x="200"
          y="188"
          textAnchor="middle"
          fontFamily="monospace"
          fontSize="13"
          fill="#93a7cf"
        >
          AUTONOMOUS · ARENA · MECHATRONICS
        </text>
      </svg>
    );
  }

  return (
    <svg
      className="block h-auto w-full transition-transform duration-700 ease-out group-hover:scale-105"
      viewBox="0 0 400 220"
      role="img"
      aria-label="Idea-verse lightbulb and idea illustration"
    >
      <defs>
        <linearGradient id="ideaGradA" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#3b82ff" />
          <stop offset="100%" stopColor="#38e1ff" />
        </linearGradient>
        <linearGradient id="ideaGradB" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#0d2158" />
          <stop offset="100%" stopColor="#050f33" />
        </linearGradient>
      </defs>
      <rect width="400" height="220" fill="url(#ideaGradB)" />
      <g className="svg-spin">
        <circle
          cx="200"
          cy="110"
          r="78"
          fill="none"
          stroke="url(#ideaGradA)"
          strokeWidth="5"
          strokeDasharray="14 8"
        />
      </g>
      <circle
        cx="200"
        cy="110"
        r="60"
        fill="rgba(59,130,255,.1)"
        stroke="#38e1ff"
        strokeWidth="1.5"
      />
      <path
        d="M177 99a23 23 0 1 1 46 0c0 10-6 15-11 21-3 3-4 7-4 10h-16c0-3-1-7-4-10-5-6-11-11-11-21zm17 39h12m-10 7h8"
        fill="none"
        stroke="url(#ideaGradA)"
        strokeWidth="4"
        strokeLinecap="round"
      />
      <text
        x="200"
        y="178"
        textAnchor="middle"
        fontFamily="monospace"
        fontSize="14"
        fill="#93a7cf"
      >
        IDEAS INTO IMPACT
      </text>
    </svg>
  );
}

/**
 * Competitions section presenting all three national tracks:
 * 1. Project Exhibition & Model Making Competition
 * 2. Idea-verse 2026
 * 3. Robotics
 */
export default function CompetitionsSection({ onRegister, showThemeLinks = false }) {
  return (
    <section id="competitions" className="mx-auto max-w-[1200px] px-[5vw] py-14 sm:py-20">
      <SectionHeader
        eyebrow="THREE NATIONAL TRACKS"
        title="Find your way to take part"
        description="Choose the competition that best fits your project, pitch or robotics build. Participation is open to students from schools and colleges across Nepal; final team and eligibility rules will be published by the committee."
      />

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {COMPETITIONS.map((comp) => (
          <TiltCard
            key={comp.id}
            as="article"
            maxTilt={4.5}
            className="rv group flex flex-col overflow-hidden rounded-3xl border border-[#e0e7ef] bg-white shadow-[0_8px_28px_rgba(24,49,78,0.045)] hover:border-[#b8d2dc] hover:shadow-[0_16px_36px_rgba(24,49,78,0.09)] dark:border-[#1f3463] dark:bg-[#08122e]/82 dark:shadow-[0_12px_36px_rgba(0,0,0,0.4)] dark:backdrop-blur-md dark:hover:border-[#38e1ff]/45 dark:hover:shadow-[0_22px_52px_rgba(20,80,255,0.28)]"
          >
            <div className="overflow-hidden border-b border-[#e0e7ef] dark:border-[#1f3463]">
              <CompetitionArtwork type={comp.artworkType} />
            </div>

            <div className="flex flex-1 flex-col gap-3 p-5 sm:p-6">
              <h4 className="font-display text-xl font-bold text-[#203d5c] dark:text-[#eef4ff]">
                {comp.title}
              </h4>
              <p className="text-[0.92rem] leading-relaxed text-[#5d6e83] dark:text-[#93a7cf]">
                {comp.description}
              </p>

              <ul className="my-1 space-y-1.5 rounded-2xl border border-[#dce9e9] bg-[#f2f7f8] px-4 py-3.5 text-[0.83rem] text-[#3f5d69] dark:border-[#3b82ff]/25 dark:bg-[#3b82ff]/10 dark:text-[#c9dbff]">
                {comp.bullets.map((bullet) => {
                  const [prefix, announcement] = bullet.split('To be announced');
                  return (
                    <li key={bullet}>
                      {prefix}
                      {announcement !== undefined && (
                        <span className="font-semibold text-[#65798b] dark:text-[#38e1ff]">
                          To be announced
                        </span>
                      )}
                    </li>
                  );
                })}
              </ul>

              <div className="mt-auto flex flex-col gap-2 pt-1">
                {onRegister ? (
                  <button
                    type="button"
                    onClick={() => onRegister(comp.id)}
                    className="btn-primary min-h-[46px] w-full cursor-pointer rounded-full px-5 py-3 text-[0.9rem] font-bold text-white"
                  >
                    {comp.ctaLabel}
                  </button>
                ) : (
                  <Link
                    to={`/register?track=${comp.id}`}
                    className="btn-primary inline-flex min-h-[46px] w-full items-center justify-center rounded-full px-5 py-3 text-[0.9rem] font-bold text-white"
                  >
                    {comp.ctaLabel}
                  </Link>
                )}

                {showThemeLinks && (
                  <Link
                    to={`/competitions?track=${comp.id}`}
                    className="inline-flex min-h-[40px] w-full items-center justify-center rounded-full border border-[#cbd9e6] bg-white px-4 py-2 text-xs font-bold text-[#21486f] transition-colors hover:border-[#16877f] dark:border-[#2a457a] dark:bg-[#0c1b42] dark:text-[#dbe8ff] dark:hover:border-[#38e1ff]"
                  >
                    Explore themes
                  </Link>
                )}
              </div>
            </div>
          </TiltCard>
        ))}
      </div>
    </section>
  );
}
