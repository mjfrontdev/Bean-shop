import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ShoppingCart } from 'lucide-react';
import { formatPrice, formatWeight } from '../utils/format';
import { useCartStore } from '../store/useCartStore';
import { useToastStore } from '../store/useToastStore';
import { Button } from './ui/Button';

export function ProductCard({ product, index = 0 }) {
  const addItem = useCartStore((s) => s.addItem);
  const addToast = useToastStore((s) => s.add);
  const price = product.discount ? Math.round(product.price * (1 - product.discount / 100)) : product.price;

  const handleAddToCart = (e) => {
    e.preventDefault();
    addItem(product, 1);
    addToast(`«${product.name}» به سبد خرید اضافه شد.`);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05 }}
    >
      <Link
        to={`/products/${product.id}`}
        className="group block rounded-2xl border border-primary-200 dark:border-primary-800 overflow-hidden bg-white dark:bg-primary-900/50 hover:shadow-soft dark:hover:shadow-soft-dark hover:border-primary-300 dark:hover:border-primary-700 transition"
      >
        <div className="relative aspect-square overflow-hidden bg-primary-100 dark:bg-primary-800">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
          />
          {product.discount > 0 && (
            <span className="absolute top-2 right-2 rounded-full bg-red-500 text-white text-xs font-bold px-2 py-0.5">
              %{product.discount} تخفیف
            </span>
          )}
          {product.organic && (
            <span className="absolute top-2 left-2 rounded-full bg-primary-600 text-white text-xs font-medium px-2 py-0.5">
              ارگانیک
            </span>
          )}
        </div>
        <div className="p-4">
          <h3 className="font-semibold text-primary-800 dark:text-cream-100 mb-1 line-clamp-2 group-hover:text-primary-600 dark:group-hover:text-primary-400 transition">
            {product.name}
          </h3>
          <p className="text-sm text-primary-600 dark:text-cream-400 mb-2">
            {formatWeight(product.weight, product.unit)} — {product.origin}
          </p>
          <div className="flex items-center justify-between gap-2">
            <div>
              <span className="font-bold text-primary-700 dark:text-cream-100">{formatPrice(price)}</span>
              {product.discount > 0 && (
                <span className="text-xs text-primary-500 dark:text-cream-500 line-through mr-1">
                  {formatPrice(product.price)}
                </span>
              )}
            </div>
            <Button
              variant="primary"
              className="shrink-0 py-2 px-3 text-sm"
              onClick={handleAddToCart}
            >
              <ShoppingCart className="w-4 h-4" />
              افزودن
            </Button>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
