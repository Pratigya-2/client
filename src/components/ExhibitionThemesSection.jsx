import { EXHIBITION_THEMES } from '../data/festData.js';
import SectionHeader from './SectionHeader.jsx';
import ThemeCard from './ThemeCard.jsx';

/**
 * Displays the three official PRATIGYA 2.0 Exhibition & Model Making Competition themes.
 */
export default function ExhibitionThemesSection() {
  return (
    <section id="exhibition-themes" className="mx-auto max-w-[1200px] px-[5vw] py-14 sm:py-20">
      <SectionHeader
        title="PRATIGYA 2.0 – Exhibition Competition Themes"
        description="Select one theme for your project exhibition or model making entry."
      />

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {EXHIBITION_THEMES.map((theme) => (
          <ThemeCard
            key={theme.id}
            title={theme.title}
            subtitle={theme.subtitle}
            description={theme.description}
            topics={theme.topics}
          />
        ))}
      </div>
    </section>
  );
}
