/**
 * Reusable section header with the signature PRATIGYA 2.0 teal accent bar,
 * optional eyebrow label, title, and muted description.
 */
export default function SectionHeader({
  title,
  description,
  eyebrow,
  eyebrowClassName = 'text-[#b58b35]',
  className = '',
}) {
  return (
    <div className={`rv mb-8 max-w-2xl ${className}`}>
      <span
        aria-hidden="true"
        className="mb-4 block h-[3px] w-11 rounded-full bg-[#16877f]"
      />
      {eyebrow && (
        <span
          className={`mb-3 inline-block text-[11px] font-extrabold tracking-[0.2em] uppercase ${eyebrowClassName}`}
        >
          {eyebrow}
        </span>
      )}
      <h3 className="font-display text-[clamp(1.9rem,4.5vw,3rem)] font-bold leading-[1.12] text-[#193b5d]">
        {title}
      </h3>
      {description && (
        <p className="mt-3 text-base leading-relaxed text-[#5d6e83]">
          {description}
        </p>
      )}
    </div>
  );
}
