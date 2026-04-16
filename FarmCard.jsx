import { motion } from 'framer-motion';
import { MapPin, Star, TrendingUp } from 'lucide-react';
import { Badge } from '../ui/Badge';
import { Link } from 'react-router-dom';

export const FarmCard = ({ farm, index }) => (
  <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-50px' }} transition={{ duration: 0.5, delay: index * 0.1 }} whileHover={{ y: -12 }} className="group relative bg-glass-bg backdrop-blur-glass rounded-3xl overflow-hidden shadow-premium border border-white/10 hover:border-rich-gold/30 transition-all duration-500">
    <Link to={`/farm/${farm.id}`} className="block">
      <div className="aspect-[4/3] overflow-hidden">
        <motion.img whileHover={{ scale: 1.1 }} transition={{ duration: 0.7, ease: [0.25, 0.1, 0.25, 1] }} src={farm.image} alt={farm.name} className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-soft-black via-soft-black/50 to-transparent opacity-90 group-hover:opacity-100 transition-opacity duration-500" />
      </div>
      {farm.verified && <div className="absolute top-4 left-4"><Badge variant="gold" className="shadow-lg"><TrendingUp size={14} className="ml-1" /> موثوق</Badge></div>}
      <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
        <div className="flex justify-between items-start mb-3"><h3 className="text-2xl font-bold font-arabic leading-tight">{farm.name}</h3><Badge variant={farm.status === 'متاح' ? 'success' : 'default'} className="text-sm">{farm.status}</Badge></div>
        <div className="flex items-center gap-2 text-white/60 text-sm mb-4"><MapPin size={16} /><span className="font-arabic">{farm.location}</span></div>
        <div className="flex justify-between items-end"><div><span className="text-3xl font-bold text-rich-gold tracking-tight">{farm.price.toLocaleString()}</span><span className="text-white/50 text-sm mr-2">ريال</span></div><div className="flex items-center gap-1.5 bg-white/5 backdrop-blur-sm px-3 py-1.5 rounded-full"><Star size={16} className="fill-rich-gold text-rich-gold" /><span className="font-medium text-white">{farm.rating}</span><span className="text-white/40 text-sm">({farm.reviews})</span></div></div>
      </div>
      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none bg-gradient-to-tr from-transparent via-white/5 to-transparent" />
    </Link>
  </motion.div>
);
