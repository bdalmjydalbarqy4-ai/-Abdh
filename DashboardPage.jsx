import { useAuth } from '../context/AuthContext';
import { BuyerDashboard } from '../components/dashboard/BuyerDashboard';
import { SellerDashboard } from '../components/dashboard/SellerDashboard';
import { AdminDashboard } from '../components/dashboard/AdminDashboard';

export default function DashboardPage() {
  const { role } = useAuth();
  return (
    <div className="max-w-7xl mx-auto px-6 py-12">
      <div className="mb-10"><h1 className="text-4xl font-bold text-white font-arabic mb-2">لوحة التحكم</h1><p className="text-white/60 font-arabic">مرحباً بك في لوحة التحكم الخاصة بك</p></div>
      {role === 'buyer' && <BuyerDashboard />}
      {role === 'seller' && <SellerDashboard />}
      {role === 'admin' && <AdminDashboard />}
    </div>
  );
}
