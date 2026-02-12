import { motion } from 'framer-motion';
import { Leaf, Truck, Shield, Heart } from 'lucide-react';

export function About() {
  return (
    <div className="container mx-auto px-4 py-12">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-3xl mx-auto"
      >
        <h1 className="text-3xl font-bold text-primary-800 dark:text-cream-100 mb-6">درباره ما</h1>
        <div className="prose prose-primary dark:prose-invert max-w-none text-primary-700 dark:text-cream-300 leading-relaxed space-y-6">
          <p>
            فروشگاه آنلاین لوبیا با هدف ارائه محصولات باکیفیت و سالم به سراسر کشور، فعالیت خود را در حوزه فروش حبوبات و به‌ویژه لوبیا آغاز کرده است. ما معتقدیم تغذیه سالم از انتخاب مواد اولیه مرغوب شروع می‌شود؛ به همین دلیل تمام تلاش خود را می‌کنیم تا لوبیا تازه، تمیز و درجه‌بندی‌شده را مستقیماً از مزارع معتبر ایران به دست شما برسانیم.
          </p>
          <p>
            تنوع محصولات ما شامل لوبیا چیتی، لوبیا قرمز، لوبیا سفید، لوبیا سیاه، لوبیا چشم‌بلبلی و همچنین انواع ارگانیک و بسته‌های اقتصادی است. هر محصول با ذکر محل کشت، وزن و مشخصات فنی ارائه می‌شود تا شما با اطمینان خرید کنید.
          </p>
          <p>
            تیم ما متعهد به رعایت استانداردهای بهداشتی و بسته‌بندی مناسب است. ارسال به سراسر کشور و پشتیبانی از مرحله ثبت سفارش تا تحویل درب منزل، بخشی از خدمات ما به شماست. امیدواریم با انتخاب فروشگاه آنلاین لوبیا، گامی به سوی تغذیه سالم‌تر و زندگی بهتر برداشته باشید.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-12">
          {[
            { icon: Leaf, title: 'محصولات سالم', desc: 'انتخاب از مزارع معتبر و درجه‌بندی شده' },
            { icon: Truck, title: 'ارسال سریع', desc: 'ارسال به سراسر کشور' },
            { icon: Shield, title: 'ضمانت کیفیت', desc: 'بسته‌بندی بهداشتی و استاندارد' },
            { icon: Heart, title: 'رضایت شما', desc: 'پشتیبانی و پاسخگویی به مشتریان' },
          ].map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 + i * 0.05 }}
              className="rounded-2xl border border-primary-200 dark:border-primary-800 bg-white dark:bg-primary-900/50 p-6 text-center"
            >
              <item.icon className="w-10 h-10 text-primary-600 dark:text-primary-400 mx-auto mb-3" />
              <h3 className="font-bold text-primary-800 dark:text-cream-100 mb-2">{item.title}</h3>
              <p className="text-sm text-primary-600 dark:text-cream-400">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}
