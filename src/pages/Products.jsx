import { useState, useMemo, useEffect, useRef } from 'react';
import { useSearchParams } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, SlidersHorizontal, ChevronDown } from 'lucide-react';
import { products } from '../data/products';
import { categories } from '../data/categories';
import { ProductCard } from '../components/ProductCard';
import { ProductCardSkeleton } from '../components/ui/Skeleton';

const PER_PAGE = 8;
const sortOptions = [
  { value: 'newest', label: 'جدیدترین' },
  { value: 'best', label: 'پرفروش‌ها' },
  { value: 'price-asc', label: 'ارزان‌ترین' },
  { value: 'price-desc', label: 'گران‌ترین' },
  { value: 'discount', label: 'بیشترین تخفیف' },
];

export function Products() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [search, setSearch] = useState(searchParams.get('q') || '');
  const [category, setCategory] = useState(searchParams.get('category') || '');
  const [sort, setSort] = useState(searchParams.get('sort') || 'newest');
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [sortOpen, setSortOpen] = useState(false);
  const sortRef = useRef(null);

  const featuredParam = searchParams.get('featured') === '1';

  useEffect(() => {
    const t = setTimeout(() => {
      const params = {};
      if (search) params.q = search;
      if (category) params.category = category;
      if (sort && sort !== 'newest') params.sort = sort;
      if (featuredParam) params.featured = '1';
      setSearchParams(params, { replace: true });
    }, 300);
    return () => clearTimeout(t);
  }, [search, category, sort, featuredParam]);

  useEffect(() => {
    function handleClick(e) {
      if (sortRef.current && !sortRef.current.contains(e.target)) setSortOpen(false);
    }
    document.addEventListener('click', handleClick);
    return () => document.removeEventListener('click', handleClick);
  }, []);

  const filtered = useMemo(() => {
    let list = [...products];
    if (search.trim()) {
      const q = search.trim().toLowerCase();
      list = list.filter((p) => p.name.toLowerCase().includes(q) || p.origin.toLowerCase().includes(q));
    }
    if (category) list = list.filter((p) => p.categoryId === category);
    if (featuredParam) list = list.filter((p) => p.featured);
    if (sort === 'best') list = list.filter((p) => p.bestSeller);
    if (sort === 'price-asc') list.sort((a, b) => a.price - b.price);
    else if (sort === 'price-desc') list.sort((a, b) => b.price - a.price);
    else if (sort === 'discount') list.sort((a, b) => (b.discount || 0) - (a.discount || 0));
    return list;
  }, [search, category, sort, featuredParam]);

  const totalPages = Math.ceil(filtered.length / PER_PAGE);
  const paginated = useMemo(() => {
    const start = (page - 1) * PER_PAGE;
    return filtered.slice(start, start + PER_PAGE);
  }, [filtered, page]);

  useEffect(() => setPage(1), [search, category, sort]);
  useEffect(() => {
    setLoading(true);
    const t = setTimeout(() => setLoading(false), 400);
    return () => clearTimeout(t);
  }, [search, category, sort, page]);

  return (
    <div className="container mx-auto px-4 py-8">
      <motion.h1
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-2xl md:text-3xl font-bold text-primary-800 dark:text-cream-100 mb-6"
      >
        محصولات
      </motion.h1>

      <div className="flex flex-col md:flex-row gap-4 mb-6">
        <div className="relative flex-1">
          <Search className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-primary-500" />
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="جستجوی محصول..."
            className="w-full rounded-xl border border-primary-200 dark:border-primary-800 bg-white dark:bg-primary-900 pl-4 pr-10 py-3 text-primary-800 dark:text-cream-200 placeholder-primary-400 focus:outline-none focus:ring-2 focus:ring-primary-500"
          />
        </div>
        <div className="flex flex-wrap gap-3">
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="rounded-xl border border-primary-200 dark:border-primary-800 bg-white dark:bg-primary-900 px-4 py-3 text-primary-800 dark:text-cream-200 focus:outline-none focus:ring-2 focus:ring-primary-500"
          >
            <option value="">همه دسته‌ها</option>
            {categories.map((c) => (
              <option key={c.id} value={c.id}>{c.name}</option>
            ))}
          </select>
          <div className="relative" ref={sortRef}>
            <button
              type="button"
              onClick={() => setSortOpen((o) => !o)}
              className="flex items-center gap-2 rounded-xl border border-primary-200 dark:border-primary-800 bg-white dark:bg-primary-900 px-4 py-3 text-primary-800 dark:text-cream-200"
            >
              <SlidersHorizontal className="w-4 h-4" />
              {sortOptions.find((o) => o.value === sort)?.label || 'مرتب‌سازی'}
              <ChevronDown className={`w-4 h-4 transition ${sortOpen ? 'rotate-180' : ''}`} />
            </button>
            <AnimatePresence>
              {sortOpen && (
                <motion.div
                  initial={{ opacity: 0, y: -8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  className="absolute right-0 top-full mt-1 w-48 rounded-xl bg-white dark:bg-primary-800 border border-primary-200 dark:border-primary-700 shadow-soft py-1 z-10"
                >
                  {sortOptions.map((opt) => (
                    <button
                      key={opt.value}
                      type="button"
                      onClick={() => { setSort(opt.value); setSortOpen(false); }}
                      className={`w-full text-right px-4 py-2 text-sm ${sort === opt.value ? 'bg-primary-100 dark:bg-primary-700 text-primary-700 dark:text-cream-100' : 'text-primary-700 dark:text-cream-300 hover:bg-primary-50 dark:hover:bg-primary-700'}`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>

      {loading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {Array.from({ length: 8 }).map((_, i) => (
            <ProductCardSkeleton key={i} />
          ))}
        </div>
      ) : paginated.length === 0 ? (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-center py-16"
        >
          <p className="text-primary-600 dark:text-cream-400 text-lg">محصولی یافت نشد.</p>
          <p className="text-primary-500 dark:text-cream-500 mt-2">فیلترها یا عبارت جستجو را تغییر دهید.</p>
        </motion.div>
      ) : (
        <>
          <motion.div
            layout
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            <AnimatePresence mode="popLayout">
              {paginated.map((p, i) => (
                <ProductCard key={p.id} product={p} index={i} />
              ))}
            </AnimatePresence>
          </motion.div>

          {totalPages > 1 && (
            <div className="flex justify-center gap-2 mt-10">
              <button
                type="button"
                onClick={() => setPage((p) => Math.max(1, p - 1))}
                disabled={page === 1}
                className="rounded-xl border border-primary-200 dark:border-primary-700 px-4 py-2 disabled:opacity-50 text-primary-700 dark:text-cream-300"
              >
                قبلی
              </button>
              {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
                <button
                  key={p}
                  type="button"
                  onClick={() => setPage(p)}
                  className={`rounded-xl px-4 py-2 ${page === p ? 'bg-primary-600 text-white' : 'border border-primary-200 dark:border-primary-700 text-primary-700 dark:text-cream-300'}`}
                >
                  {p}
                </button>
              ))}
              <button
                type="button"
                onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                disabled={page === totalPages}
                className="rounded-xl border border-primary-200 dark:border-primary-700 px-4 py-2 disabled:opacity-50 text-primary-700 dark:text-cream-300"
              >
                بعدی
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
}
