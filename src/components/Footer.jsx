/**
 * Site footer preserving the deep slate-navy palette, institutional links,
 * and giant subtle Devanagari "प्रतिज्ञा 2.0" background watermark.
 */
export default function Footer() {
  return (
    <footer className="footer-watermark relative overflow-hidden border-t border-[#25425f] bg-[#172d47] px-[5vw] pt-16 pb-10 text-[#c0ccda]">
      <div className="relative z-10 mx-auto grid max-w-[1200px] grid-cols-1 gap-9 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <div
            className="inline-block bg-gradient-to-r from-white to-[#5be7df] bg-clip-text text-xl font-extrabold text-transparent"
            style={{ fontFamily: 'var(--font-devanagari)' }}
          >
            प्रतिज्ञा 2.0
          </div>
          <p className="mt-3 text-sm leading-relaxed text-[#c0ccda]">
            Nepal National Tech-Fest &amp; Exhibition. Organized by the School of Engineering,
            Far Western University, Nepal.
          </p>
        </div>

        <div>
          <h5 className="mb-3.5 text-base font-bold text-white">Institution</h5>
          <div className="space-y-2 text-sm">
            <a
              href="https://fwu.edu.np"
              target="_blank"
              rel="noopener noreferrer"
              className="block transition-colors hover:text-white"
            >
              Far Western University
            </a>
            <a href="#about" className="block transition-colors hover:text-white">
              School of Engineering
            </a>
            <a href="#contact" className="block transition-colors hover:text-white">
              Contact: <span className="font-semibold text-[#d8e6f3]">+977-9868813091</span>
            </a>
          </div>
        </div>

        <div>
          <h5 className="mb-3.5 text-base font-bold text-white">Updates</h5>
          <p className="mb-3 text-sm leading-relaxed text-[#c0ccda]">
            Follow the official SOES and Far Western University channels for event announcements.
          </p>
          <div className="space-y-2 text-sm">
            <a
              href="https://www.facebook.com/Society-Of-Engineering-Students-Far-Western-University"
              target="_blank"
              rel="noopener noreferrer"
              className="block transition-colors hover:text-white"
            >
              SOES on Facebook
            </a>
            <a
              href="mailto:societyofengineeringstudent@gmail.com"
              className="block transition-colors hover:text-white"
            >
              Send an email
            </a>
          </div>
        </div>
      </div>

      <div className="relative z-10 mx-auto mt-10 mb-16 max-w-[1200px] border-t border-[#25425f] pt-5 text-xs text-[#c0ccda]">
        © 2026 School of Engineering, Far Western University, Nepal. All rights reserved.
      </div>
    </footer>
  );
}
