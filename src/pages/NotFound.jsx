import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Home, Search } from 'lucide-react';
import { Button } from '../components/ui/Button';

export function NotFound() {
  return (
    <div className="min-h-[70vh] flex items-center justify-center px-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center max-w-md"
      >
        <p className="text-8xl font-bold text-primary-200 dark:text-primary-800 mb-4">۴۰۴</p>
        <h1 className="text-2xl font-bold text-primary-800 dark:text-cream-100 mb-2">صفحه پیدا نشد</h1>
        <p className="text-primary-600 dark:text-cream-400 mb-8">
          صفحه‌ای که به دنبال آن هستید وجود ندارد یا منتقل شده است.
        </p>
        <div className="flex flex-wrap justify-center gap-3">
          <Link to="/">
            <Button variant="primary" className="gap-2">
              <Home className="w-4 h-4" /> بازگشت به خانه
            </Button>
          </Link>
          <Link to="/products">
            <Button variant="outline" className="gap-2">
              <Search className="w-4 h-4" /> مشاهده محصولات
            </Button>
          </Link>
        </div>
      </motion.div>
    </div>
  );
}
