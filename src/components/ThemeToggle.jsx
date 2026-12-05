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
        className="liquid-glass grid grid-cols-3 gap-1.5 rounded-2xl p-1.5"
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
                  ? 'btn-primary text-white shadow-xs'
                  : 'text-[#4b6982] hover:bg-white/60 hover:text-[#0f2942] dark:text-[#89b4cf] dark:hover:bg-[#0b3152]/70 dark:hover:text-white'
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
        className="btn-glass inline-flex h-10 cursor-pointer items-center gap-1.5 rounded-full px-3 text-xs font-bold"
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
          className="liquid-glass absolute right-0 z-50 mt-2.5 w-48 overflow-hidden rounded-2xl bg-white/90 p-1.5 shadow-[0_18px_46px_rgba(15,75,122,0.18)] dark:bg-[#061e36]/92 dark:shadow-[0_20px_54px_rgba(1,10,22,0.72)]"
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
                    ? 'bg-[#e0f2fe] text-[#0f5da8] dark:bg-[#0c3559] dark:text-[#5eead4]'
                    : 'text-[#29445f] hover:bg-white/70 dark:text-[#c9dbff] dark:hover:bg-[#0a2c4a]/80'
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
