import { BadgeCheck, MapPin, Calendar } from 'lucide-react';
import { Badge } from '../ui/Badge';
import { Rating } from '../ui/Rating';

export const SellerCard = ({ seller }) => (
  <div className="bg-glass-bg backdrop-blur-glass rounded-3xl p-6 border border-white/10 shadow-premium">
    <div className="flex items-start gap-4">
      <div className="w-16 h-16 rounded-full bg-gradient-to-br from-rich-gold to-amber-600 flex items-center justify-center text-2xl font-bold text-white">{seller.name.charAt(0)}</div>
      <div className="flex-1">
        <div className="flex items-center gap-2 mb-1"><h3 className="text-xl font-bold text-white font-arabic">{seller.name}</h3>{seller.verified && <Badge variant="gold" className="text-xs"><BadgeCheck size={12} className="ml-1" /> موثوق</Badge>}</div>
        <div className="flex items-center gap-4 text-white/50 text-sm mb-3"><span className="flex items-center gap-1"><MapPin size={14} /> {seller.location}</span><span className="flex items-center gap-1"><Calendar size={14} /> عضو منذ {seller.memberSince}</span></div>
        <div className="flex items-center gap-4"><Rating value={seller.rating} size={16} /><span className="text-white/50 text-sm">{seller.totalDeals} صفقة</span></div>
      </div>
    </div>
  </div>
);
