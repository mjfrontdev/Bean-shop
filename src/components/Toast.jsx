import { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle, AlertCircle, X } from 'lucide-react';
import { useToastStore } from '../store/useToastStore';

const icons = {
  success: CheckCircle,
  error: AlertCircle,
  info: AlertCircle,
};

export function Toast() {
  const { toasts, remove } = useToastStore();
  return (
    <div className="fixed bottom-4 left-4 right-4 z-[100] flex flex-col gap-2 pointer-events-none sm:left-auto sm:right-6 sm:max-w-sm">
      <AnimatePresence>
        {toasts.map((t) => (
          <motion.div
            key={t.id}
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10 }}
            className="pointer-events-auto flex items-center gap-3 rounded-xl bg-white dark:bg-primary-900 shadow-soft dark:shadow-soft-dark border border-primary-200 dark:border-primary-800 p-3"
          >
            {icons[t.type] && (() => {
              const Icon = icons[t.type];
              return (
                <Icon
                  className={`w-5 h-5 shrink-0 ${
                    t.type === 'success' ? 'text-green-500' : t.type === 'error' ? 'text-red-500' : 'text-primary-500'
                  }`}
                />
              );
            })()}
            <p className="flex-1 text-sm text-primary-800 dark:text-cream-200 font-vazir">{t.message}</p>
            <button
              type="button"
              onClick={() => remove(t.id)}
              className="p-1 rounded-lg hover:bg-primary-100 dark:hover:bg-primary-800 text-primary-600 dark:text-cream-400"
              aria-label="بستن"
            >
              <X className="w-4 h-4" />
            </button>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}
