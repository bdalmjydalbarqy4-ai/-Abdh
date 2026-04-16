import { Trees, Mail, TrendingUp } from 'lucide-react';
import { StatCard } from './StatCard';

export const SellerDashboard = () => (
  <div className="space-y-8">
    <div className="grid md:grid-cols-3 gap-6">
      <StatCard title="مزارعي" value="5" icon={Trees} />
      <StatCard title="العروض الواردة" value="14" icon={Mail} trend={8} />
      <StatCard title="الأرباح" value="245,000" icon={TrendingUp} suffix=" ريال" trend={15} />
    </div>
  </div>
);
