import React from 'react';
import { useToast } from '../context/ToastContext';
import { CheckCircle2, AlertTriangle, AlertCircle, Info, X } from 'lucide-react';

export const ToastContainer = () => {
  const { toasts, removeToast } = useToast();

  if (!toasts || toasts.length === 0) return null;

  const icons = {
    success: <CheckCircle2 size={18} className="text-green-400 shrink-0" />,
    error: <AlertCircle size={18} className="text-red-400 shrink-0" />,
    warning: <AlertTriangle size={18} className="text-amber-400 shrink-0" />,
    info: <Info size={18} className="text-brand-400 shrink-0" />
  };

  const borders = {
    success: 'border-green-500/30 bg-green-950/40 text-green-200',
    error: 'border-red-500/30 bg-red-950/40 text-red-200',
    warning: 'border-amber-500/30 bg-amber-950/40 text-amber-200',
    info: 'border-brand-500/30 bg-dark-900/95 text-white'
  };

  return (
    <div className="fixed top-20 right-4 z-50 flex flex-col space-y-2.5 max-w-sm w-full pointer-events-none">
      {toasts.map((toast) => (
        <div
          key={toast.id}
          className={`pointer-events-auto p-4 rounded-2xl glass-card border shadow-2xl flex items-center justify-between space-x-3 transition-all duration-300 animate-in slide-in-from-top-4 fade-in ${
            borders[toast.type] || borders.info
          }`}
          role="alert"
        >
          <div className="flex items-center space-x-3 min-w-0">
            {icons[toast.type] || icons.info}
            <span className="text-xs font-semibold leading-snug break-words">
              {toast.message}
            </span>
          </div>

          <button
            onClick={() => removeToast(toast.id)}
            className="p-1 rounded-lg text-gray-400 hover:text-white hover:bg-white/10 transition-colors shrink-0"
            aria-label="Dismiss toast"
          >
            <X size={14} />
          </button>
        </div>
      ))}
    </div>
  );
};
