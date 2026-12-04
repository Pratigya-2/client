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
      className="rv flex flex-col rounded-3xl border border-[#e0e7ef] bg-white p-5 shadow-[0_8px_28px_rgba(24,49,78,0.045)] hover:border-[#b8d2dc] hover:shadow-[0_16px_36px_rgba(24,49,78,0.09)] sm:p-7 dark:border-[#1f3463] dark:bg-[#08122e]/82 dark:shadow-[0_12px_36px_rgba(0,0,0,0.4)] dark:backdrop-blur-md dark:hover:border-[#38e1ff]/45 dark:hover:shadow-[0_22px_52px_rgba(20,80,255,0.28)]"
    >
      <div className="flex flex-1 flex-col gap-3">
        <h4 className="font-display text-lg font-bold leading-snug text-[#203d5c] sm:text-xl dark:text-[#eef4ff]">
          {title}
        </h4>
        <p className="text-sm font-bold text-[#174e91] dark:text-[#38e1ff]">{subtitle}</p>
        {description && (
          <p className="text-sm leading-relaxed text-[#5d6e83] dark:text-[#93a7cf]">
            {description}
          </p>
        )}

        <ul className="mt-auto space-y-1.5 rounded-2xl border border-[#dce9e9] bg-[#f2f7f8] px-4 py-3.5 text-[0.84rem] text-[#3f5d69] dark:border-[#3b82ff]/25 dark:bg-[#3b82ff]/10 dark:text-[#c9dbff]">
          {topics.map((topic) => (
            <li key={topic}>{topic}</li>
          ))}
        </ul>
      </div>
    </TiltCard>
  );
}
