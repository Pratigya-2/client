import TiltCard from './TiltCard.jsx';

/**
 * Reusable theme card component shared across Exhibition Competition Themes,
 * Idea-verse 2026 Ideathon Themes, and Robotics Competition Themes.
 */
export default function ThemeCard({ title, subtitle, description, topics }) {
  return (
    <TiltCard
      as="article"
      maxTilt={4}
      className="rv liquid-glass liquid-glass-hover flex flex-col rounded-3xl p-5 sm:p-7"
    >
      <div className="flex flex-1 flex-col gap-3">
        <h4 className="font-display text-lg font-bold leading-snug text-[#0f2942] sm:text-xl dark:text-[#ebf8ff]">
          {title}
        </h4>
        <p className="text-sm font-bold text-[#0f5da8] dark:text-[#5eead4]">{subtitle}</p>
        {description && (
          <p className="text-sm leading-relaxed text-[#4b6982] dark:text-[#89b4cf]">
            {description}
          </p>
        )}

        <ul className="mt-auto space-y-1.5 rounded-2xl border border-[#cfe3f0]/75 bg-white/55 px-4 py-3.5 text-[0.84rem] text-[#2f4d68] dark:border-[#1c4b75]/75 dark:bg-[#051d36]/65 dark:text-[#cbe7f7]">
          {topics.map((topic) => (
            <li key={topic}>{topic}</li>
          ))}
        </ul>
      </div>
    </TiltCard>
  );
}
