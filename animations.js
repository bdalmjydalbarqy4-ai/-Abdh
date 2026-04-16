export const fadeInUp = { initial: { opacity: 0, y: 30 }, animate: { opacity: 1, y: 0, transition: { duration: 0.6 } }, exit: { opacity: 0, y: -20 } };
export const staggerContainer = { initial: {}, animate: { transition: { staggerChildren: 0.1 } } };
export const scaleOnHover = { whileHover: { scale: 1.02 }, transition: { type: 'spring', stiffness: 300 } };
