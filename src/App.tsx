import { useState, ReactNode } from 'react';
import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import Sidebar from './components/Sidebar.tsx';
import TopBar from './components/TopBar.tsx';
import Login from './pages/Login.tsx';
import Dashboard from './pages/Dashboard.tsx';
import POS from './pages/POS.tsx';
import Inventory from './pages/Inventory.tsx';
import Reports from './pages/Reports.tsx';
import Users from './pages/Users.tsx';
import Settings from './pages/Settings.tsx';

function LayoutShell({ children, onLogout }: { children: ReactNode, onLogout: () => void }) {
  const location = useLocation();
  
  return (
    <div className="flex min-h-screen">
      <Sidebar onLogout={onLogout} />
      <div className="flex-1 ml-64 bg-background">
        <TopBar />
        <main className="mt-20 p-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={location.pathname}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3, ease: 'easeOut' }}
            >
              {children}
            </motion.div>
          </AnimatePresence>
        </main>
      </div>
    </div>
  );
}

export default function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  return (
    <BrowserRouter>
      <Routes>
        <Route 
          path="/login" 
          element={
            isAuthenticated 
              ? <Navigate to="/dashboard" /> 
              : <Login onLogin={() => setIsAuthenticated(true)} />
          } 
        />
        
        <Route 
          path="/*" 
          element={
            isAuthenticated ? (
              <LayoutShell onLogout={() => setIsAuthenticated(false)}>
                <Routes>
                  <Route path="/dashboard" element={<Dashboard />} />
                  <Route path="/pos" element={<POS />} />
                  <Route path="/inventory" element={<Inventory />} />
                  <Route path="/reports" element={<Reports />} />
                  <Route path="/users" element={<Users />} />
                  <Route path="/settings" element={<Settings />} />
                  <Route path="*" element={<Navigate to="/dashboard" />} />
                </Routes>
              </LayoutShell>
            ) : (
              <Navigate to="/login" />
            )
          } 
        />
      </Routes>
    </BrowserRouter>
  );
}

