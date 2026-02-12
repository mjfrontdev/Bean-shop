import { motion } from 'framer-motion';

const variants = {
  primary: 'bg-primary-600 hover:bg-primary-700 text-white dark:bg-primary-500 dark:hover:bg-primary-600',
  secondary: 'bg-cream-200 dark:bg-primary-800 text-primary-800 dark:text-cream-200 hover:bg-cream-300 dark:hover:bg-primary-700',
  outline: 'border-2 border-primary-600 text-primary-600 dark:border-primary-500 dark:text-primary-400 hover:bg-primary-50 dark:hover:bg-primary-900',
  ghost: 'text-primary-700 dark:text-cream-300 hover:bg-primary-100 dark:hover:bg-primary-800',
};

export function Button({ children, variant = 'primary', className = '', loading, disabled, type = 'button', ...props }) {
  return (
    <motion.button
      type={type}
      whileHover={{ scale: disabled || loading ? 1 : 1.02 }}
      whileTap={{ scale: disabled || loading ? 1 : 0.98 }}
      className={`inline-flex items-center justify-center gap-2 rounded-xl px-4 py-2.5 font-medium transition disabled:opacity-50 disabled:cursor-not-allowed ${variants[variant] || variants.primary} ${className}`}
      disabled={disabled || loading}
      {...props}
    >
      {loading ? (
        <span className="w-5 h-5 border-2 border-current border-t-transparent rounded-full animate-spin" />
      ) : null}
      {children}
    </motion.button>
  );
}
