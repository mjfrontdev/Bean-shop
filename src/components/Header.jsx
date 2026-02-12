import { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ShoppingCart, Menu, X, User, LogOut, Sun, Moon } from 'lucide-react';
import { useCartStore } from '../store/useCartStore';
import { useAuthStore } from '../store/useAuthStore';
import { useThemeStore } from '../store/useThemeStore';

const navItems = [
  { to: '/', label: 'خانه' },
  { to: '/products', label: 'محصولات' },
  { to: '/about', label: 'درباره ما' },
  { to: '/contact', label: 'تماس با ما' },
];

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const navigate = useNavigate();
  const count = useCartStore((s) => s.getCount());
  const user = useAuthStore((s) => s.user);
  const logout = useAuthStore((s) => s.logout);
  const dark = useThemeStore((s) => s.dark);
  const toggleTheme = useThemeStore((s) => s.toggle);

  return (
    <header className="sticky top-0 z-50 bg-cream-100/95 dark:bg-primary-900/95 backdrop-blur border-b border-primary-200 dark:border-primary-800">
      <div className="container mx-auto px-4 flex items-center justify-between h-16">
        <Link to="/" className="flex items-center gap-2 text-primary-800 dark:text-cream-100 font-bold text-lg">
          <span className="text-2xl">🫘</span>
          <span>فروشگاه لوبیا</span>
        </Link>

        <nav className="hidden md:flex items-center gap-6">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `font-medium transition ${isActive ? 'text-primary-600 dark:text-primary-400' : 'text-primary-700 dark:text-cream-300 hover:text-primary-600 dark:hover:text-primary-400'}`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={toggleTheme}
            className="p-2 rounded-lg hover:bg-primary-200 dark:hover:bg-primary-800 text-primary-700 dark:text-cream-300"
            aria-label={dark ? 'حالت روشن' : 'حالت تاریک'}
          >
            {dark ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
          </button>
          <Link
            to="/cart"
            className="relative p-2 rounded-lg hover:bg-primary-200 dark:hover:bg-primary-800 text-primary-700 dark:text-cream-300"
            aria-label="سبد خرید"
          >
            <ShoppingCart className="w-5 h-5" />
            {count > 0 && (
              <span className="absolute -top-0.5 -right-0.5 min-w-[18px] h-[18px] flex items-center justify-center rounded-full bg-primary-600 text-white text-xs font-bold">
                {count > 99 ? '۹۹+' : count}
              </span>
            )}
          </Link>

          <div className="relative hidden md:block">
            <button
              type="button"
              onClick={() => setUserMenuOpen((o) => !o)}
              className="flex items-center gap-2 p-2 rounded-lg hover:bg-primary-200 dark:hover:bg-primary-800 text-primary-700 dark:text-cream-300"
              aria-label="منوی کاربر"
            >
              <User className="w-5 h-5" />
              {user && <span className="text-sm">{user.name}</span>}
            </button>
            <AnimatePresence>
              {userMenuOpen && (
                <motion.div
                  initial={{ opacity: 0, y: -8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  className="absolute left-0 top-full mt-1 w-48 rounded-xl bg-white dark:bg-primary-800 border border-primary-200 dark:border-primary-700 shadow-soft py-1"
                >
                  {user ? (
                    <>
                      <Link
                        to="/dashboard"
                        className="block px-4 py-2 text-sm text-primary-800 dark:text-cream-200 hover:bg-primary-100 dark:hover:bg-primary-700"
                        onClick={() => setUserMenuOpen(false)}
                      >
                        پنل کاربری
                      </Link>
                      <button
                        type="button"
                        className="w-full flex items-center gap-2 px-4 py-2 text-sm text-primary-800 dark:text-cream-200 hover:bg-primary-100 dark:hover:bg-primary-700"
                        onClick={() => { logout(); setUserMenuOpen(false); }}
                      >
                        <LogOut className="w-4 h-4" /> خروج
                      </button>
                    </>
                  ) : (
                    <>
                      <Link
                        to="/login"
                        className="block px-4 py-2 text-sm text-primary-800 dark:text-cream-200 hover:bg-primary-100 dark:hover:bg-primary-700"
                        onClick={() => setUserMenuOpen(false)}
                      >
                        ورود
                      </Link>
                      <Link
                        to="/register"
                        className="block px-4 py-2 text-sm text-primary-800 dark:text-cream-200 hover:bg-primary-100 dark:hover:bg-primary-700"
                        onClick={() => setUserMenuOpen(false)}
                      >
                        ثبت‌نام
                      </Link>
                    </>
                  )}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <button
            type="button"
            className="md:hidden p-2 rounded-lg hover:bg-primary-200 dark:hover:bg-primary-800"
            onClick={() => setMenuOpen((o) => !o)}
            aria-label="منو"
          >
            {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <motion.nav
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden border-t border-primary-200 dark:border-primary-800 bg-cream-50 dark:bg-primary-900"
          >
            <div className="container mx-auto px-4 py-3 flex flex-col gap-1">
              {navItems.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  className="py-2 font-medium text-primary-700 dark:text-cream-300"
                  onClick={() => setMenuOpen(false)}
                >
                  {item.label}
                </NavLink>
              ))}
              {!user && (
                <>
                  <Link to="/login" className="py-2 font-medium text-primary-700 dark:text-cream-300" onClick={() => setMenuOpen(false)}>ورود</Link>
                  <Link to="/register" className="py-2 font-medium text-primary-700 dark:text-cream-300" onClick={() => setMenuOpen(false)}>ثبت‌نام</Link>
                </>
              )}
              {user && (
                <Link to="/dashboard" className="py-2 font-medium text-primary-700 dark:text-cream-300" onClick={() => setMenuOpen(false)}>پنل کاربری</Link>
              )}
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
