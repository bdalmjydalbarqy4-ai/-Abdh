import { motion, useSpring, useTransform, animate } from 'framer-motion';
import { useEffect } from 'react';

export const StatsCounter = ({ end, label, suffix = '' }) => {
  const spring = useSpring(0, { stiffness: 50, damping: 20 });
  const display = useTransform(spring, (current) => Math.floor(current).toLocaleString());
  useEffect(() => { const controls = animate(spring, end, { duration: 2 }); return controls.stop; }, [spring, end]);
  return (
    <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center">
      <div className="text-5xl md:text-6xl font-bold text-white mb-2 font-sans tracking-tight">
        <motion.span>{display}</motion.span><span className="text-rich-gold">{suffix}</span>
      </div>
      <p className="text-white/50 font-arabic text-lg">{label}</p>
    </motion.div>
  );
};
