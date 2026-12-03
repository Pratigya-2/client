import { CheckCircle2, AlertCircle, Info, X } from 'lucide-react';

/**
 * Fixed floating toast notification banner using `role="status"` for accessible alerts.
 */
export default function Toast({ toast, onDismiss }) {
  if (!toast.visible) return null;

  const styleByType = {
    success: 'border-[#16877f] bg-[#0e2d2c] text-[#dffaf5]',
    error: 'border-[#b94a3b] bg-[#361515] text-[#ffe8e6]',
    info: 'border-[#174e91] bg-[#0d2240] text-[#e8f1ff]',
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
