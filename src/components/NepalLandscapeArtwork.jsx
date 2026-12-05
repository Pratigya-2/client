/**
 * Theme-adaptive vector illustration celebrating Nepal's Himalayan & heritage identity
 * (Machapuchare/Everest alpine peaks, layered Mahabharat hills, Newari Pagoda,
 * Swayambhu/Boudha Stupa with 5-color prayer flags, arched footbridge, Phewa-style lake & boats).
 *
 * Uses Tailwind `dark:` variants and dual `<defs>` gradients so Light Mode gleams in glacial azure
 * & morning sunlight while Dark Mode transforms into moonlit Himalayan peaks, warm lantern windows,
 * twinkling stars, aurora shimmer, and bioluminescent lake reflections.
 */
export default function NepalLandscapeArtwork() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-0 bottom-0 z-0 h-[min(78vh,660px)] overflow-hidden select-none"
    >
      <svg
        viewBox="0 0 1100 620"
        preserveAspectRatio="xMidYMax slice"
        className="absolute right-[-6%] bottom-[-2%] h-auto w-[min(980px,118vw)] opacity-[0.55] transition-opacity duration-500 sm:right-[-2%] sm:w-[min(960px,82vw)] lg:right-[0%] lg:w-[min(920px,68vw)] [mask-image:radial-gradient(ellipse_at_64%_58%,#000_52%,transparent_95%)] dark:opacity-[0.42]"
      >
        <defs>
          {/* Light Mode Gradients */}
          <radialGradient id="npLightSun" cx="62%" cy="22%" r="48%">
            <stop offset="0%" stopColor="#fde68a" stopOpacity="0.48" />
            <stop offset="45%" stopColor="#bae6fd" stopOpacity="0.28" />
            <stop offset="100%" stopColor="#bae6fd" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="npLightSnow" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.98" />
            <stop offset="65%" stopColor="#dbeafe" stopOpacity="0.88" />
            <stop offset="100%" stopColor="#60a5fa" stopOpacity="0.45" />
          </linearGradient>
          <linearGradient id="npLightRock" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#2563eb" stopOpacity="0.52" />
            <stop offset="100%" stopColor="#0f5da8" stopOpacity="0.72" />
          </linearGradient>
          <linearGradient id="npLightHillBack" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#7dd3fc" stopOpacity="0.34" />
            <stop offset="100%" stopColor="#0ea5e9" stopOpacity="0.16" />
          </linearGradient>
          <linearGradient id="npLightHillMid" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.42" />
            <stop offset="100%" stopColor="#0f5da8" stopOpacity="0.28" />
          </linearGradient>
          <linearGradient id="npLightArch" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#0f4c81" stopOpacity="0.9" />
            <stop offset="100%" stopColor="#0a2e52" stopOpacity="0.96" />
          </linearGradient>
          <linearGradient id="npLightLake" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.22" />
            <stop offset="55%" stopColor="#0e8599" stopOpacity="0.14" />
            <stop offset="100%" stopColor="#e0f2fe" stopOpacity="0" />
          </linearGradient>

          {/* Dark Mode Pelagic & Moonlit Himalayan Gradients */}
          <radialGradient id="npDarkMoonAura" cx="62%" cy="22%" r="48%">
            <stop offset="0%" stopColor="#5eead4" stopOpacity="0.28" />
            <stop offset="45%" stopColor="#0ea5e9" stopOpacity="0.16" />
            <stop offset="100%" stopColor="#020d1a" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="npDarkSnow" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#e0f2fe" stopOpacity="0.88" />
            <stop offset="55%" stopColor="#38bdf8" stopOpacity="0.52" />
            <stop offset="100%" stopColor="#072b4d" stopOpacity="0.28" />
          </linearGradient>
          <linearGradient id="npDarkRock" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#0b3a63" stopOpacity="0.86" />
            <stop offset="100%" stopColor="#04192e" stopOpacity="0.94" />
          </linearGradient>
          <linearGradient id="npDarkHillBack" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#0d4a75" stopOpacity="0.52" />
            <stop offset="100%" stopColor="#04192e" stopOpacity="0.32" />
          </linearGradient>
          <linearGradient id="npDarkHillMid" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#0c4266" stopOpacity="0.72" />
            <stop offset="100%" stopColor="#031628" stopOpacity="0.56" />
          </linearGradient>
          <linearGradient id="npDarkArch" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#0a2e4d" stopOpacity="0.98" />
            <stop offset="100%" stopColor="#021120" stopOpacity="1" />
          </linearGradient>
          <linearGradient id="npDarkLake" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#14b8a6" stopOpacity="0.22" />
            <stop offset="55%" stopColor="#0284c7" stopOpacity="0.16" />
            <stop offset="100%" stopColor="#020d1a" stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* ================= CELESTIAL SKY GLOW (THEME-REACTIVE) ================= */}
        <circle
          cx="675"
          cy="155"
          r="260"
          fill="url(#npLightSun)"
          className="opacity-100 transition-opacity duration-500 dark:opacity-0"
        />
        <circle
          cx="675"
          cy="155"
          r="270"
          fill="url(#npDarkMoonAura)"
          className="opacity-0 transition-opacity duration-500 dark:opacity-100"
        />

        {/* Dark-mode Starfield & Himalayan Crescent Moon */}
        <g className="opacity-0 transition-opacity duration-500 dark:opacity-100">
          {/* Crescent moon above far right ridge */}
          <path
            d="M895 72a24 24 0 1 0 28 31 20 20 0 1 1-28-31z"
            fill="#e0f2fe"
            opacity="0.88"
          />
          <circle cx="904" cy="92" r="34" fill="#5eead4" opacity="0.12" />
          {/* Gentle starlight */}
          <circle cx="290" cy="88" r="1.5" fill="#bae6fd" opacity="0.7" />
          <circle cx="385" cy="64" r="1.2" fill="#5eead4" opacity="0.8" />
          <circle cx="475" cy="112" r="1.6" fill="#e0f2fe" opacity="0.65" />
          <circle cx="565" cy="56" r="1.4" fill="#7dd3fc" opacity="0.75" />
          <circle cx="775" cy="66" r="1.5" fill="#e0f2fe" opacity="0.8" />
          <circle cx="835" cy="118" r="1.2" fill="#5eead4" opacity="0.7" />
          <circle cx="980" cy="128" r="1.6" fill="#bae6fd" opacity="0.75" />
          <circle cx="1032" cy="78" r="1.2" fill="#5eead4" opacity="0.65" />
          {/* Soft aurora ribbon behind massif */}
          <path
            d="M250 155 Q460 110 660 148 T1060 120"
            fill="none"
            stroke="#2dd4bf"
            strokeWidth="10"
            strokeLinecap="round"
            opacity="0.1"
          />
        </g>

        {/* ================= SOARING HIMALAYAN BIRDS ================= */}
        <g
          fill="none"
          strokeWidth="2.2"
          strokeLinecap="round"
          className="stroke-[#0f5da8]/65 dark:stroke-[#7dd3fc]/75"
        >
          <path d="M268 178c8-7 17-6 23 2 6-8 15-9 23-2" />
          <path d="M332 152c7-6 14-5 19 2 5-7 13-8 20-2" />
          <path d="M965 162c6-5 13-4 17 2 5-6 11-7 17-2" />
        </g>

        {/* ================= HIMALAYAN PEAKS (EVEREST + MACHAPUCHARE) ================= */}
        {/* Left & Right Secondary Peaks */}
        <g>
          {/* Far Left Peak */}
          <polygon
            points="160,365 295,215 430,365"
            className="fill-[url(#npLightRock)] dark:fill-[url(#npDarkRock)]"
          />
          <polygon
            points="295,215 245,270 286,258 302,285 330,262 355,282 295,215"
            className="fill-[url(#npLightSnow)] dark:fill-[url(#npDarkSnow)]"
          />

          {/* Left-Center Machapuchare Fishtail Ridge */}
          <polygon
            points="310,365 445,165 565,365"
            className="fill-[url(#npLightRock)] dark:fill-[url(#npDarkRock)]"
          />
          <polygon
            points="445,165 390,248 432,232 448,266 474,230 502,265 445,165"
            className="fill-[url(#npLightSnow)] dark:fill-[url(#npDarkSnow)]"
          />

          {/* Central Iconic Grand Himalayan Summit */}
          <polygon
            points="445,368 655,105 875,368"
            className="fill-[url(#npLightRock)] dark:fill-[url(#npDarkRock)]"
          />
          <polygon
            points="655,105 562,222 612,205 636,246 658,195 692,248 730,208 776,245 655,105"
            className="fill-[url(#npLightSnow)] dark:fill-[url(#npDarkSnow)]"
          />
          {/* Crisp moonlit / glacier ridge outline accent */}
          <path
            d="M295 215 L445 165 M558 228 L655 105 L815 296"
            fill="none"
            strokeWidth="1.5"
            className="stroke-white/60 dark:stroke-[#5eead4]/55"
          />

          {/* Right Himalayan Twin Massif */}
          <polygon
            points="725,368 892,168 1068,368"
            className="fill-[url(#npLightRock)] dark:fill-[url(#npDarkRock)]"
          />
          <polygon
            points="892,168 835,236 876,225 894,254 922,222 958,248 892,168"
            className="fill-[url(#npLightSnow)] dark:fill-[url(#npDarkSnow)]"
          />
        </g>

        {/* ================= LAYERED MAHABHARAT FOOTHILLS ================= */}
        <path
          d="M60 390 Q210 295 365 335 T670 302 T945 322 T1120 355 L1120 430 L60 430 Z"
          className="fill-[url(#npLightHillBack)] dark:fill-[url(#npDarkHillBack)]"
        />
        <path
          d="M40 412 Q220 335 410 368 T745 342 T1020 375 L1120 390 L1120 445 L40 445 Z"
          className="fill-[url(#npLightHillMid)] dark:fill-[url(#npDarkHillMid)]"
        />

        {/* ================= SHORELINE PROMONTORY GROUND ================= */}
        <path
          d="M115 438 C210 402 365 408 455 426 C535 442 560 410 660 404 C740 400 795 432 855 430 C925 426 985 415 1045 438 Z"
          className="fill-[url(#npLightArch)] dark:fill-[url(#npDarkArch)]"
        />

        {/* Subtle Foliage & Himalayan Pines / Rhododendron Silhouettes */}
        <g className="fill-[#0f4c81] dark:fill-[#082b4a]">
          <circle cx="178" cy="398" r="32" />
          <circle cx="204" cy="378" r="26" />
          <circle cx="152" cy="410" r="24" />
          <circle cx="998" cy="406" r="24" />
          <circle cx="1018" cy="418" r="18" />
          <circle cx="978" cy="420" r="16" />
        </g>

        {/* ================= LEFT NEWARI PAGODA TEMPLE ================= */}
        <g id="nepal-pagoda">
          {/* Pagoda Plinth & Steps */}
          <polygon
            points="240,438 388,438 378,422 250,422"
            className="fill-[#0d3b66] dark:fill-[#072642]"
          />
          {/* Pillared Pavilion Hall */}
          <rect
            x="266"
            y="374"
            width="96"
            height="48"
            className="fill-[#134e85] dark:fill-[#0c355b]"
          />
          {/* Dark Mode Warm Golden Temple Lantern Windows */}
          <g className="opacity-30 dark:opacity-95">
            <rect x="282" y="388" width="12" height="22" rx="6" fill="#fbbf24" />
            <rect x="308" y="388" width="12" height="22" rx="6" fill="#f59e0b" />
            <rect x="334" y="388" width="12" height="22" rx="6" fill="#fbbf24" />
          </g>
          {/* Tier 1 Curved Pagoda Roof */}
          <path
            d="M228 378 Q272 372 314 352 Q356 372 400 378 L382 384 H246 Z"
            className="fill-[#0c3559] dark:fill-[#092c4d]"
          />
          {/* Tier 2 Upper Chamber */}
          <rect
            x="284"
            y="334"
            width="60"
            height="24"
            className="fill-[#134e85] dark:fill-[#0e3f6b]"
          />
          {/* Tier 2 Curved Roof */}
          <path
            d="M250 338 Q284 332 314 314 Q344 332 378 338 L364 344 H264 Z"
            className="fill-[#0c3559] dark:fill-[#092c4d]"
          />
          {/* Tier 3 Top Roof & Golden Gajur Pinnacle */}
          <path
            d="M274 316 Q296 310 314 294 Q332 310 354 316 Z"
            className="fill-[#0f4c81] dark:fill-[#0b3861]"
          />
          <line
            x1="314"
            y1="295"
            x2="314"
            y2="274"
            strokeWidth="2.5"
            className="stroke-[#d97706] dark:stroke-[#fbbf24]"
          />
          <circle
            cx="314"
            cy="274"
            r="4"
            className="fill-[#d97706] dark:fill-[#fbbf24]"
          />
          {/* Crisp Roof Eave Rim Highlight in Dark Mode */}
          <path
            d="M228 378 Q272 372 314 352 Q356 372 400 378 M250 338 Q284 332 314 314 Q344 332 378 338"
            fill="none"
            strokeWidth="1.3"
            className="stroke-white/35 dark:stroke-[#5eead4]/55"
          />
        </g>

        {/* ================= CENTER SWOYAMBHU / BOUDHA STUPA & PRAYER FLAGS ================= */}
        <g id="nepal-stupa">
          {/* Terraced White/Ice Stupa Plinth */}
          <rect
            x="560"
            y="412"
            width="180"
            height="26"
            rx="3"
            className="fill-[#134e85] dark:fill-[#082d4f]"
          />
          <rect
            x="585"
            y="395"
            width="130"
            height="17"
            rx="2"
            className="fill-[#1a5f9e] dark:fill-[#0b3b66]"
          />
          {/* Glowing Stupa Dome */}
          <path
            d="M602 396 A48 48 0 0 1 698 396 Z"
            className="fill-[#e0f2fe] stroke-[#0f5da8]/40 dark:fill-[#0f4570] dark:stroke-[#7dd3fc]/55"
            strokeWidth="1.5"
          />
          {/* Sacred Harmika Cube & Golden All-Seeing Eyes Accent */}
          <rect
            x="636"
            y="334"
            width="28"
            height="18"
            rx="2"
            className="fill-[#d97706] dark:fill-[#fbbf24]"
          />
          <circle cx="645" cy="343" r="1.7" fill="#0f2942" />
          <circle cx="655" cy="343" r="1.7" fill="#0f2942" />
          {/* 13-Step Conical Spire & Parasol */}
          <polygon
            points="641,334 659,334 650,295"
            className="fill-[#b45309] dark:fill-[#f59e0b]"
          />
          <line
            x1="650"
            y1="295"
            x2="650"
            y2="282"
            strokeWidth="2"
            className="stroke-[#fbbf24]"
          />
          <circle cx="650" cy="281" r="3.5" className="fill-[#fde68a]" />

          {/* Radiating Nepali Prayer Flag Cables & Colorful Mini Flags */}
          <g fill="none" strokeWidth="1.1" className="stroke-[#0f5da8]/55 dark:stroke-[#7dd3fc]/50">
            <path d="M650 326 Q530 375 415 415" />
            <path d="M650 326 Q765 375 882 415" />
            <path d="M650 332 Q550 390 475 426" />
            <path d="M650 332 Q745 390 822 426" />
          </g>
          {/* 5-Element Tibetan/Nepali Prayer Flag Accents */}
          <g opacity="0.88">
            <rect x="462" y="388" width="8" height="10" rx="1" fill="#38bdf8" transform="rotate(-18 462 388)" />
            <rect x="488" y="378" width="8" height="10" rx="1" fill="#f8fafc" transform="rotate(-18 488 378)" />
            <rect x="514" y="368" width="8" height="10" rx="1" fill="#ef4444" transform="rotate(-18 514 368)" />
            <rect x="540" y="357" width="8" height="10" rx="1" fill="#10b981" transform="rotate(-18 540 357)" />
            <rect x="566" y="347" width="8" height="10" rx="1" fill="#f59e0b" transform="rotate(-18 566 347)" />

            <rect x="724" y="349" width="8" height="10" rx="1" fill="#f59e0b" transform="rotate(18 724 349)" />
            <rect x="750" y="359" width="8" height="10" rx="1" fill="#10b981" transform="rotate(18 750 359)" />
            <rect x="776" y="369" width="8" height="10" rx="1" fill="#ef4444" transform="rotate(18 776 369)" />
            <rect x="802" y="379" width="8" height="10" rx="1" fill="#f8fafc" transform="rotate(18 802 379)" />
            <rect x="828" y="389" width="8" height="10" rx="1" fill="#38bdf8" transform="rotate(18 828 389)" />
          </g>
        </g>

        {/* ================= RIGHT ARCHED BRIDGE ================= */}
        <g className="fill-[#0f4c81] dark:fill-[#072b4d]">
          <path d="M815 438 L815 415 Q895 392 975 415 L975 438 L948 438 A26 20 0 0 0 902 438 L888 438 A26 20 0 0 0 842 438 Z" />
          <path
            d="M818 408 Q895 385 972 408"
            fill="none"
            strokeWidth="2"
            className="stroke-[#1d4ed8]/60 dark:stroke-[#5eead4]/55"
          />
        </g>

        {/* ================= PHEWA-STYLE LAKE, REFLECTIONS & BOATS ================= */}
        <rect
          x="0"
          y="438"
          width="1100"
          height="182"
          className="fill-[url(#npLightLake)] dark:fill-[url(#npDarkLake)]"
        />
        {/* Water Horizon Specular Rim */}
        <line
          x1="90"
          y1="438"
          x2="1060"
          y2="438"
          strokeWidth="1.5"
          className="stroke-[#38bdf8]/45 dark:stroke-[#5eead4]/45"
        />
        {/* Shimmering Temple & Stupa Water Reflections */}
        <g strokeLinecap="round" className="stroke-[#0f5da8]/25 dark:stroke-[#5eead4]/25">
          <line x1="275" y1="454" x2="352" y2="454" strokeWidth="3" />
          <line x1="286" y1="468" x2="340" y2="468" strokeWidth="2.5" />
          <line x1="295" y1="482" x2="330" y2="482" strokeWidth="2" />
          <line x1="612" y1="454" x2="688" y2="454" strokeWidth="3" />
          <line x1="624" y1="470" x2="676" y2="470" strokeWidth="2.5" />
          <line x1="635" y1="486" x2="665" y2="486" strokeWidth="2" />
          <line x1="845" y1="456" x2="945" y2="456" strokeWidth="2.5" />
        </g>

        {/* Traditional Nepali Wooden Lake Boats (`Doonga`) */}
        <g id="lake-boats">
          {/* Lead Boat */}
          <path
            d="M735 512 Q782 526 832 510 L818 528 Q782 534 749 528 Z"
            className="fill-[#0f4c81] dark:fill-[#0c4a6e]"
          />
          <line
            x1="766"
            y1="490"
            x2="766"
            y2="516"
            strokeWidth="2.2"
            className="stroke-[#0f4c81] dark:stroke-[#7dd3fc]"
          />
          <line
            x1="726"
            y1="538"
            x2="836"
            y2="538"
            strokeWidth="1.4"
            className="stroke-[#0ea5e9]/35 dark:stroke-[#5eead4]/45"
          />

          {/* Second Boat */}
          <path
            d="M848 494 Q882 503 916 492 L906 505 Q882 509 858 505 Z"
            className="fill-[#0f5da8]/85 dark:fill-[#0e567d]"
          />
          <line
            x1="896"
            y1="478"
            x2="896"
            y2="496"
            strokeWidth="1.8"
            className="stroke-[#0f5da8] dark:stroke-[#5eead4]"
          />

          {/* Third Distant Boat */}
          <path
            d="M936 484 Q962 490 988 482 L980 492 Q962 495 944 492 Z"
            className="fill-[#0f5da8]/65 dark:fill-[#155e75]"
          />
        </g>
      </svg>
    </div>
  );
}
