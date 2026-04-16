export const Badge = ({ variant = 'default', children, className = '' }) => {
  const variants = {
    default: 'bg-white/10 text-white/80 border-white/20',
    gold: 'bg-rich-gold/20 text-rich-gold border-rich-gold/30',
    success: 'bg-emerald-500/20 text-emerald-300 border-emerald-500/30',
    warning: 'bg-amber-500/20 text-amber-300 border-amber-500/30',
  };
  return (
    <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium border backdrop-blur-sm ${variants[variant]} ${className}`}>
      {children}
    </span>
  );
};
