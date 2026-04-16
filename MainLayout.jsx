import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Home, Search, User, LogOut, Menu } from 'lucide-react';
import { useState } from 'react';
import { useAuth } from '../context/AuthContext';

const navItems = [
  { name: 'الرئيسية', path: '/', icon: Home },
  { name: 'استعراض المزارع', path: '/marketplace', icon: Search },
  { name: 'لوحة التحكم', path: '/dashboard', icon: User },
];

export default function MainLayout({ children }) {
  const location = useLocation();
  const { user, logout } = useAuth();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-soft-black">
      <nav className="fixed top-0 left-0 right-0 z-50 glass backdrop-blur-glass border-b border-white/5">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <Link to="/" className="flex items-center gap-3 group">
              <div className="w-10 h-10 rounded-xl bg-rich-gold/20 flex items-center justify-center">
                <span className="text-2xl font-bold text-rich-gold">ص</span>
              </div>
              <span className="text-2xl font-bold text-white font-arabic">صلة</span>
            </Link>

            <div className="hidden md:flex items-center gap-2">
              {navItems.map((item) => {
                const Icon = item.icon;
                const isActive = location.pathname === item.path;
                return (
                  <Link
                    key={item.path}
                    to={item.path}
                    className={`relative px-5 py-2.5 rounded-xl font-arabic text-sm font-medium transition-all duration-300 flex items-center gap-2 ${
                      isActive
                        ? 'text-rich-gold bg-rich-gold/10'
                        : 'text-white/70 hover:text-white hover:bg-white/5'
                    }`}
                  >
                    <Icon size={18} />
                    {item.name}
                    {isActive && (
                      <motion.div
                        layoutId="nav-active"
                        className="absolute inset-0 rounded-xl border border-rich-gold/30"
                        transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                      />
                    )}
                  </Link>
                );
              })}
            </div>

            <div className="flex items-center gap-4">
              {user ? (
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-full bg-gradient-to-br from-rich-gold to-amber-600 flex items-center justify-center text-white font-bold">
                    {user.name?.charAt(0) || 'م'}
                  </div>
                  <button
                    onClick={logout}
                    className="text-white/60 hover:text-white transition-colors"
                  >
                    <LogOut size={20} />
                  </button>
                </div>
              ) : (
                <Link
                  to="/login"
                  className="px-5 py-2.5 rounded-xl bg-rich-gold text-soft-black font-bold font-arabic text-sm hover:bg-rich-gold/90 transition-colors"
                >
                  تسجيل الدخول
                </Link>
              )}

              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="md:hidden text-white/80 hover:text-white"
              >
                <Menu size={24} />
              </button>
            </div>
          </div>
        </div>

        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden border-t border-white/5 glass"
            >
              <div className="px-6 py-4 space-y-2">
                {navItems.map((item) => {
                  const Icon = item.icon;
                  return (
                    <Link
                      key={item.path}
                      to={item.path}
                      onClick={() => setMobileMenuOpen(false)}
                      className="flex items-center gap-3 px-4 py-3 rounded-xl text-white/80 hover:text-white hover:bg-white/5 font-arabic"
                    >
                      <Icon size={20} />
                      {item.name}
                    </Link>
                  );
                })}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      <main className="pt-24">
        {children}
      </main>
    </div>
  );
}
