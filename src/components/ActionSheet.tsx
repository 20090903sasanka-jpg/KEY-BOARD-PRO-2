import React, { useEffect } from 'react';
import { X } from 'lucide-react';

interface ActionSheetProps {
  open: boolean;
  title: string;
  subtitle?: string;
  onClose: () => void;
  children: React.ReactNode;
}

export const ActionSheet: React.FC<ActionSheetProps> = ({
  open,
  title,
  subtitle,
  onClose,
  children,
}) => {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-label={title}
    >
      <div
        onClick={onClose}
        className="absolute inset-0 bg-black/55 backdrop-blur-sm"
      />
      <div className="relative w-full sm:max-w-md rounded-t-[28px] sm:rounded-[28px] bg-white/92 dark:bg-[#141021]/92 glass-panel border border-purple-950/10 dark:border-white/15 p-5 sm:p-6 shadow-2xl animate-sheet-up">
        <div
          aria-hidden="true"
          className="mx-auto mb-3 h-1.5 w-10 rounded-full bg-purple-950/15 dark:bg-white/20 sm:hidden"
        />
        <div className="flex items-start justify-between gap-4 mb-5">
          <div>
            <h2 className="font-display text-lg font-bold text-[#140F23] dark:text-white">
              {title}
            </h2>
            {subtitle && (
              <p className="mt-0.5 text-sm text-[#5C5470] dark:text-purple-100/65">
                {subtitle}
              </p>
            )}
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close dialog"
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-purple-950/5 dark:bg-white/10 text-[#3B334F] dark:text-purple-100 hover:bg-purple-950/10 dark:hover:bg-white/15 transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
        {children}
      </div>
    </div>
  );
};
