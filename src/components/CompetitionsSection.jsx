import { COMPETITIONS } from '../data/festData.js';
import SectionHeader from './SectionHeader.jsx';

/**
 * Renders the bespoke inline SVG header artwork for each competition track,
 * preserving the signature deep-navy & cyan geometric aesthetics from index.html.
 */
function CompetitionArtwork({ type }) {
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
 * Competitions section presenting the two main tracks:
 * Project Exhibition & Model Making Competition and Idea-verse 2026.
 * Each card button opens the native registration form preselected for that track.
 */
export default function CompetitionsSection({ onRegister }) {
  return (
    <section id="competitions" className="mx-auto max-w-[1200px] px-[5vw] py-14 sm:py-20">
      <SectionHeader
        title="Find your way to take part"
        description="Choose the format that best fits your idea, skills and interests. Participation is open to students from schools and colleges across Nepal; final team and eligibility rules will be published by the committee."
      />

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {COMPETITIONS.map((comp) => (
          <article
            key={comp.id}
            className="rv group flex flex-col overflow-hidden rounded-3xl border border-[#e0e7ef] bg-white shadow-[0_8px_28px_rgba(24,49,78,0.045)] transition-all duration-300 hover:-translate-y-2 hover:border-[#b8d2dc] hover:shadow-[0_16px_36px_rgba(24,49,78,0.09)] dark:border-[#1f3463] dark:bg-[#08122e]/82 dark:shadow-[0_12px_36px_rgba(0,0,0,0.4)] dark:backdrop-blur-md dark:hover:border-[#38e1ff]/45 dark:hover:shadow-[0_22px_52px_rgba(20,80,255,0.28)]"
          >
            <div className="overflow-hidden border-b border-[#e0e7ef] dark:border-[#1f3463]">
              <CompetitionArtwork type={comp.artworkType} />
            </div>

            <div className="flex flex-1 flex-col gap-3 p-5 sm:p-7">
              <h4 className="font-display text-xl font-bold text-[#203d5c] sm:text-2xl dark:text-[#eef4ff]">
                {comp.title}
              </h4>
              <p className="text-[0.94rem] leading-relaxed text-[#5d6e83] sm:text-[0.95rem] dark:text-[#93a7cf]">
                {comp.description}
              </p>

              <ul className="my-1 space-y-1.5 rounded-2xl border border-[#dce9e9] bg-[#f2f7f8] px-4 py-3.5 text-[0.84rem] text-[#3f5d69] sm:text-[0.85rem] dark:border-[#3b82ff]/25 dark:bg-[#3b82ff]/10 dark:text-[#c9dbff]">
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

              <button
                type="button"
                onClick={() => onRegister(comp.id)}
                className="btn-primary mt-auto min-h-[48px] w-full cursor-pointer rounded-full px-6 py-3.5 text-[0.95rem] font-bold text-white"
              >
                {comp.ctaLabel}
              </button>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
