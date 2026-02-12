import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin } from 'lucide-react';

const links = [
  { to: '/products', label: 'محصولات' },
  { to: '/about', label: 'درباره ما' },
  { to: '/contact', label: 'تماس با ما' },
];

export function Footer() {
  return (
    <footer className="bg-primary-900 dark:bg-primary-950 text-cream-100 border-t border-primary-800">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <Link to="/" className="flex items-center gap-2 font-bold text-xl mb-4">
              <span className="text-2xl">🫘</span>
              فروشگاه آنلاین لوبیا
            </Link>
            <p className="text-cream-200 text-sm leading-relaxed">
              ارائه‌دهنده لوبیا تازه، ارگانیک و با کیفیت از مزارع ایران. سلامت و رضایت شما هدف ماست.
            </p>
          </div>
          <div>
            <h3 className="font-bold text-cream-100 mb-4">دسترسی سریع</h3>
            <ul className="space-y-2">
              {links.map((l) => (
                <li key={l.to}>
                  <Link to={l.to} className="text-cream-200 hover:text-cream-50 transition text-sm">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="font-bold text-cream-100 mb-4">تماس با ما</h3>
            <ul className="space-y-3 text-sm text-cream-200">
              <li className="flex items-center gap-2">
                <Phone className="w-4 h-4 shrink-0" /> ۰۲۱-۱۲۳۴۵۶۷۸
              </li>
              <li className="flex items-center gap-2">
                <Mail className="w-4 h-4 shrink-0" /> info@bean-shop.ir
              </li>
              <li className="flex items-center gap-2">
                <MapPin className="w-4 h-4 shrink-0" /> تهران، خیابان نمونه
              </li>
            </ul>
          </div>
        </div>
        <div className="mt-10 pt-6 border-t border-primary-800 text-center text-cream-300 text-sm">
          <p>
            ۱۴۰۴ — نوشته شده توسط{' '}
            <a
              href="https://github.com/mjfrontdev"
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary-300 hover:text-cream-100 underline"
            >
              mjfrontdev
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
