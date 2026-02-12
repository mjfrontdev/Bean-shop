import { useRegisterSW } from 'virtual:pwa-register/react';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { RefreshCw, X } from 'lucide-react';
import { Button } from './ui/Button';

export function PwaReloadPrompt() {
  const {
    needRefresh: [needRefresh, setNeedRefresh],
    updateServiceWorker,
  } = useRegisterSW({
    onRegisteredSW(scriptUrl, registration) {
      console.log('SW registered:', registration);
    },
    onRegisterError(error) {
      console.log('SW registration error:', error);
    },
  });

  const [dismissed, setDismissed] = useState(false);
  const close = () => {
    setDismissed(true);
    setNeedRefresh(false);
  };

  return (
    <AnimatePresence>
      {needRefresh && !dismissed && (
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 50 }}
          className="fixed bottom-20 left-4 right-4 z-[90] sm:left-auto sm:right-6 sm:max-w-sm"
        >
          <div className="rounded-2xl bg-primary-800 dark:bg-primary-900 text-white shadow-lg border border-primary-700 p-4 flex flex-col gap-3">
            <p className="text-sm">نسخه جدیدی از سایت موجود است. برای دریافت به‌روزرسانی، صفحه را رفرش کنید.</p>
            <div className="flex gap-2">
              <Button
                variant="secondary"
                className="!bg-white !text-primary-800 flex-1 gap-2"
                onClick={() => updateServiceWorker(true)}
              >
                <RefreshCw className="w-4 h-4" /> به‌روزرسانی
              </Button>
              <button
                type="button"
                onClick={close}
                className="p-2 rounded-lg hover:bg-white/10"
                aria-label="بستن"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
