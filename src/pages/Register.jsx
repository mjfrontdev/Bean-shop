import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Mail, Lock, User, UserPlus } from 'lucide-react';
import { useAuthStore } from '../store/useAuthStore';
import { useToastStore } from '../store/useToastStore';
import { Button } from '../components/ui/Button';

export function Register() {
  const navigate = useNavigate();
  const login = useAuthStore((s) => s.login);
  const addToast = useToastStore((s) => s.add);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const validate = () => {
    const e = {};
    if (!name.trim()) e.name = 'نام را وارد کنید.';
    if (!email.trim()) e.email = 'ایمیل را وارد کنید.';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) e.email = 'فرمت ایمیل معتبر نیست.';
    if (!password) e.password = 'رمز عبور را وارد کنید.';
    else if (password.length < 6) e.password = 'رمز عبور حداقل ۶ کاراکتر باشد.';
    if (password !== confirmPassword) e.confirmPassword = 'رمز عبور و تکرار آن یکسان نیستند.';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1200));
    login({ name: name.trim(), email, id: Date.now() });
    addToast('ثبت‌نام با موفقیت انجام شد. به پنل کاربری منتقل می‌شوید.');
    setLoading(false);
    navigate('/dashboard');
  };

  return (
    <div className="min-h-[70vh] flex items-center justify-center px-4 py-12">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md"
      >
        <h1 className="text-2xl font-bold text-primary-800 dark:text-cream-100 mb-2 text-center">ثبت‌نام</h1>
        <p className="text-primary-600 dark:text-cream-400 text-center mb-8 text-sm">
          این صفحه دمو است و ثبت‌نام واقعی انجام نمی‌شود.
        </p>
        <form onSubmit={handleSubmit} className="rounded-2xl border border-primary-200 dark:border-primary-800 bg-white dark:bg-primary-900/50 p-6 space-y-4">
          <div>
            <label htmlFor="reg-name" className="block text-sm font-medium text-primary-700 dark:text-cream-300 mb-1">
              نام و نام خانوادگی
            </label>
            <div className="relative">
              <User className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-primary-400" />
              <input
                id="reg-name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="نام شما"
                className="w-full rounded-xl border border-primary-200 dark:border-primary-700 bg-white dark:bg-primary-800 pl-4 pr-10 py-3 text-primary-800 dark:text-cream-200 placeholder-primary-400 focus:outline-none focus:ring-2 focus:ring-primary-500"
              />
            </div>
            {errors.name && <p className="text-red-500 text-sm mt-1">{errors.name}</p>}
          </div>
          <div>
            <label htmlFor="reg-email" className="block text-sm font-medium text-primary-700 dark:text-cream-300 mb-1">
              ایمیل
            </label>
            <div className="relative">
              <Mail className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-primary-400" />
              <input
                id="reg-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="example@email.com"
                className="w-full rounded-xl border border-primary-200 dark:border-primary-700 bg-white dark:bg-primary-800 pl-4 pr-10 py-3 text-primary-800 dark:text-cream-200 placeholder-primary-400 focus:outline-none focus:ring-2 focus:ring-primary-500"
              />
            </div>
            {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email}</p>}
          </div>
          <div>
            <label htmlFor="reg-password" className="block text-sm font-medium text-primary-700 dark:text-cream-300 mb-1">
              رمز عبور
            </label>
            <div className="relative">
              <Lock className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-primary-400" />
              <input
                id="reg-password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="حداقل ۶ کاراکتر"
                className="w-full rounded-xl border border-primary-200 dark:border-primary-700 bg-white dark:bg-primary-800 pl-4 pr-10 py-3 text-primary-800 dark:text-cream-200 placeholder-primary-400 focus:outline-none focus:ring-2 focus:ring-primary-500"
              />
            </div>
            {errors.password && <p className="text-red-500 text-sm mt-1">{errors.password}</p>}
          </div>
          <div>
            <label htmlFor="reg-confirm" className="block text-sm font-medium text-primary-700 dark:text-cream-300 mb-1">
              تکرار رمز عبور
            </label>
            <div className="relative">
              <Lock className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-primary-400" />
              <input
                id="reg-confirm"
                type="password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="تکرار رمز عبور"
                className="w-full rounded-xl border border-primary-200 dark:border-primary-700 bg-white dark:bg-primary-800 pl-4 pr-10 py-3 text-primary-800 dark:text-cream-200 placeholder-primary-400 focus:outline-none focus:ring-2 focus:ring-primary-500"
              />
            </div>
            {errors.confirmPassword && <p className="text-red-500 text-sm mt-1">{errors.confirmPassword}</p>}
          </div>
          <Button type="submit" variant="primary" className="w-full" loading={loading}>
            <UserPlus className="w-4 h-4" /> ثبت‌نام
          </Button>
          <p className="text-center text-sm text-primary-600 dark:text-cream-400">
            قبلاً ثبت‌نام کرده‌اید؟{' '}
            <Link to="/login" className="text-primary-600 dark:text-primary-400 font-medium hover:underline">
              ورود
            </Link>
          </p>
        </form>
      </motion.div>
    </div>
  );
}
