import { motion } from 'framer-motion';

export const Button = ({ children, variant = 'default', size = 'md', className = '', ...props }) => {
  const baseStyles = 'inline-flex items-center justify-center font-arabic font-medium rounded-xl transition-all duration-300 focus:outline-none disabled:opacity-50 disabled:cursor-not-allowed';
  
  const variants = {
    default: 'bg-white/10 text-white hover:bg-white/20 border border-white/10',
    gold: 'bg-gradient-to-r from-rich-gold to-amber-500 text-soft-black font-bold shadow-gold-glow hover:shadow-lg hover:scale-[1.02]',
    outline: 'bg-transparent border border-white/30 text-white hover:bg-white/5',
    ghost: 'bg-transparent text-white/70 hover:text-white hover:bg-white/5',
  };

  const sizes = {
    sm: 'px-4 py-2 text-sm',
    md: 'px-6 py-3 text-base',
    lg: 'px-8 py-4 text-lg',
    xl: 'px-10 py-5 text-lg',
  };

  return (
    <motion.button
      whileTap={{ scale: 0.98 }}
      className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`}
      {...props}
    >
      {children}
    </motion.button>
  );
};
