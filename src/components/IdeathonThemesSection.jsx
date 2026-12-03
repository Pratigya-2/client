import { IDEATHON_THEMES } from '../data/festData.js';
import SectionHeader from './SectionHeader.jsx';
import ThemeCard from './ThemeCard.jsx';

/**
 * Displays the four Idea-verse 2026 Ideathon challenge themes.
 */
export default function IdeathonThemesSection() {
  return (
    <section id="ideaverse-themes" className="mx-auto max-w-[1200px] px-[5vw] py-14 sm:py-20">
      <SectionHeader
        title="Idea-verse 2026 · Ideathon Themes"
        description="Choose a theme and develop a practical idea that responds to a real-world challenge."
      />

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {IDEATHON_THEMES.map((theme) => (
          <ThemeCard
            key={theme.id}
            title={theme.title}
            subtitle={theme.subtitle}
            topics={theme.topics}
          />
        ))}
      </div>
    </section>
  );
}
