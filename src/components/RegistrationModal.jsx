import { useEffect, useRef } from 'react';
import { X } from 'lucide-react';
import { COMPETITION_LABELS } from '../data/festData.js';
import RegistrationForm from './RegistrationForm.jsx';

/**
 * Accessible modal overlay hosting the native `RegistrationForm`.
 * Adapts to a bottom sheet on small phones and a centered modal on tablets/PCs.
 */
export default function RegistrationModal({
  isOpen,
  competition,
  onCompetitionChange,
  onClose,
  onSuccess,
  onError,
}) {
  const closeBtnRef = useRef(null);

  useEffect(() => {
    if (!isOpen) return undefined;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeBtnRef.current?.focus();

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') onClose();
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const title = `${COMPETITION_LABELS[competition] || 'Competition'} registration`;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="registration-modal-title"
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
      className="fixed inset-0 z-[80] flex items-end justify-center bg-[#0f233a]/60 p-0 backdrop-blur-xs sm:items-center sm:p-6 dark:bg-[#020614]/75"
    >
      <div className="flex max-h-[92svh] w-full max-w-[760px] flex-col overflow-hidden rounded-t-3xl border border-[#dce5ef] bg-white text-[#203d5c] shadow-[0_24px_80px_rgba(20,45,75,0.28)] sm:max-h-[90vh] sm:rounded-3xl dark:border-[#243d70] dark:bg-[#08122e] dark:text-[#eef4ff] dark:shadow-[0_24px_80px_rgba(0,0,0,0.75)]">
        {/* Modal Header */}
        <div className="flex items-start justify-between gap-4 border-b border-[#e7edf2] px-5 py-4 sm:px-7 sm:py-5 dark:border-[#1f3463]">
          <div>
            <h2
              id="registration-modal-title"
              className="font-display text-lg font-bold text-[#203d5c] sm:text-2xl dark:text-[#eef4ff]"
            >
              {title}
            </h2>
            <p className="mt-1 text-xs text-[#5d6e83] sm:text-sm dark:text-[#93a7cf]">
              Complete the form to submit your entry for committee review.
            </p>
          </div>
          <button
            ref={closeBtnRef}
            type="button"
            onClick={onClose}
            aria-label="Close registration form"
            className="grid h-10 w-10 shrink-0 cursor-pointer place-items-center rounded-full border border-[#dce5ef] bg-[#f4f7fb] text-[#29445f] transition-colors hover:border-[#16877f] dark:border-[#2a457a] dark:bg-[#0d1d46] dark:text-[#eef4ff] dark:hover:border-[#38e1ff]"
          >
            <X size={18} />
          </button>
        </div>

        {/* Scrollable Form Body */}
        <div className="overflow-y-auto overscroll-contain pb-[env(safe-area-inset-bottom,0px)]">
          <RegistrationForm
            initialCompetition={competition}
            onCompetitionChange={onCompetitionChange}
            onSuccess={onSuccess}
            onError={onError}
            onCancel={onClose}
          />
        </div>
      </div>
    </div>
  );
}
