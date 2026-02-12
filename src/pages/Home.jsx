import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, Send } from 'lucide-react';
import { categories } from '../data/categories';
import { products } from '../data/products';
import { ProductCard } from '../components/ProductCard';
import { Button } from '../components/ui/Button';
import { formatPrice } from '../utils/format';

const featuredProducts = products.filter((p) => p.featured);
const bestSellers = products.filter((p) => p.bestSeller);
const discountProducts = products.filter((p) => p.discount > 0);

export function Home() {
  const [slideIndex, setSlideIndex] = useState(0);
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterSent, setNewsletterSent] = useState(false);

  useEffect(() => {
    const t = setInterval(() => setSlideIndex((i) => (i + 1) % featuredProducts.length), 4000);
    return () => clearInterval(t);
  }, []);

  const handleNewsletter = (e) => {
    e.preventDefault();
    if (newsletterEmail.trim()) {
      setNewsletterSent(true);
      setNewsletterEmail('');
    }
  };

  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-b from-primary-800 to-primary-950 dark:from-primary-900 dark:to-primary-950 text-white">
        <div className="absolute inset-0 opacity-20">
          <img
            src="https://images.unsplash.com/photo-1540420773420-3366772f4994?w=1920&q=80"
            alt=""
            className="w-full h-full object-cover"
          />
        </div>
        <div className="container mx-auto px-4 py-20 md:py-28 relative">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-2xl"
          >
            <h1 className="text-4xl md:text-5xl font-bold mb-4 leading-tight">
              فروشگاه آنلاین تخصصی لوبیا
            </h1>
            <p className="text-cream-200 text-lg mb-8">
              لوبیا تازه، ارگانیک و با کیفیت از مزارع ایران. سلامت و رضایت شما هدف ماست.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link to="/products">
                <Button variant="secondary" className="!bg-white !text-primary-800 hover:!bg-cream-100">
                  مشاهده محصولات
                </Button>
              </Link>
              <Link to="/products?category=organic">
                <Button variant="outline" className="!border-cream-300 !text-white hover:!bg-white/10">
                  لوبیا ارگانیک
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* دسته‌بندی */}
      <section className="container mx-auto px-4 py-12">
        <h2 className="text-2xl font-bold text-primary-800 dark:text-cream-100 mb-6">دسته‌بندی محصولات</h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7 gap-4">
          {categories.map((cat, i) => (
            <motion.div
              key={cat.id}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.05 }}
            >
              <Link
                to={`/products?category=${cat.slug}`}
                className="block rounded-2xl overflow-hidden border border-primary-200 dark:border-primary-800 bg-white dark:bg-primary-900/50 hover:shadow-soft dark:hover:shadow-soft-dark hover:border-primary-400 dark:hover:border-primary-600 transition group"
              >
                <div className="aspect-square overflow-hidden">
                  <img
                    src={cat.image}
                    alt={cat.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
                  />
                </div>
                <p className="p-3 text-center font-medium text-primary-800 dark:text-cream-200 text-sm">
                  {cat.name}
                </p>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>

      {/* محصولات ویژه - اسلایدر */}
      <section className="bg-cream-100 dark:bg-primary-900/30 py-12">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-primary-800 dark:text-cream-100">محصولات ویژه</h2>
            <Link
              to="/products?featured=1"
              className="flex items-center gap-1 text-primary-600 dark:text-primary-400 font-medium text-sm hover:underline"
            >
              مشاهده همه <ArrowLeft className="w-4 h-4" />
            </Link>
          </div>
          <div className="relative overflow-hidden rounded-2xl bg-white dark:bg-primary-900/50 border border-primary-200 dark:border-primary-800 p-4">
            <div className="flex gap-4 overflow-x-auto pb-2 scroll-smooth snap-x snap-mandatory" style={{ scrollbarWidth: 'none' }}>
              {featuredProducts.map((p, i) => (
                <div key={p.id} className="w-64 shrink-0 snap-center">
                  <ProductCard product={p} index={i} />
                </div>
              ))}
            </div>
            <div className="flex justify-center gap-2 mt-4">
              {featuredProducts.map((_, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => setSlideIndex(i)}
                  className={`w-2 h-2 rounded-full transition ${i === slideIndex ? 'bg-primary-600 w-6' : 'bg-primary-300 dark:bg-primary-700'}`}
                  aria-label={`اسلاید ${i + 1}`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* پرفروش‌ها */}
      <section className="container mx-auto px-4 py-12">
        <h2 className="text-2xl font-bold text-primary-800 dark:text-cream-100 mb-6">پرفروش‌ها</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {bestSellers.slice(0, 4).map((p, i) => (
            <ProductCard key={p.id} product={p} index={i} />
          ))}
        </div>
        <div className="text-center mt-8">
          <Link to="/products?sort=best">
            <Button variant="outline">مشاهده همه پرفروش‌ها</Button>
          </Link>
        </div>
      </section>

      {/* تخفیف‌ها */}
      {discountProducts.length > 0 && (
        <section className="bg-primary-800 dark:bg-primary-900 text-white py-12">
          <div className="container mx-auto px-4">
            <h2 className="text-2xl font-bold mb-6">تخفیف‌های هفته</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {discountProducts.slice(0, 3).map((p, i) => {
                const price = Math.round(p.price * (1 - p.discount / 100));
                return (
                  <motion.div
                    key={p.id}
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.1 }}
                    className="flex gap-4 rounded-2xl bg-white/10 dark:bg-white/5 p-4 border border-white/20"
                  >
                    <img
                      src={p.image}
                      alt={p.name}
                      className="w-24 h-24 rounded-xl object-cover shrink-0"
                    />
                    <div className="flex-1 min-w-0">
                      <h3 className="font-semibold line-clamp-1">{p.name}</h3>
                      <p className="text-cream-200 text-sm mt-1">
                        {formatPrice(price)} <span className="line-through text-cream-400">{formatPrice(p.price)}</span>
                      </p>
                      <Link to={`/products/${p.id}`} className="inline-block mt-2 text-primary-200 hover:text-white text-sm font-medium">
                        مشاهده و خرید
                      </Link>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* بنر تبلیغاتی */}
      <section className="container mx-auto px-4 py-12">
        <Link
          to="/products?category=organic"
          className="block rounded-2xl overflow-hidden border border-primary-200 dark:border-primary-800 bg-primary-100 dark:bg-primary-900/50 hover:shadow-soft dark:hover:shadow-soft-dark transition"
        >
          <div className="grid md:grid-cols-2 gap-0">
            <div className="p-8 md:p-12 flex flex-col justify-center">
              <h2 className="text-2xl md:text-3xl font-bold text-primary-800 dark:text-cream-100 mb-2">
                لوبیا ارگانیک، برای زندگی سالم‌تر
              </h2>
              <p className="text-primary-600 dark:text-cream-400 mb-4">
                بدون سم و کود شیمیایی. کشت طبیعی با گواهی معتبر.
              </p>
              <span className="text-primary-600 dark:text-primary-400 font-medium">همین حالا ببینید ←</span>
            </div>
            <div className="aspect-[4/3] md:aspect-auto min-h-[200px]">
              <img
                src="https://images.unsplash.com/photo-1466692476868-aef1dfb1e735?w=800&h=500&fit=crop"
                alt="لوبیا ارگانیک"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </Link>
      </section>

      {/* Newsletter */}
      <section className="bg-primary-800 dark:bg-primary-900 text-white py-12">
        <div className="container mx-auto px-4 text-center max-w-xl mx-auto">
          <h2 className="text-2xl font-bold mb-2">عضویت در خبرنامه</h2>
          <p className="text-cream-200 mb-6">از تخفیف‌ها و محصولات جدید باخبر شوید.</p>
          {newsletterSent ? (
            <p className="text-primary-200">با تشکر! ایمیل شما ثبت شد.</p>
          ) : (
            <form onSubmit={handleNewsletter} className="flex flex-col sm:flex-row gap-2 max-w-md mx-auto">
              <input
                type="email"
                value={newsletterEmail}
                onChange={(e) => setNewsletterEmail(e.target.value)}
                placeholder="ایمیل شما"
                className="flex-1 rounded-xl px-4 py-3 bg-white/10 border border-white/20 text-white placeholder-cream-400 focus:outline-none focus:ring-2 focus:ring-primary-400"
                required
              />
              <Button type="submit" variant="secondary" className="!bg-primary-500 hover:!bg-primary-600">
                <Send className="w-4 h-4" /> ارسال
              </Button>
            </form>
          )}
        </div>
      </section>
    </div>
  );
}
