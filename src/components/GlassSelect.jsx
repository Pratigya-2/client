import { useEffect, useId, useRef, useState } from 'react';
import { Check, ChevronDown } from 'lucide-react';

/**
 * Accessible Liquid Glass Dropdown Select matching the ThemeToggle pill-menu aesthetic.
 * Replaces native OS `<select>` elements so popups never overflow borders, truncate long labels
 * gracefully inside CSS grids, and look consistent across Light/Dark modes and mobile/PC.
 */
export default function GlassSelect({
  id,
  name,
  value = '',
  onChange,
  options = [],
  placeholder = 'Select an option',
  disabled = false,
  error = false,
  ariaLabel,
  className = '',
  buttonClassName = '',
  allowEmptyOption = true,
}) {
  const generatedId = useId();
  const controlId = id || generatedId;
  const [open, setOpen] = useState(false);
  const containerRef = useRef(null);
  const buttonRef = useRef(null);

  const selectedOption = options.find((opt) => String(opt.value) === String(value));

  useEffect(() => {
    if (!open) return undefined;

    const handlePointerDown = (event) => {
      if (containerRef.current && !containerRef.current.contains(event.target)) {
        setOpen(false);
      }
    };

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setOpen(false);
        buttonRef.current?.focus();
      }
    };

    document.addEventListener('mousedown', handlePointerDown);
    document.addEventListener('touchstart', handlePointerDown, { passive: true });
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.removeEventListener('mousedown', handlePointerDown);
      document.removeEventListener('touchstart', handlePointerDown);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [open]);

  const emitSelect = (nextValue) => {
    onChange?.({
      target: {
        name,
        value: nextValue,
      },
    });
    setOpen(false);
    buttonRef.current?.focus();
  };

  const borderStateClass = error
    ? 'border-[#b94a3b] focus:ring-[#b94a3b]/25 dark:border-[#ff8a80]'
    : open
      ? 'border-[#0e8599] ring-2 ring-[#0e8599]/25 dark:border-[#38bdf8] dark:ring-[#38bdf8]/25'
      : 'border-[#cfe3f0] hover:border-[#0e8599]/70 dark:border-[#1e4a73] dark:hover:border-[#38bdf8]/70';

  return (
    <div
      ref={containerRef}
      className={`relative w-full min-w-0 ${open ? 'z-40' : 'z-10'} ${className}`}
    >
      <button
        ref={buttonRef}
        id={controlId}
        type="button"
        disabled={disabled}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={ariaLabel || placeholder}
        onClick={() => !disabled && setOpen((prev) => !prev)}
        className={`flex min-h-[44px] w-full min-w-0 cursor-pointer items-center justify-between gap-2.5 rounded-xl border bg-white/85 px-3.5 py-2.5 text-left text-base font-medium transition-colors focus:outline-none disabled:cursor-not-allowed disabled:opacity-60 sm:text-[0.95rem] dark:bg-[#061c33]/85 ${borderStateClass} ${buttonClassName}`}
      >
        <span
          className={`min-w-0 flex-1 truncate ${
            selectedOption
              ? 'text-[#0f2942] dark:text-[#ebf8ff]'
              : 'text-[#617d96] dark:text-[#7da3be]'
          }`}
        >
          {selectedOption ? selectedOption.label : placeholder}
        </span>
        <ChevronDown
          size={16}
          className={`shrink-0 text-[#4b6982] transition-transform duration-200 dark:text-[#7dd3fc] ${
            open ? 'rotate-180' : ''
          }`}
        />
      </button>

      {open && (
        <div
          role="listbox"
          aria-labelledby={controlId}
          className="liquid-glass absolute top-[calc(100%+6px)] right-0 left-0 z-50 max-h-64 w-full max-w-full overflow-x-hidden overflow-y-auto rounded-2xl bg-white/97 p-1.5 shadow-[0_18px_46px_rgba(15,75,122,0.18)] dark:bg-[#061e36]/97 dark:shadow-[0_22px_56px_rgba(1,10,22,0.82)]"
        >
          {allowEmptyOption && (
            <button
              type="button"
              role="option"
              aria-selected={value === ''}
              onClick={() => emitSelect('')}
              className={`flex min-h-[40px] w-full cursor-pointer items-center justify-between gap-2 rounded-xl px-3 py-2 text-left text-sm font-medium transition-colors ${
                value === ''
                  ? 'bg-[#e0f2fe] text-[#0f5da8] font-bold dark:bg-[#0c3559] dark:text-[#5eead4]'
                  : 'text-[#4b6982] hover:bg-[#f0f7fc] dark:text-[#89b4cf] dark:hover:bg-[#0a2c4a]/80'
              }`}
            >
              <span className="min-w-0 flex-1 break-words">{placeholder}</span>
              {value === '' && <Check size={15} className="shrink-0" />}
            </button>
          )}

          {options.map((opt) => {
            const isSelected = String(value) === String(opt.value);
            return (
              <button
                key={opt.value}
                type="button"
                role="option"
                aria-selected={isSelected}
                onClick={() => emitSelect(opt.value)}
                className={`mt-0.5 flex min-h-[40px] w-full cursor-pointer items-center justify-between gap-2 rounded-xl px-3 py-2 text-left text-sm transition-colors ${
                  isSelected
                    ? 'bg-[#e0f2fe] font-bold text-[#0f5da8] dark:bg-[#0c3559] dark:text-[#5eead4]'
                    : 'font-semibold text-[#0f2942] hover:bg-[#f0f7fc] dark:text-[#d8effc] dark:hover:bg-[#0a2c4a]/80'
                }`}
              >
                <span className="min-w-0 flex-1 break-words leading-snug">{opt.label}</span>
                {isSelected && <Check size={15} className="shrink-0" />}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
