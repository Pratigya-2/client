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
        className="mb-3.5 block h-[3px] w-11 rounded-full bg-[#16877f] dark:bg-gradient-to-r dark:from-[#3b82ff] dark:to-[#38e1ff]"
      />
      {eyebrow && (
        <span
          className={`mb-2.5 inline-block text-[11px] font-extrabold tracking-[0.2em] uppercase ${eyebrowClassName}`}
        >
          {eyebrow}
        </span>
      )}
      <h3 className="font-display text-[clamp(1.7rem,4.5vw,3rem)] leading-[1.14] font-bold text-[#193b5d] dark:text-[#eef4ff]">
        {title}
      </h3>
      {description && (
        <p className="mt-3 text-[0.95rem] leading-relaxed text-[#5d6e83] sm:text-base dark:text-[#93a7cf]">
          {description}
        </p>
      )}
    </div>
  );
}
