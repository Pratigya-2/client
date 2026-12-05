import { Link } from 'react-router-dom';

/**
 * Site footer preserving the deep slate-navy palette in light mode,
 * deep midnight glass in dark mode, multi-page quick links, and giant
 * Devanagari "प्रतिज्ञा 2.0" watermark.
 */
export default function Footer() {
  return (
    <footer className="footer-watermark relative overflow-hidden border-t border-[#154166] bg-[#062038] px-[5vw] pt-14 pb-[max(2.5rem,env(safe-area-inset-bottom))] text-[#bdd4e8] sm:pt-16 dark:border-[#123352] dark:bg-[#020b16] dark:text-[#89b4cf]">
      <div className="relative z-10 mx-auto grid max-w-[1200px] grid-cols-1 gap-9 sm:grid-cols-2 lg:grid-cols-[1.35fr_1fr_1fr_1fr]">
        <div>
          <Link
            to="/"
            className="inline-block bg-gradient-to-r from-white to-[#5eead4] bg-clip-text text-xl font-extrabold text-transparent"
            style={{ fontFamily: 'var(--font-devanagari)' }}
          >
            प्रतिज्ञा 2.0
          </Link>
          <p className="mt-3 text-sm leading-relaxed text-[#bdd4e8] dark:text-[#89b4cf]">
            Nepal National Tech-Fest &amp; Exhibition. Organized by the School of Engineering,
            Far Western University, Nepal.
          </p>
          <p className="mt-3 font-mono text-[11px] tracking-[0.12em] text-[#7dd3fc] uppercase dark:text-[#5eead4]/90">
            SOES · FWU · FEBRUARY 1, 2027
          </p>
        </div>

        <div>
          <h5 className="mb-3.5 text-base font-bold text-white">Explore</h5>
          <div className="space-y-2 text-sm">
            <Link
              to="/competitions"
              className="block py-0.5 transition-colors hover:text-[#5eead4]"
            >
              Competitions &amp; Themes
            </Link>
            <Link
              to="/programme"
              className="block py-0.5 transition-colors hover:text-[#5eead4]"
            >
              Programme &amp; Schedule
            </Link>
            <Link
              to="/register"
              className="block py-0.5 transition-colors hover:text-[#5eead4]"
            >
              Team Registration
            </Link>
            <Link
              to="/gallery"
              className="block py-0.5 transition-colors hover:text-[#5eead4]"
            >
              Season 1 Gallery
            </Link>
            <Link
              to="/sponsors"
              className="block py-0.5 transition-colors hover:text-[#5eead4]"
            >
              Sponsorship Tiers
            </Link>
          </div>
        </div>

        <div>
          <h5 className="mb-3.5 text-base font-bold text-white">Participant Portal</h5>
          <div className="space-y-2 text-sm">
            <Link
              to="/login"
              className="block py-0.5 transition-colors hover:text-[#5eead4]"
            >
              Participant Login / Sign Up
            </Link>
            <Link
              to="/profile"
              className="block py-0.5 transition-colors hover:text-[#5eead4]"
            >
              My Profile &amp; Status
            </Link>
            <Link
              to="/about"
              className="block py-0.5 transition-colors hover:text-[#5eead4]"
            >
              School of Engineering &amp; FAQs
            </Link>
            <a
              href="https://fwu.edu.np"
              target="_blank"
              rel="noopener noreferrer"
              className="block py-0.5 transition-colors hover:text-[#5eead4]"
            >
              Far Western University
            </a>
          </div>
        </div>

        <div>
          <h5 className="mb-3.5 text-base font-bold text-white">Updates</h5>
          <p className="mb-3 text-sm leading-relaxed text-[#bdd4e8] dark:text-[#89b4cf]">
            Follow the official SOES and Far Western University channels for event announcements.
          </p>
          <div className="space-y-2 text-sm">
            <a
              href="tel:+9779868813091"
              className="block py-0.5 transition-colors hover:text-[#5eead4]"
            >
              Contact:{' '}
              <span className="font-semibold text-white">
                +977-9868813091
              </span>
            </a>
            <a
              href="https://www.facebook.com/Society-Of-Engineering-Students-Far-Western-University"
              target="_blank"
              rel="noopener noreferrer"
              className="block py-0.5 transition-colors hover:text-[#5eead4]"
            >
              SOES on Facebook
            </a>
            <a
              href="mailto:societyofengineeringstudent@gmail.com"
              className="block py-0.5 transition-colors hover:text-[#5eead4]"
            >
              Send an email
            </a>
          </div>
        </div>
      </div>

      <div className="relative z-10 mx-auto mt-10 mb-14 max-w-[1200px] border-t border-[#154166] pt-5 text-xs text-[#9ec2de] sm:mb-16 dark:border-[#123352] dark:text-[#7ca7c4]">
        © 2026 School of Engineering, Far Western University, Nepal. All rights reserved.
      </div>
    </footer>
  );
}
