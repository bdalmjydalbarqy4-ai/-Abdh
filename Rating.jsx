import { Star } from 'lucide-react';

export const Rating = ({ value, max = 5, size = 18, showValue = true }) => {
  return (
    <div className="flex items-center gap-1.5">
      <div className="flex">
        {[...Array(max)].map((_, i) => (
          <Star key={i} size={size} className={`${i < Math.floor(value) ? 'fill-rich-gold text-rich-gold' : i < value ? 'fill-rich-gold/50 text-rich-gold/50' : 'text-white/20'}`} />
        ))}
      </div>
      {showValue && <span className="text-white/80 text-sm font-medium">{value.toFixed(1)}</span>}
    </div>
  );
};
