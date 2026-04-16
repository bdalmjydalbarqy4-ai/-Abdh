import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { Button } from '../ui/Button';
import { StatsCounter } from './StatsCounter';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.15, delayChildren: 0.3 } },
};
const itemVariants = {
  hidden: { y: 40, opacity: 0 },
  visible: { y: 0, opacity: 1, transition: { type: 'spring', stiffness: 100, damping: 20 } },
};

export const HeroSection = () => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '30%']);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  return (
    <section ref={ref} className="relative min-h-screen flex items-center justify-center overflow-hidden bg-hero-pattern px-6 py-20 md:py-0">
      <motion.div style={{ y, opacity }} className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 -right-20 w-[600px] h-[600px] bg-rich-gold/5 rounded-full blur-[120px]" />
        <div className="absolute bottom-0 left-0 w-[800px] h-[800px] bg-deep-green/20 rounded-full blur-[140px]" />
      </motion.div>
      <motion.div variants={containerVariants} initial="hidden" animate="visible" className="relative z-10 max-w-7xl mx-auto text-center">
        <motion.div variants={itemVariants} className="mb-10">
          <span className="inline-block px-6 py-2 rounded-full bg-rich-gold/10 backdrop-blur-sm border border-rich-gold/20 text-rich-gold text-sm font-medium tracking-wide font-arabic">الثقة في كل صفقة</span>
        </motion.div>
        <motion.h1 variants={itemVariants} className="text-6xl md:text-8xl font-bold font-arabic text-white leading-[1.1] tracking-tight mb-8">
          منصة <span className="text-rich-gold">صلة</span><br />
          <span className="text-4xl md:text-6xl font-medium text-white/90 block mt-6 leading-tight">السوق الذكي لتداول مزارع القات بثقة وأمان</span>
        </motion.h1>
        <motion.p variants={itemVariants} className="text-xl md:text-2xl text-white/70 font-arabic max-w-3xl mx-auto mb-14 leading-relaxed">
          بيع وشراء مزارع القات بسهولة، مع نظام ذكي يضمن الحقوق للطرفين
        </motion.p>
        <motion.div variants={itemVariants} className="flex flex-col sm:flex-row gap-6 justify-center">
          <Button variant="gold" size="xl" className="shadow-[0_8px_32px_rgba(212,175,55,0.25)] hover:shadow-[0_12px_40px_rgba(212,175,55,0.4)]">ابدأ الآن</Button>
          <Button variant="outline" size="xl" className="border-white/20 text-white hover:bg-white/5 backdrop-blur-sm">استعرض المزارع</Button>
        </motion.div>
        <motion.div variants={itemVariants} className="mt-28 grid grid-cols-1 md:grid-cols-3 gap-12 max-w-5xl mx-auto">
          <StatsCounter end={1240} label="صفقة ناجحة" suffix="+" />
          <StatsCounter end={8600} label="مستخدم نشط" suffix="+" />
          <StatsCounter end={98} label="نسبة النجاح" suffix="%" />
        </motion.div>
      </motion.div>
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.5 }} className="absolute bottom-10 left-1/2 -translate-x-1/2">
        <div className="w-6 h-10 rounded-full border-2 border-white/30 flex justify-center pt-2">
          <motion.div animate={{ y: [0, 12, 0] }} transition={{ duration: 1.5, repeat: Infinity }} className="w-1 h-3 bg-white/60 rounded-full" />
        </div>
      </motion.div>
    </section>
  );
};
