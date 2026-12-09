import { createContext, useCallback, useContext, useState } from 'react';
import { LuCircleCheck, LuCircleAlert, LuInfo, LuX } from 'react-icons/lu';

const ToastContext = createContext(null);

const ICONS = {
  success: <LuCircleCheck className="h-5 w-5 text-pix" />,
  error: <LuCircleAlert className="h-5 w-5 text-red-400" />,
  info: <LuInfo className="h-5 w-5 text-sky-300" />,
};

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([]);

  const dismiss = useCallback((id) => setToasts((t) => t.filter((x) => x.id !== id)), []);

  const toast = useCallback(
    (message, { type = 'success', action, duration = 3500 } = {}) => {
      const id = Math.random().toString(36).slice(2);
      setToasts((t) => [...t.slice(-2), { id, message, type, action }]);
      setTimeout(() => dismiss(id), duration);
    },
    [dismiss],
  );

  return (
    <ToastContext.Provider value={toast}>
      {children}
      <div className="pointer-events-none fixed inset-x-0 bottom-4 z-[100] flex flex-col items-center gap-2 px-4 sm:bottom-6">
        {toasts.map((t) => (
          <div
            key={t.id}
            role="status"
            className="pointer-events-auto flex w-full max-w-sm animate-slide-up items-center gap-3 rounded-2xl bg-ink px-4 py-3 text-sm text-white shadow-pop"
          >
            {ICONS[t.type]}
            <span className="flex-1">{t.message}</span>
            {t.action && (
              <button
                className="font-semibold text-brand-200 hover:text-white"
                onClick={() => {
                  t.action.onClick();
                  dismiss(t.id);
                }}
              >
                {t.action.label}
              </button>
            )}
            <button aria-label="Fechar" onClick={() => dismiss(t.id)} className="text-white/50 hover:text-white">
              <LuX className="h-4 w-4" />
            </button>
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  );
}

export const useToast = () => useContext(ToastContext);
