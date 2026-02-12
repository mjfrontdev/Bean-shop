import { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Send, MessageCircle } from 'lucide-react';
import { useToastStore } from '../store/useToastStore';
import { Button } from '../components/ui/Button';

export function Contact() {
  const addToast = useToastStore((s) => s.add);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});

  const validate = () => {
    const e = {};
    if (!name.trim()) e.name = 'نام را وارد کنید.';
    if (!email.trim()) e.email = 'ایمیل را وارد کنید.';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) e.email = 'فرمت ایمیل معتبر نیست.';
    if (!message.trim()) e.message = 'پیام را وارد کنید.';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1000));
    addToast('پیام شما با موفقیت ارسال شد. (دمو)');
    setName('');
    setEmail('');
    setMessage('');
    setErrors({});
    setLoading(false);
  };

  return (
    <div className="container mx-auto px-4 py-12">
      <motion.h1
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-3xl font-bold text-primary-800 dark:text-cream-100 mb-8"
      >
        تماس با ما
      </motion.h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="space-y-6"
        >
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-xl bg-primary-100 dark:bg-primary-800 flex items-center justify-center shrink-0">
              <Phone className="w-6 h-6 text-primary-600 dark:text-primary-400" />
            </div>
            <div>
              <h3 className="font-bold text-primary-800 dark:text-cream-100">تلفن</h3>
              <p className="text-primary-600 dark:text-cream-400">۰۲۱-۱۲۳۴۵۶۷۸</p>
            </div>
          </div>
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-xl bg-primary-100 dark:bg-primary-800 flex items-center justify-center shrink-0">
              <Mail className="w-6 h-6 text-primary-600 dark:text-primary-400" />
            </div>
            <div>
              <h3 className="font-bold text-primary-800 dark:text-cream-100">ایمیل</h3>
              <p className="text-primary-600 dark:text-cream-400">info@bean-shop.ir</p>
            </div>
          </div>
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-xl bg-primary-100 dark:bg-primary-800 flex items-center justify-center shrink-0">
              <MapPin className="w-6 h-6 text-primary-600 dark:text-primary-400" />
            </div>
            <div>
              <h3 className="font-bold text-primary-800 dark:text-cream-100">آدرس</h3>
              <p className="text-primary-600 dark:text-cream-400">تهران، خیابان نمونه، پلاک ۱</p>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.1 }}
          className="lg:col-span-2"
        >
          <div className="rounded-2xl border border-primary-200 dark:border-primary-800 bg-white dark:bg-primary-900/50 p-6">
            <h2 className="font-bold text-primary-800 dark:text-cream-100 mb-4 flex items-center gap-2">
              <MessageCircle className="w-5 h-5" /> ارسال پیام
            </h2>
            <p className="text-sm text-primary-500 dark:text-cream-500 mb-6">
              این فرم در نسخه دمو فقط نمایشی است و پیام واقعی ارسال نمی‌شود.
            </p>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label htmlFor="contact-name" className="block text-sm font-medium text-primary-700 dark:text-cream-300 mb-1">
                  نام
                </label>
                <input
                  id="contact-name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full rounded-xl border border-primary-200 dark:border-primary-700 bg-white dark:bg-primary-800 px-4 py-3 text-primary-800 dark:text-cream-200 focus:outline-none focus:ring-2 focus:ring-primary-500"
                  placeholder="نام شما"
                />
                {errors.name && <p className="text-red-500 text-sm mt-1">{errors.name}</p>}
              </div>
              <div>
                <label htmlFor="contact-email" className="block text-sm font-medium text-primary-700 dark:text-cream-300 mb-1">
                  ایمیل
                </label>
                <input
                  id="contact-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full rounded-xl border border-primary-200 dark:border-primary-700 bg-white dark:bg-primary-800 px-4 py-3 text-primary-800 dark:text-cream-200 focus:outline-none focus:ring-2 focus:ring-primary-500"
                  placeholder="example@email.com"
                />
                {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email}</p>}
              </div>
              <div>
                <label htmlFor="contact-message" className="block text-sm font-medium text-primary-700 dark:text-cream-300 mb-1">
                  پیام
                </label>
                <textarea
                  id="contact-message"
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  rows={4}
                  className="w-full rounded-xl border border-primary-200 dark:border-primary-700 bg-white dark:bg-primary-800 px-4 py-3 text-primary-800 dark:text-cream-200 focus:outline-none focus:ring-2 focus:ring-primary-500 resize-none"
                  placeholder="متن پیام شما..."
                />
                {errors.message && <p className="text-red-500 text-sm mt-1">{errors.message}</p>}
              </div>
              <Button type="submit" variant="primary" loading={loading}>
                <Send className="w-4 h-4" /> ارسال پیام
              </Button>
            </form>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
