import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';

export const ImageGallery = ({ images }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const next = () => setCurrentIndex((prev) => (prev + 1) % images.length);
  const prev = () => setCurrentIndex((prev) => (prev - 1 + images.length) % images.length);
  return (
    <div className="space-y-4">
      <div className="relative aspect-video rounded-3xl overflow-hidden shadow-premium border border-white/10">
        <AnimatePresence mode="wait"><motion.img key={currentIndex} src={images[currentIndex]} alt="Farm" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.3 }} className="w-full h-full object-cover" /></AnimatePresence>
        <button onClick={prev} className="absolute left-4 top-1/2 -translate-y-1/2 p-3 rounded-full bg-soft-black/50 backdrop-blur-sm text-white hover:bg-rich-gold/20"><ChevronLeft size={24} /></button>
        <button onClick={next} className="absolute right-4 top-1/2 -translate-y-1/2 p-3 rounded-full bg-soft-black/50 backdrop-blur-sm text-white hover:bg-rich-gold/20"><ChevronRight size={24} /></button>
      </div>
      <div className="grid grid-cols-4 gap-3">
        {images.map((img, idx) => <button key={idx} onClick={() => setCurrentIndex(idx)} className={`relative aspect-video rounded-xl overflow-hidden border-2 transition-all ${idx === currentIndex ? 'border-rich-gold shadow-gold-glow' : 'border-white/10 opacity-60 hover:opacity-100'}`}><img src={img} alt={`Thumbnail ${idx + 1}`} className="w-full h-full object-cover" /></button>)}
      </div>
    </div>
  );
};
