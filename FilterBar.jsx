import { Search, MapPin, DollarSign, Star } from 'lucide-react';
import { useState } from 'react';

export const FilterBar = () => {
  const [location, setLocation] = useState('');
  return (
    <div className="glass backdrop-blur-glass rounded-2xl p-6 border border-white/10 shadow-premium">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="relative"><Search className="absolute right-4 top-1/2 -translate-y-1/2 text-white/40" size={20} /><input type="text" placeholder="ابحث عن مزرعة..." className="w-full bg-white/5 border border-white/10 rounded-xl py-3 px-4 pr-12 text-white font-arabic placeholder:text-white/30 focus:outline-none focus:border-rich-gold/50 transition-colors" /></div>
        <div className="relative"><MapPin className="absolute right-4 top-1/2 -translate-y-1/2 text-white/40" size={20} /><select value={location} onChange={(e) => setLocation(e.target.value)} className="w-full bg-white/5 border border-white/10 rounded-xl py-3 px-4 pr-12 text-white font-arabic appearance-none focus:outline-none focus:border-rich-gold/50 transition-colors"><option value="">كل المواقع</option><option value="صنعاء">صنعاء</option><option value="تعز">تعز</option><option value="إب">إب</option></select></div>
        <div className="relative"><DollarSign className="absolute right-4 top-1/2 -translate-y-1/2 text-white/40" size={20} /><select className="w-full bg-white/5 border border-white/10 rounded-xl py-3 px-4 pr-12 text-white font-arabic appearance-none focus:outline-none focus:border-rich-gold/50 transition-colors"><option value="">كل الأسعار</option><option value="0-500000">أقل من 500,000</option><option value="500000-1000000">500,000 - 1,000,000</option></select></div>
        <div className="relative"><Star className="absolute right-4 top-1/2 -translate-y-1/2 text-white/40" size={20} /><select className="w-full bg-white/5 border border-white/10 rounded-xl py-3 px-4 pr-12 text-white font-arabic appearance-none focus:outline-none focus:border-rich-gold/50 transition-colors"><option value="0">كل التقييمات</option><option value="4">4+ نجوم</option><option value="3">3+ نجوم</option></select></div>
      </div>
    </div>
  );
};
