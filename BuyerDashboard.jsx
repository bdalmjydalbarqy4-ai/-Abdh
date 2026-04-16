import { Gavel, Heart, CheckCircle } from 'lucide-react';
import { StatCard } from './StatCard';

export const BuyerDashboard = () => (
  <div className="space-y-8">
    <div className="grid md:grid-cols-3 gap-6">
      <StatCard title="العروض المقدمة" value="8" icon={Gavel} trend={12} />
      <StatCard title="المزارع المحفوظة" value="12" icon={Heart} />
      <StatCard title="الصفقات المكتملة" value="3" icon={CheckCircle} trend={-5} />
    </div>
  </div>
);
