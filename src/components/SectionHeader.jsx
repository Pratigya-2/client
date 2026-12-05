/**
 * Reusable section header with the signature PRATIGYA 2.0 accent bar,
 * optional eyebrow label, title, and muted description.
 */
export default function SectionHeader({
  title,
  description,
  eyebrow,
  eyebrowClassName = 'text-[#b58b35] dark:text-[#e6c57d]',
  className = '',
}) {
  return (
    <div className={`rv mb-7 max-w-2xl sm:mb-8 ${className}`}>
      <span
        aria-hidden="true"
        className="mb-3.5 block h-[3px] w-11 rounded-full bg-gradient-to-r from-[#0f5da8] to-[#0e8599] dark:from-[#38bdf8] dark:to-[#2dd4bf]"
      />
      {eyebrow && (
        <span
          className={`mb-2.5 inline-block text-[11px] font-extrabold tracking-[0.2em] uppercase ${eyebrowClassName}`}
        >
          {eyebrow}
        </span>
      )}
      <h3 className="font-display text-[clamp(1.7rem,4.5vw,3rem)] leading-[1.14] font-bold text-[#0f2942] dark:text-[#ebf8ff]">
        {title}
      </h3>
      {description && (
        <p className="mt-3 text-[0.95rem] leading-relaxed text-[#4b6982] sm:text-base dark:text-[#9cc7de]">
          {description}
        </p>
      )}
    </div>
  );
}
