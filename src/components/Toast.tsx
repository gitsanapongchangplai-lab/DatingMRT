import { CheckCircle2 } from 'lucide-react';

interface ToastProps {
  message: string | null;
}

export function Toast({ message }: ToastProps) {
  return (
    <div
      role="status"
      aria-live="polite"
      className={`pointer-events-none fixed bottom-5 left-1/2 -translate-x-1/2 z-[60] transition-all duration-200 max-w-[92vw] ${
        message ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-3'
      }`}
    >
      {message && (
        <div className="px-4 py-2.5 rounded-full bg-[#3A2E2B] text-white text-xs sm:text-sm font-medium shadow-lg flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 text-[#F3B0AC] shrink-0" />
          <span className="truncate">{message}</span>
        </div>
      )}
    </div>
  );
}
