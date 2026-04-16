import { FilterBar } from '../components/marketplace/FilterBar';
import { FarmCard } from '../components/marketplace/FarmCard';
import { mockFarms } from '../data/mockFarms';

export default function MarketplacePage() {
  return (
    <div className="max-w-7xl mx-auto px-6 py-12">
      <div className="mb-12"><h1 className="text-5xl font-bold text-white font-arabic mb-4">استعرض المزارع</h1><p className="text-white/60 text-lg font-arabic">اكتشف أفضل مزارع القات المتاحة للبيع</p></div>
      <FilterBar />
      <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">{mockFarms.map((farm, index) => <FarmCard key={farm.id} farm={farm} index={index} />)}</div>
    </div>
  );
}
