import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { User, Mail, ArrowRight } from 'lucide-react';
import { useAuthStore } from '../store/useAuthStore';
import { useToastStore } from '../store/useToastStore';
import { Button } from '../components/ui/Button';

export function DashboardEdit() {
  const { user, updateUser } = useAuthStore();
  const addToast = useToastStore((s) => s.add);
  const navigate = useNavigate();
  const [name, setName] = useState(user?.name || '');
  const [email, setEmail] = useState(user?.email || '');
  const [loading, setLoading] = useState(false);

  if (!user) {
    navigate('/login', { replace: true });
    return null;
  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    await new Promise((r) => setTimeout(r, 800));
    updateUser({ name, email });
    addToast('اطلاعات با موفقیت به‌روزرسانی شد.');
    setLoading(false);
    navigate('/dashboard');
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <Link to="/dashboard" className="inline-flex items-center gap-1 text-primary-600 dark:text-primary-400 text-sm mb-6 hover:underline">
        <ArrowRight className="w-4 h-4" /> بازگشت به پنل
      </Link>
      <motion.h1
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-2xl font-bold text-primary-800 dark:text-cream-100 mb-6"
      >
        ویرایش اطلاعات کاربری
      </motion.h1>
      <motion.form
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        onSubmit={handleSubmit}
        className="max-w-md rounded-2xl border border-primary-200 dark:border-primary-800 bg-white dark:bg-primary-900/50 p-6 space-y-4"
      >
        <div>
          <label className="block text-sm font-medium text-primary-700 dark:text-cream-300 mb-1">نام</label>
          <div className="relative">
            <User className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-primary-400" />
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full rounded-xl border border-primary-200 dark:border-primary-700 bg-white dark:bg-primary-800 pl-4 pr-10 py-3 text-primary-800 dark:text-cream-200 focus:outline-none focus:ring-2 focus:ring-primary-500"
              required
            />
          </div>
        </div>
        <div>
          <label className="block text-sm font-medium text-primary-700 dark:text-cream-300 mb-1">ایمیل</label>
          <div className="relative">
            <Mail className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-primary-400" />
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full rounded-xl border border-primary-200 dark:border-primary-700 bg-white dark:bg-primary-800 pl-4 pr-10 py-3 text-primary-800 dark:text-cream-200 focus:outline-none focus:ring-2 focus:ring-primary-500"
              required
            />
          </div>
        </div>
        <Button type="submit" variant="primary" loading={loading}>ذخیره تغییرات</Button>
      </motion.form>
    </div>
  );
}
