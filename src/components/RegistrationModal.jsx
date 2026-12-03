import { useEffect, useRef } from 'react';
import { X } from 'lucide-react';
import { COMPETITION_LABELS } from '../data/festData.js';
import RegistrationForm from './RegistrationForm.jsx';

/**
 * Accessible modal overlay hosting the native `RegistrationForm`.
 * Locks background scrolling and supports closing via Escape key or backdrop click.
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
      className="fixed inset-0 z-[80] flex items-center justify-center bg-[#0f233a]/60 p-3.5 backdrop-blur-xs sm:p-6"
    >
      <div className="flex max-h-[90vh] w-full max-w-[760px] flex-col overflow-hidden rounded-3xl border border-[#dce5ef] bg-white text-[#203d5c] shadow-[0_24px_80px_rgba(20,45,75,0.28)]">
        {/* Modal Header */}
        <div className="flex items-start justify-between gap-4 border-b border-[#e7edf2] px-6 py-5 sm:px-7">
          <div>
            <h2
              id="registration-modal-title"
              className="font-display text-xl font-bold text-[#203d5c] sm:text-2xl"
            >
              {title}
            </h2>
            <p className="mt-1 text-sm text-[#5d6e83]">
              Complete the form to submit your entry for committee review.
            </p>
          </div>
          <button
            ref={closeBtnRef}
            type="button"
            onClick={onClose}
            aria-label="Close registration form"
            className="grid h-10 w-10 shrink-0 cursor-pointer place-items-center rounded-full border border-[#dce5ef] bg-[#f4f7fb] text-[#29445f] transition-colors hover:border-[#16877f]"
          >
            <X size={18} />
          </button>
        </div>

        {/* Scrollable Form Body */}
        <div className="overflow-y-auto">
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
