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
      className="fixed inset-0 z-[80] flex items-end justify-center bg-[#04192e]/60 p-0 backdrop-blur-sm sm:items-center sm:p-6 dark:bg-[#010b16]/80"
    >
      <div className="liquid-glass flex max-h-[92svh] w-full max-w-[760px] flex-col overflow-hidden rounded-t-3xl bg-white/95 text-[#0f2942] shadow-[0_24px_80px_rgba(14,75,122,0.28)] sm:max-h-[90vh] sm:rounded-3xl dark:bg-[#061e36]/96 dark:text-[#ebf8ff] dark:shadow-[0_24px_80px_rgba(0,0,0,0.82)]">
        {/* Modal Header */}
        <div className="flex items-start justify-between gap-4 border-b border-[#cfe3f0]/80 px-5 py-4 sm:px-7 sm:py-5 dark:border-[#1c4b75]/80">
          <div>
            <h2
              id="registration-modal-title"
              className="font-display text-lg font-bold text-[#0f2942] sm:text-2xl dark:text-[#ebf8ff]"
            >
              {title}
            </h2>
            <p className="mt-1 text-xs text-[#4b6982] sm:text-sm dark:text-[#89b4cf]">
              Complete the form to submit your entry for committee review.
            </p>
          </div>
          <button
            ref={closeBtnRef}
            type="button"
            onClick={onClose}
            aria-label="Close registration form"
            className="btn-glass grid h-10 w-10 shrink-0 cursor-pointer place-items-center rounded-full"
          >
            <X size={18} />
          </button>
        </div>

        {/* Scrollable Form Body */}
        <div
          data-modal-scroll
          className="overflow-y-auto overscroll-contain pb-[env(safe-area-inset-bottom,0px)]"
        >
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
