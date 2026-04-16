import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { AuthProvider } from './context/AuthContext';
import MainLayout from './layouts/MainLayout';
import HomePage from './pages/HomePage';
import MarketplacePage from './pages/MarketplacePage';
import FarmDetailsPage from './pages/FarmDetailsPage';
import DashboardPage from './pages/DashboardPage';

const pageVariants = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.25, 0.1, 0.25, 1] } },
  exit: { opacity: 0, y: -20, transition: { duration: 0.3 } },
};

function AnimatedRoutes() {
  const location = useLocation();
  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={
          <motion.div variants={pageVariants} initial="initial" animate="animate" exit="exit">
            <HomePage />
          </motion.div>
        } />
        <Route path="/marketplace" element={
          <motion.div variants={pageVariants} initial="initial" animate="animate" exit="exit">
            <MarketplacePage />
          </motion.div>
        } />
        <Route path="/farm/:id" element={
          <motion.div variants={pageVariants} initial="initial" animate="animate" exit="exit">
            <FarmDetailsPage />
          </motion.div>
        } />
        <Route path="/dashboard/*" element={
          <motion.div variants={pageVariants} initial="initial" animate="animate" exit="exit">
            <DashboardPage />
          </motion.div>
        } />
      </Routes>
    </AnimatePresence>
  );
}

function App() {
  return (
    <Router>
      <AuthProvider>
        <MainLayout>
          <AnimatedRoutes />
        </MainLayout>
      </AuthProvider>
    </Router>
  );
}

export default App;
