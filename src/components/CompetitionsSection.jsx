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
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="100%" stopColor="#99f6e4" />
          </linearGradient>
          <linearGradient id="compGradB" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#0f5da8" />
            <stop offset="52%" stopColor="#0284c7" />
            <stop offset="100%" stopColor="#0e9f99" />
          </linearGradient>
          <radialGradient id="compGlow" cx="78%" cy="18%" r="60%">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.28" />
            <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
          </radialGradient>
        </defs>
        <rect width="400" height="220" fill="url(#compGradB)" />
        <rect width="400" height="220" fill="url(#compGlow)" />
        <g fill="rgba(255,255,255,0.16)" stroke="url(#compGradA)" strokeWidth="2">
          <rect x="30" y="70" width="90" height="80" rx="8" />
          <rect x="155" y="44" width="90" height="106" rx="8" />
          <rect x="280" y="70" width="90" height="80" rx="8" />
        </g>
        <path
          d="M44 92h40M44 108h60M44 124h30M294 92h40M294 108h60M294 124h30"
          stroke="#e0f2fe"
          strokeWidth="2"
          strokeLinecap="round"
          opacity="0.88"
        />
        <g className="svg-float">
          <circle cx="200" cy="86" r="20" fill="url(#compGradA)" />
          <rect x="192" y="110" width="16" height="8" rx="3" fill="#e0f2fe" />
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
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="100%" stopColor="#99f6e4" />
          </linearGradient>
          <linearGradient id="roboGradB" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#0f5da8" />
            <stop offset="52%" stopColor="#0284c7" />
            <stop offset="100%" stopColor="#0e9f99" />
          </linearGradient>
          <radialGradient id="roboGlow" cx="76%" cy="20%" r="60%">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.28" />
            <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
          </radialGradient>
        </defs>
        <rect width="400" height="220" fill="url(#roboGradB)" />
        <rect width="400" height="220" fill="url(#roboGlow)" />
        {/* Subtle blueprint grid lines */}
        <g stroke="rgba(255,255,255,0.16)" strokeWidth="1">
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
            opacity="0.82"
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
            fill="rgba(255,255,255,0.22)"
            stroke="url(#roboGradA)"
            strokeWidth="2.5"
          />
          {/* Sensor visor */}
          <rect
            x="166"
            y="90"
            width="68"
            height="20"
            rx="10"
            fill="rgba(12, 74, 130, 0.42)"
            stroke="#ffffff"
            strokeWidth="1.5"
          />
          <circle cx="185" cy="100" r="5" fill="#99f6e4" />
          <circle cx="215" cy="100" r="5" fill="#99f6e4" />
          {/* Antenna */}
          <path d="M200 74V54" stroke="#ffffff" strokeWidth="2.5" strokeLinecap="round" />
          <circle cx="200" cy="50" r="5" fill="#99f6e4" />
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
          fontWeight="600"
          fill="#f0f9ff"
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
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="100%" stopColor="#99f6e4" />
        </linearGradient>
        <linearGradient id="ideaGradB" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#0f5da8" />
          <stop offset="52%" stopColor="#0284c7" />
          <stop offset="100%" stopColor="#0e9f99" />
        </linearGradient>
        <radialGradient id="ideaGlow" cx="76%" cy="20%" r="60%">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.28" />
          <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="400" height="220" fill="url(#ideaGradB)" />
      <rect width="400" height="220" fill="url(#ideaGlow)" />
      <g className="svg-spin">
        <circle
          cx="200"
          cy="110"
          r="78"
          fill="none"
          stroke="url(#ideaGradA)"
          strokeWidth="5"
          strokeDasharray="14 8"
          opacity="0.88"
        />
      </g>
      <circle
        cx="200"
        cy="110"
        r="60"
        fill="rgba(255,255,255,0.16)"
        stroke="#e0f2fe"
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
        fontWeight="600"
        fill="#f0f9ff"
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
            className="rv group liquid-glass liquid-glass-hover flex flex-col overflow-hidden rounded-3xl"
          >
            <div className="overflow-hidden border-b border-white/60 dark:border-[#1c4b75]/70">
              <CompetitionArtwork type={comp.artworkType} />
            </div>

            <div className="flex flex-1 flex-col gap-3 p-5 sm:p-6">
              <h4 className="font-display text-xl font-bold text-[#0f2942] dark:text-[#ebf8ff]">
                {comp.title}
              </h4>
              <p className="text-[0.92rem] leading-relaxed text-[#4b6982] dark:text-[#89b4cf]">
                {comp.description}
              </p>

              <ul className="my-1 space-y-1.5 rounded-2xl border border-[#cfe3f0]/75 bg-white/55 px-4 py-3.5 text-[0.83rem] text-[#2f4d68] dark:border-[#1c4b75]/75 dark:bg-[#051d36]/65 dark:text-[#cbe7f7]">
                {comp.bullets.map((bullet) => {
                  const [prefix, announcement] = bullet.split('To be announced');
                  return (
                    <li key={bullet}>
                      {prefix}
                      {announcement !== undefined && (
                        <span className="font-semibold text-[#0e8599] dark:text-[#5eead4]">
                          To be announced
                        </span>
                      )}
                    </li>
                  );
                })}
              </ul>

              <div className="mt-auto flex flex-col gap-2.5 pt-2">
                {onRegister ? (
                  <button
                    type="button"
                    onClick={() => onRegister(comp.id)}
                    className="btn-primary h-11 w-full cursor-pointer rounded-full px-5 text-sm font-bold text-white"
                  >
                    {comp.ctaLabel}
                  </button>
                ) : (
                  <Link
                    to={`/register?track=${comp.id}`}
                    className="btn-primary inline-flex h-11 w-full items-center justify-center rounded-full px-5 text-sm font-bold text-white"
                  >
                    {comp.ctaLabel}
                  </Link>
                )}

                {showThemeLinks && (
                  <Link
                    to={`/competitions?track=${comp.id}`}
                    className="btn-glass inline-flex h-10 w-full items-center justify-center rounded-full px-4 text-xs font-bold"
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
