import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ShoppingCart, Minus, Plus, Truck, Leaf } from 'lucide-react';
import { products } from '../data/products';
import { formatPrice, formatWeight } from '../utils/format';
import { useCartStore } from '../store/useCartStore';
import { useToastStore } from '../store/useToastStore';
import { Button } from '../components/ui/Button';

export function ProductDetail() {
  const { id } = useParams();
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState('desc');
  const [imageIndex, setImageIndex] = useState(0);
  const addItem = useCartStore((s) => s.addItem);
  const addToast = useToastStore((s) => s.add);

  const product = products.find((p) => p.id === Number(id));
  if (!product) {
    return (
      <div className="container mx-auto px-4 py-16 text-center">
        <p className="text-primary-600 dark:text-cream-400 text-lg">محصول یافت نشد.</p>
        <Link to="/products" className="text-primary-600 dark:text-primary-400 mt-2 inline-block">بازگشت به لیست محصولات</Link>
      </div>
    );
  }

  const price = product.discount ? Math.round(product.price * (1 - product.discount / 100)) : product.price;
  const images = product.images && product.images.length ? product.images : [product.image];

  const handleAddToCart = () => {
    addItem(product, quantity);
    addToast(`«${product.name}» به سبد خرید اضافه شد.`);
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="grid grid-cols-1 lg:grid-cols-2 gap-8"
      >
        {/* گالری */}
        <div className="space-y-3">
          <div className="aspect-square rounded-2xl overflow-hidden bg-primary-100 dark:bg-primary-800 border border-primary-200 dark:border-primary-700">
            <img
              src={images[imageIndex]}
              alt={product.name}
              className="w-full h-full object-cover"
            />
          </div>
          {images.length > 1 && (
            <div className="flex gap-2 overflow-x-auto">
              {images.map((img, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => setImageIndex(i)}
                  className={`shrink-0 w-20 h-20 rounded-xl overflow-hidden border-2 transition ${i === imageIndex ? 'border-primary-600' : 'border-transparent opacity-70 hover:opacity-100'}`}
                >
                  <img src={img} alt="" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* اطلاعات */}
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-primary-800 dark:text-cream-100 mb-2">
            {product.name}
          </h1>
          <div className="flex flex-wrap gap-2 mb-4">
            {product.organic && (
              <span className="inline-flex items-center gap-1 rounded-full bg-primary-600 text-white text-sm px-3 py-1">
                <Leaf className="w-4 h-4" /> ارگانیک
              </span>
            )}
            <span className="text-primary-600 dark:text-cream-400">
              محل کشت: {product.origin}
            </span>
            <span className="text-primary-600 dark:text-cream-400">
              {formatWeight(product.weight, product.unit)}
            </span>
          </div>
          <div className="flex items-baseline gap-2 mb-6">
            <span className="text-2xl font-bold text-primary-700 dark:text-cream-100">
              {formatPrice(price)}
            </span>
            {product.discount > 0 && (
              <span className="text-lg text-primary-500 dark:text-cream-500 line-through">
                {formatPrice(product.price)}
              </span>
            )}
          </div>

          <div className="flex items-center gap-4 mb-6">
            <span className="text-primary-700 dark:text-cream-300">تعداد:</span>
            <div className="flex items-center rounded-xl border border-primary-200 dark:border-primary-700 overflow-hidden">
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                className="p-3 hover:bg-primary-100 dark:hover:bg-primary-800 text-primary-700 dark:text-cream-300"
              >
                <Minus className="w-4 h-4" />
              </button>
              <span className="w-12 text-center font-medium text-primary-800 dark:text-cream-200">{quantity}</span>
              <button
                type="button"
                onClick={() => setQuantity((q) => q + 1)}
                className="p-3 hover:bg-primary-100 dark:hover:bg-primary-800 text-primary-700 dark:text-cream-300"
              >
                <Plus className="w-4 h-4" />
              </button>
            </div>
          </div>

          <Button
            variant="primary"
            className="w-full md:w-auto gap-2 py-3 px-6"
            onClick={handleAddToCart}
          >
            <ShoppingCart className="w-5 h-5" /> افزودن به سبد خرید
          </Button>

          <div className="mt-6 p-4 rounded-xl bg-cream-100 dark:bg-primary-800/50 border border-primary-200 dark:border-primary-700 flex items-center gap-2 text-primary-700 dark:text-cream-300 text-sm">
            <Truck className="w-5 h-5 shrink-0" />
            ارسال به سراسر کشور — امکان پرداخت در محل
          </div>
        </div>
      </motion.div>

      {/* تب توضیحات و مشخصات */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
        className="mt-12 border-t border-primary-200 dark:border-primary-800 pt-8"
      >
        <div className="flex gap-4 border-b border-primary-200 dark:border-primary-800 mb-6">
          <button
            type="button"
            onClick={() => setActiveTab('desc')}
            className={`pb-3 px-1 font-medium border-b-2 -mb-px transition ${activeTab === 'desc' ? 'border-primary-600 text-primary-600 dark:text-primary-400' : 'border-transparent text-primary-600 dark:text-cream-400 hover:text-primary-800 dark:hover:text-cream-200'}`}
          >
            توضیحات
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('specs')}
            className={`pb-3 px-1 font-medium border-b-2 -mb-px transition ${activeTab === 'specs' ? 'border-primary-600 text-primary-600 dark:text-primary-400' : 'border-transparent text-primary-600 dark:text-cream-400 hover:text-primary-800 dark:hover:text-cream-200'}`}
          >
            مشخصات فنی
          </button>
        </div>
        {activeTab === 'desc' && (
          <p className="text-primary-700 dark:text-cream-300 leading-relaxed max-w-2xl">
            {product.description}
          </p>
        )}
        {activeTab === 'specs' && product.specs && (
          <dl className="max-w-md space-y-2">
            {Object.entries(product.specs).map(([key, value]) => (
              <div key={key} className="flex justify-between py-2 border-b border-primary-100 dark:border-primary-800">
                <dt className="text-primary-600 dark:text-cream-400">{key}</dt>
                <dd className="text-primary-800 dark:text-cream-200 font-medium">{value}</dd>
              </div>
            ))}
          </dl>
        )}
      </motion.div>
    </div>
  );
}
