import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { User, Package, MapPin, LogOut, Edit2 } from 'lucide-react';
import { useAuthStore } from '../store/useAuthStore';
import { useToastStore } from '../store/useToastStore';
import { Button } from '../components/ui/Button';

const fakeOrders = [
  { id: 1001, date: '۱۴۰۳/۱۱/۱۵', total: 350000, status: 'delivered', statusLabel: 'تحویل شده' },
  { id: 1002, date: '۱۴۰۳/۱۱/۲۰', total: 520000, status: 'shipping', statusLabel: 'در حال ارسال' },
  { id: 1003, date: '۱۴۰۳/۱۱/۲۵', total: 185000, status: 'processing', statusLabel: 'در حال پردازش' },
];

const fakeAddresses = [
  { id: 1, title: 'منزل', address: 'تهران، خیابان ولیعصر، پلاک ۱۲۳' },
  { id: 2, title: 'محل کار', address: 'تهران، میدان ونک، برج اداری' },
];

export function Dashboard() {
  const { user, logout } = useAuthStore();
  const addToast = useToastStore((s) => s.add);
  const navigate = useNavigate();

  if (!user) {
    navigate('/login', { replace: true });
    return null;
  }

  const handleLogout = () => {
    logout();
    addToast('از حساب کاربری خارج شدید.');
    navigate('/');
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <motion.h1
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-2xl font-bold text-primary-800 dark:text-cream-100 mb-6"
      >
        پنل کاربری
      </motion.h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* کارت کاربر */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="rounded-2xl border border-primary-200 dark:border-primary-800 bg-white dark:bg-primary-900/50 p-6"
        >
          <div className="flex items-center gap-4 mb-4">
            <div className="w-14 h-14 rounded-full bg-primary-100 dark:bg-primary-800 flex items-center justify-center">
              <User className="w-7 h-7 text-primary-600 dark:text-primary-400" />
            </div>
            <div>
              <h2 className="font-bold text-primary-800 dark:text-cream-100 text-lg">{user.name}</h2>
              <p className="text-sm text-primary-600 dark:text-cream-400">{user.email}</p>
            </div>
          </div>
          <Link to="/dashboard/edit">
            <Button variant="outline" className="w-full gap-2">
              <Edit2 className="w-4 h-4" /> ویرایش اطلاعات
            </Button>
          </Link>
          <Button variant="ghost" className="w-full mt-2 gap-2 text-red-600 dark:text-red-400" onClick={handleLogout}>
            <LogOut className="w-4 h-4" /> خروج از حساب
          </Button>
        </motion.div>

        {/* سفارش‌ها */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="lg:col-span-2 rounded-2xl border border-primary-200 dark:border-primary-800 bg-white dark:bg-primary-900/50 p-6"
        >
          <h2 className="font-bold text-primary-800 dark:text-cream-100 mb-4 flex items-center gap-2">
            <Package className="w-5 h-5" /> سفارش‌های من
          </h2>
          <p className="text-sm text-primary-500 dark:text-cream-500 mb-4">نمونه داده‌های نمایشی (فیک)</p>
          <ul className="space-y-3">
            {fakeOrders.map((order) => (
              <li
                key={order.id}
                className="flex flex-wrap items-center justify-between gap-2 py-3 border-b border-primary-100 dark:border-primary-800 last:border-0"
              >
                <span className="text-primary-700 dark:text-cream-300">سفارش #{order.id}</span>
                <span className="text-primary-600 dark:text-cream-400 text-sm">{order.date}</span>
                <span className="font-medium text-primary-800 dark:text-cream-200">
                  {order.total.toLocaleString('fa-IR')} تومان
                </span>
                <span
                  className={`rounded-full px-3 py-0.5 text-xs font-medium ${
                    order.status === 'delivered'
                      ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400'
                      : order.status === 'shipping'
                      ? 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400'
                      : 'bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400'
                  }`}
                >
                  {order.statusLabel}
                </span>
              </li>
            ))}
          </ul>
        </motion.div>

        {/* آدرس‌ها */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="lg:col-span-3 rounded-2xl border border-primary-200 dark:border-primary-800 bg-white dark:bg-primary-900/50 p-6"
        >
          <h2 className="font-bold text-primary-800 dark:text-cream-100 mb-4 flex items-center gap-2">
            <MapPin className="w-5 h-5" /> آدرس‌های من
          </h2>
          <p className="text-sm text-primary-500 dark:text-cream-500 mb-4">نمونه داده‌های نمایشی (فیک)</p>
          <div className="grid sm:grid-cols-2 gap-4">
            {fakeAddresses.map((addr) => (
              <div
                key={addr.id}
                className="rounded-xl border border-primary-200 dark:border-primary-700 p-4"
              >
                <p className="font-medium text-primary-800 dark:text-cream-200">{addr.title}</p>
                <p className="text-sm text-primary-600 dark:text-cream-400 mt-1">{addr.address}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
