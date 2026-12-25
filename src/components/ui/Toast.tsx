import { CheckCircle2, Info, X } from "lucide-react";

interface ToastProp {
  toast: {
    message: string;
    type: string;
  },
  onClose: () => void;
}

export const Toast = ({ toast, onClose }: ToastProp) => {
  if (!toast) return null;

  const isSuccess = toast.type === 'success';

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-5 right-5 z-50 flex items-center gap-2.5 bg-white border border-[#dce3d9] shadow-lg rounded-md px-4 py-3 text-sm text-[#1f2937] max-w-sm animate-in fade-in slide-in-from-bottom-2 duration-200"
    >
      {isSuccess ? (
        <CheckCircle2 className="w-4 h-4 text-[#046c31] shrink-0" />
      ) : (
        <Info className="w-4 h-4 text-[#0e7c61] shrink-0" />
      )}
      <span className="font-medium leading-snug">{toast.message}</span>
      <button
        type="button"
        onClick={onClose}
        className="ml-2 text-slate-400 hover:text-slate-600 transition-colors"
        aria-label="Dismiss notification"
      >
        <X className="w-3.5 h-3.5" />
      </button>
    </div>
  );
};