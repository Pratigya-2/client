/**
 * Reusable theme card component shared across Exhibition Competition Themes
 * and Idea-verse 2026 Ideathon Themes to keep styling consistent and DRY.
 */
export default function ThemeCard({ title, subtitle, description, topics }) {
  return (
    <article className="rv flex flex-col rounded-3xl border border-[#e0e7ef] bg-white p-6 shadow-[0_8px_28px_rgba(24,49,78,0.045)] transition-all duration-300 hover:-translate-y-2 hover:border-[#b8d2dc] hover:shadow-[0_16px_36px_rgba(24,49,78,0.09)] sm:p-7">
      <div className="flex flex-1 flex-col gap-3">
        <h4 className="font-display text-xl font-bold leading-snug text-[#203d5c]">
          {title}
        </h4>
        <p className="text-sm font-bold text-[#174e91]">{subtitle}</p>
        {description && (
          <p className="text-sm leading-relaxed text-[#5d6e83]">{description}</p>
        )}

        <ul className="mt-auto space-y-1.5 rounded-2xl border border-[#dce9e9] bg-[#f2f7f8] px-4 py-3.5 text-[0.84rem] text-[#3f5d69]">
          {topics.map((topic) => (
            <li key={topic}>{topic}</li>
          ))}
        </ul>
      </div>
    </article>
  );
}
