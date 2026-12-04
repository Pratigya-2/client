import { Link } from 'react-router-dom';

/**
 * Site footer preserving the deep slate-navy palette in light mode,
 * deep midnight glass in dark mode, multi-page quick links, and giant
 * Devanagari "प्रतिज्ञा 2.0" watermark.
 */
export default function Footer() {
  return (
    <footer className="footer-watermark relative overflow-hidden border-t border-[#25425f] bg-[#172d47] px-[5vw] pt-14 pb-[max(2.5rem,env(safe-area-inset-bottom))] text-[#c0ccda] sm:pt-16 dark:border-[#1e3566] dark:bg-[#040a1c]/90 dark:text-[#93a7cf]">
      <div className="relative z-10 mx-auto grid max-w-[1200px] grid-cols-1 gap-9 sm:grid-cols-2 lg:grid-cols-[1.35fr_1fr_1fr_1fr]">
        <div>
          <Link
            to="/"
            className="inline-block bg-gradient-to-r from-white to-[#5be7df] bg-clip-text text-xl font-extrabold text-transparent dark:to-[#38e1ff]"
            style={{ fontFamily: 'var(--font-devanagari)' }}
          >
            प्रतिज्ञा 2.0
          </Link>
          <p className="mt-3 text-sm leading-relaxed text-[#c0ccda] dark:text-[#93a7cf]">
            Nepal National Tech-Fest &amp; Exhibition. Organized by the School of Engineering,
            Far Western University, Nepal.
          </p>
          <p className="mt-3 font-mono text-[11px] tracking-[0.12em] text-[#8db2d6] uppercase dark:text-[#38e1ff]/80">
            SOES · EST. 2013 · TARGET: FEB 1, 2027
          </p>
        </div>

        <div>
          <h5 className="mb-3.5 text-base font-bold text-white">Explore</h5>
          <div className="space-y-2 text-sm">
            <Link
              to="/competitions"
              className="block py-0.5 transition-colors hover:text-white dark:hover:text-[#38e1ff]"
            >
              Competitions &amp; Themes
            </Link>
            <Link
              to="/programme"
              className="block py-0.5 transition-colors hover:text-white dark:hover:text-[#38e1ff]"
            >
              Programme &amp; Schedule
            </Link>
            <Link
              to="/register"
              className="block py-0.5 transition-colors hover:text-white dark:hover:text-[#38e1ff]"
            >
              Team Registration
            </Link>
            <Link
              to="/gallery"
              className="block py-0.5 transition-colors hover:text-white dark:hover:text-[#38e1ff]"
            >
              Season 1 Gallery
            </Link>
            <Link
              to="/sponsors"
              className="block py-0.5 transition-colors hover:text-white dark:hover:text-[#38e1ff]"
            >
              Sponsorship Tiers
            </Link>
          </div>
        </div>

        <div>
          <h5 className="mb-3.5 text-base font-bold text-white">Institution</h5>
          <div className="space-y-2 text-sm">
            <a
              href="https://fwu.edu.np"
              target="_blank"
              rel="noopener noreferrer"
              className="block py-0.5 transition-colors hover:text-white dark:hover:text-[#38e1ff]"
            >
              Far Western University
            </a>
            <Link
              to="/about"
              className="block py-0.5 transition-colors hover:text-white dark:hover:text-[#38e1ff]"
            >
              School of Engineering &amp; FAQs
            </Link>
            <Link
              to="/about#contact"
              className="block py-0.5 transition-colors hover:text-white dark:hover:text-[#38e1ff]"
            >
              Organizing Committee
            </Link>
            <a
              href="tel:+9779868813091"
              className="block py-0.5 transition-colors hover:text-white dark:hover:text-[#38e1ff]"
            >
              Contact:{' '}
              <span className="font-semibold text-[#d8e6f3] dark:text-[#c7dbff]">
                +977-9868813091
              </span>
            </a>
          </div>
        </div>

        <div>
          <h5 className="mb-3.5 text-base font-bold text-white">Updates</h5>
          <p className="mb-3 text-sm leading-relaxed text-[#c0ccda] dark:text-[#93a7cf]">
            Follow the official SOES and Far Western University channels for event announcements.
          </p>
          <div className="space-y-2 text-sm">
            <a
              href="https://www.facebook.com/Society-Of-Engineering-Students-Far-Western-University"
              target="_blank"
              rel="noopener noreferrer"
              className="block py-0.5 transition-colors hover:text-white dark:hover:text-[#38e1ff]"
            >
              SOES on Facebook
            </a>
            <a
              href="mailto:societyofengineeringstudent@gmail.com"
              className="block py-0.5 transition-colors hover:text-white dark:hover:text-[#38e1ff]"
            >
              Send an email
            </a>
          </div>
        </div>
      </div>

      <div className="relative z-10 mx-auto mt-10 mb-14 max-w-[1200px] border-t border-[#25425f] pt-5 text-xs text-[#c0ccda] sm:mb-16 dark:border-[#1e3566] dark:text-[#93a7cf]">
        © 2026 School of Engineering, Far Western University, Nepal. All rights reserved.
      </div>
    </footer>
  );
}
