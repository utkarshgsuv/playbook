import { useToast } from '../../context/ToastContext';

export default function ToastViewport() {
  const { toasts } = useToast();

  if (toasts.length === 0) return null;

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col gap-2">
      {toasts.map((t) => (
        <div
          key={t.id}
          className="animate-toast-in flex items-center gap-2 border border-success-bg bg-bg-2 px-4 py-3 text-sm text-text-0 shadow-none"
        >
          <svg width="14" height="14" viewBox="0 0 16 16" fill="none" className="shrink-0 text-success" aria-hidden="true">
            <path d="M3.5 8.5 6.5 11.5 12.5 4.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          {t.message}
        </div>
      ))}
    </div>
  );
}
