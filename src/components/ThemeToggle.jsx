import { useEffect, useRef, useState } from 'react';
import { Check, ChevronDown, Monitor, Moon, Sun } from 'lucide-react';

const THEME_OPTIONS = [
  { id: 'light', label: 'Light', icon: Sun },
  { id: 'dark', label: 'Dark', icon: Moon },
  { id: 'system', label: 'System', icon: Monitor },
];

/**
 * Accessible theme switcher supporting Light, Dark, and System modes.
 * - `variant="dropdown"`: compact button + floating menu for desktop & mobile top bar.
 * - `variant="segmented"`: 3-way pill bar optimized for touch inside the mobile drawer.
 */
export default function ThemeToggle({
  theme,
  systemTheme = 'light',
  onChangeTheme,
  variant = 'dropdown',
}) {
  const [open, setOpen] = useState(false);
  const containerRef = useRef(null);

  const activeOption =
    THEME_OPTIONS.find((opt) => opt.id === theme) || THEME_OPTIONS[2];
  const ActiveIcon = activeOption.icon;

  // Close dropdown on click/tap outside or Escape key
  useEffect(() => {
    if (!open || variant !== 'dropdown') return undefined;

    const handlePointerDown = (event) => {
      if (containerRef.current && !containerRef.current.contains(event.target)) {
        setOpen(false);
      }
    };

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') setOpen(false);
    };

    document.addEventListener('mousedown', handlePointerDown);
    document.addEventListener('touchstart', handlePointerDown, { passive: true });
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.removeEventListener('mousedown', handlePointerDown);
      document.removeEventListener('touchstart', handlePointerDown);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [open, variant]);

  if (variant === 'segmented') {
    return (
      <div
        role="radiogroup"
        aria-label="Appearance theme"
        className="grid grid-cols-3 gap-1.5 rounded-2xl border border-[#dce5ef] bg-[#f4f7fb] p-1.5 dark:border-[#243b6b] dark:bg-[#081330]"
      >
        {THEME_OPTIONS.map((option) => {
          const Icon = option.icon;
          const isSelected = theme === option.id;
          return (
            <button
              key={option.id}
              type="button"
              role="radio"
              aria-checked={isSelected}
              onClick={() => onChangeTheme(option.id)}
              className={`flex min-h-[44px] cursor-pointer items-center justify-center gap-1.5 rounded-xl px-2.5 py-2 text-xs font-bold transition-all ${
                isSelected
                  ? 'bg-white text-[#174e91] shadow-xs dark:bg-[#17336b] dark:text-[#38e1ff]'
                  : 'text-[#53677f] hover:text-[#172b46] dark:text-[#93a7cf] dark:hover:text-white'
              }`}
            >
              <Icon size={15} className="shrink-0" />
              <span>{option.label}</span>
            </button>
          );
        })}
      </div>
    );
  }

  return (
    <div ref={containerRef} className="relative">
      <button
        type="button"
        aria-haspopup="menu"
        aria-expanded={open}
        aria-label={`Theme mode: ${activeOption.label}. Open theme menu`}
        onClick={() => setOpen((prev) => !prev)}
        className="inline-flex h-10 cursor-pointer items-center gap-1.5 rounded-full border border-[#d7e2eb] bg-[#f4f7fb] px-3 text-xs font-bold text-[#234762] transition-colors hover:border-[#16877f] hover:text-[#174e91] dark:border-[#264278] dark:bg-[#0b193d] dark:text-[#c7d9ff] dark:hover:border-[#38e1ff] dark:hover:text-[#38e1ff]"
      >
        <ActiveIcon size={15} className="shrink-0" />
        <span className="hidden sm:inline">{activeOption.label}</span>
        <ChevronDown
          size={13}
          className={`shrink-0 transition-transform duration-200 ${
            open ? 'rotate-180' : ''
          }`}
        />
      </button>

      {open && (
        <div
          role="menu"
          aria-label="Choose color theme"
          className="absolute right-0 z-50 mt-2.5 w-48 overflow-hidden rounded-2xl border border-[#dce5ef] bg-white p-1.5 shadow-[0_16px_42px_rgba(24,49,78,0.16)] dark:border-[#28457d] dark:bg-[#081536] dark:shadow-[0_18px_50px_rgba(0,0,0,0.65)]"
        >
          {THEME_OPTIONS.map((option) => {
            const Icon = option.icon;
            const isSelected = theme === option.id;
            const subLabel =
              option.id === 'system'
                ? systemTheme === 'dark'
                  ? 'OS: Dark'
                  : 'OS: Light'
                : null;

            return (
              <button
                key={option.id}
                type="button"
                role="menuitemradio"
                aria-checked={isSelected}
                onClick={() => {
                  onChangeTheme(option.id);
                  setOpen(false);
                }}
                className={`flex min-h-[42px] w-full cursor-pointer items-center justify-between rounded-xl px-3 py-2 text-left text-sm font-semibold transition-colors ${
                  isSelected
                    ? 'bg-[#edf4f8] text-[#174e91] dark:bg-[#132b61] dark:text-[#38e1ff]'
                    : 'text-[#29445f] hover:bg-[#f4f7fb] dark:text-[#c9dbff] dark:hover:bg-[#0f224f]'
                }`}
              >
                <span className="flex items-center gap-2.5">
                  <Icon size={16} className="shrink-0" />
                  <span className="flex flex-col leading-tight">
                    <span>{option.label}</span>
                    {subLabel && (
                      <span className="text-[10px] font-medium opacity-70">
                        {subLabel}
                      </span>
                    )}
                  </span>
                </span>
                {isSelected && <Check size={15} className="shrink-0" />}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
