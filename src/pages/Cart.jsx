import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Trash2, Plus, Minus, ShoppingBag } from 'lucide-react';
import { useCartStore } from '../store/useCartStore';
import { formatPrice } from '../utils/format';
import { Button } from '../components/ui/Button';

export function Cart() {
  const { items, removeItem, updateQuantity, getTotal, clearCart } = useCartStore();
  const total = getTotal();

  if (items.length === 0) {
    return (
      <div className="container mx-auto px-4 py-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-md mx-auto text-center"
        >
          <div className="w-24 h-24 rounded-full bg-primary-100 dark:bg-primary-800 flex items-center justify-center mx-auto mb-6">
            <ShoppingBag className="w-12 h-12 text-primary-500" />
          </div>
          <h2 className="text-xl font-bold text-primary-800 dark:text-cream-100 mb-2">سبد خرید شما خالی است</h2>
          <p className="text-primary-600 dark:text-cream-400 mb-6">
            می‌توانید از بخش محصولات، لوبیاهای مورد نظر را به سبد اضافه کنید.
          </p>
          <Link to="/products">
            <Button variant="primary">مشاهده محصولات</Button>
          </Link>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <motion.h1
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-2xl font-bold text-primary-800 dark:text-cream-100 mb-6"
      >
        سبد خرید
      </motion.h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-4">
          {items.map((item, i) => {
            const price = item.discount ? Math.round(item.price * (1 - item.discount / 100)) : item.price;
            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.05 }}
                className="flex gap-4 rounded-2xl border border-primary-200 dark:border-primary-800 bg-white dark:bg-primary-900/50 p-4"
              >
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-24 h-24 rounded-xl object-cover shrink-0"
                />
                <div className="flex-1 min-w-0">
                  <Link to={`/products/${item.id}`} className="font-semibold text-primary-800 dark:text-cream-100 hover:text-primary-600 dark:hover:text-primary-400 line-clamp-2">
                    {item.name}
                  </Link>
                  <p className="text-sm text-primary-600 dark:text-cream-400 mt-1">
                    {formatPrice(price)} × {item.quantity}
                  </p>
                  <div className="flex items-center gap-2 mt-2">
                    <div className="flex items-center rounded-lg border border-primary-200 dark:border-primary-700 overflow-hidden">
                      <button
                        type="button"
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        className="p-1.5 hover:bg-primary-100 dark:hover:bg-primary-800"
                      >
                        <Minus className="w-4 h-4" />
                      </button>
                      <span className="w-8 text-center text-sm font-medium">{item.quantity}</span>
                      <button
                        type="button"
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        className="p-1.5 hover:bg-primary-100 dark:hover:bg-primary-800"
                      >
                        <Plus className="w-4 h-4" />
                      </button>
                    </div>
                    <button
                      type="button"
                      onClick={() => removeItem(item.id)}
                      className="p-1.5 text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg"
                      aria-label="حذف"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
                <div className="text-left shrink-0">
                  <p className="font-bold text-primary-700 dark:text-cream-100">
                    {formatPrice(price * item.quantity)}
                  </p>
                </div>
              </motion.div>
            );
          })}
          <div className="flex justify-end">
            <Button variant="ghost" onClick={clearCart} className="text-red-600 dark:text-red-400">
              خالی کردن سبد
            </Button>
          </div>
        </div>

        <div>
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="rounded-2xl border border-primary-200 dark:border-primary-800 bg-cream-50 dark:bg-primary-900/50 p-6 sticky top-24"
          >
            <h2 className="font-bold text-primary-800 dark:text-cream-100 mb-4">خلاصه سفارش</h2>
            <div className="flex justify-between text-primary-700 dark:text-cream-300 mb-2">
              <span>جمع اقلام ({items.reduce((s, i) => s + i.quantity, 0)} عدد)</span>
              <span>{formatPrice(total)}</span>
            </div>
            <div className="border-t border-primary-200 dark:border-primary-700 pt-4 mt-4">
              <div className="flex justify-between font-bold text-lg text-primary-800 dark:text-cream-100 mb-4">
                <span>مبلغ قابل پرداخت</span>
                <span>{formatPrice(total)}</span>
              </div>
              <Link to="/dashboard" className="block">
                <Button variant="primary" className="w-full">ادامه فرآیند خرید</Button>
              </Link>
              <p className="text-xs text-primary-500 dark:text-cream-500 mt-2 text-center">
                این دکمه در نسخه دمو نمایشی است و به درگاه پرداخت متصل نیست.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
