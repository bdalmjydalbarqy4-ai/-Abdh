import { Shield, Users, BarChart3 } from 'lucide-react';
import { StatCard } from './StatCard';

export const AdminDashboard = () => (
  <div className="space-y-8">
    <div className="grid md:grid-cols-3 gap-6">
      <StatCard title="مراقبة الصفقات" value="47" icon={Shield} />
      <StatCard title="المستخدمين" value="1,234" icon={Users} trend={22} />
      <StatCard title="التقارير" value="12" icon={BarChart3} />
    </div>
  </div>
);
