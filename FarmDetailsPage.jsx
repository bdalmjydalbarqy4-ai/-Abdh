import { useParams } from 'react-router-dom';
import { mockFarms } from '../data/mockFarms';
import { ImageGallery } from '../components/farm/ImageGallery';
import { SellerCard } from '../components/farm/SellerCard';
import { Button } from '../components/ui/Button';
import { Rating } from '../components/ui/Rating';

export default function FarmDetailsPage() {
  const { id } = useParams();
  const farm = mockFarms.find(f => f.id === id) || mockFarms[0];
  return (
    <div className="max-w-7xl mx-auto px-6 py-12">
      <div className="grid lg:grid-cols-3 gap-10">
        <div className="lg:col-span-2 space-y-8">
          <ImageGallery images={farm.images || [farm.image, farm.image, farm.image, farm.image]} />
          <div className="bg-glass-bg backdrop-blur-glass rounded-3xl p-8 border border-white/10 shadow-premium"><h2 className="text-2xl font-bold text-white font-arabic mb-4">معلومات المزرعة</h2><p className="text-white/70 font-arabic text-lg leading-relaxed">{farm.description}</p></div>
        </div>
        <div className="space-y-8">
          <div className="bg-glass-bg backdrop-blur-glass rounded-3xl p-8 border border-white/10 shadow-premium"><h1 className="text-4xl font-bold text-white font-arabic mb-4">{farm.name}</h1><div className="flex items-center gap-4 mb-6"><Rating value={farm.rating} /><span className="text-white/60 font-arabic">{farm.reviews} تقييم</span></div><p className="text-3xl font-bold text-rich-gold mb-8">{farm.price.toLocaleString()} ريال</p><div className="flex flex-col gap-4"><Button variant="gold" size="lg" className="w-full">تقديم عرض</Button><Button variant="outline" size="lg" className="w-full">طلب تواصل</Button></div></div>
          <SellerCard seller={farm.seller} />
          <div className="bg-glass-bg backdrop-blur-glass rounded-3xl p-6 border border-white/10"><h3 className="text-xl font-bold text-white font-arabic mb-4">الموقع</h3><div className="h-48 bg-deep-green/40 rounded-2xl flex items-center justify-center text-white/40 border border-white/10">خريطة تفاعلية</div></div>
        </div>
      </div>
    </div>
  );
}
