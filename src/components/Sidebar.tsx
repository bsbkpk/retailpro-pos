import { 
  LayoutDashboard, 
  Barcode, 
  Package, 
  Users, 
  BarChart3, 
  Settings, 
  LogOut, 
  Headset,
  Search,
  Bell,
  HelpCircle,
  PlusCircle,
  Store
} from 'lucide-react';
import { NavLink } from 'react-router-dom';
import { motion } from 'motion/react';

export default function Sidebar({ onLogout }: { onLogout?: () => void }) {
  const navItems = [
    { icon: LayoutDashboard, label: 'Dashboard', path: '/dashboard' },
    { icon: Barcode, label: 'Point of Sale', path: '/pos' },
    { icon: Package, label: 'Inventory', path: '/inventory' },
    { icon: Users, label: 'User Management', path: '/users' },
    { icon: BarChart3, label: 'Financial Reports', path: '/reports' },
    { icon: Settings, label: 'Settings', path: '/settings' },
  ];

  return (
    <aside className="bg-white border-r h-screen w-64 fixed left-0 top-0 z-40 border-surface-container flex flex-col gap-1 p-4 shadow-sm">
      <div className="mb-8 px-2 flex items-center gap-3">
        <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center text-white shadow-sm shadow-primary/20">
          <Store size={22} />
        </div>
        <div>
          <h1 className="text-xl font-serif italic font-bold text-on-surface-variant leading-none">RetailPro</h1>
          <p className="text-[10px] text-primary font-bold uppercase tracking-widest mt-1 opacity-70">Main Branch</p>
        </div>
      </div>

      <nav className="flex-1 space-y-1">
        {navItems.map((item) => (
          <NavLink
            key={item.label}
            to={item.path}
            className={({ isActive }) => `
              flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all duration-300 text-[13px] font-semibold tracking-wide
              ${isActive 
                ? 'bg-primary text-white shadow-lg shadow-primary/20 scale-[1.02]' 
                : 'text-primary/60 hover:bg-surface-container-low hover:text-primary'}
            `}
          >
            <item.icon size={18} />
            <span>{item.label}</span>
          </NavLink>
        ))}
      </nav>

      <div className="mt-auto pt-4 border-t border-slate-100">
        <motion.button 
          whileTap={{ scale: 0.98 }}
          className="w-full bg-primary text-white py-3 px-4 rounded-lg font-semibold flex items-center justify-center gap-2 mb-4 hover:opacity-90 transition-all shadow-sm"
        >
          <PlusCircle size={18} />
          <span>Quick Transaction</span>
        </motion.button>
        
        <div className="space-y-1">
          <button className="w-full flex items-center gap-3 px-3 py-2 text-slate-600 hover:bg-slate-100 text-[13px] font-medium rounded transition-colors text-left">
            <Headset size={18} />
            <span>Support</span>
          </button>
          <button 
            onClick={onLogout}
            className="w-full flex items-center gap-3 px-3 py-2 text-slate-600 hover:bg-slate-100 text-[13px] font-medium rounded transition-colors text-left"
          >
            <LogOut size={18} />
            <span>Sign Out</span>
          </button>
        </div>
      </div>
    </aside>
  );
}
