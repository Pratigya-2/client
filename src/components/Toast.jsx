import { CheckCircle2, AlertCircle, Info, X } from 'lucide-react';

/**
 * Fixed floating toast notification banner using `role="status"` for accessible alerts.
 */
export default function Toast({ toast, onDismiss }) {
  if (!toast.visible) return null;

  const styleByType = {
    success: 'border-[#5eead4]/50 bg-[#062833]/92 text-[#dffaf5] backdrop-blur-xl',
    error: 'border-[#fca5a5]/50 bg-[#36151a]/92 text-[#ffe8e6] backdrop-blur-xl',
    info: 'border-[#38bdf8]/50 bg-[#062038]/92 text-[#e8f6ff] backdrop-blur-xl',
  };

  const Icon =
    toast.type === 'success'
      ? CheckCircle2
      : toast.type === 'error'
        ? AlertCircle
        : Info;

  return (
    <div
      role="status"
      aria-live="polite"
      className={`fixed bottom-6 left-1/2 z-[100] flex max-w-[92vw] -translate-x-1/2 items-center gap-3 rounded-2xl border px-5 py-3.5 text-sm font-semibold shadow-2xl transition-all ${
        styleByType[toast.type] || styleByType.info
      }`}
    >
      <Icon size={18} className="shrink-0" />
      <span>{toast.message}</span>
      <button
        type="button"
        onClick={onDismiss}
        aria-label="Dismiss notification"
        className="ml-1 rounded-full p-1 opacity-80 transition-opacity hover:opacity-100"
      >
        <X size={15} />
      </button>
    </div>
  );
}
