import { motion } from 'framer-motion';

export const StatCard = ({ title, value, icon: Icon, trend, suffix = '' }) => (
  <motion.div whileHover={{ y: -6, scale: 1.02 }} className="bg-glass-bg backdrop-blur-glass rounded-3xl p-8 border border-white/10 shadow-premium hover:border-rich-gold/20 transition-all duration-300">
    <div className="flex items-start justify-between">
      <div><p className="text-white/50 font-arabic text-sm uppercase tracking-wider mb-3">{title}</p><h3 className="text-4xl font-bold text-white font-arabic tracking-tight">{value}{suffix}</h3>{trend !== undefined && <p className={`text-sm font-medium mt-2 ${trend > 0 ? 'text-emerald-400' : 'text-rose-400'}`}>{trend > 0 ? '↑' : '↓'} {Math.abs(trend)}% عن الشهر الماضي</p>}</div>
      <div className="p-4 rounded-2xl bg-rich-gold/10 border border-rich-gold/20"><Icon size={28} className="text-rich-gold" /></div>
    </div>
  </motion.div>
);
