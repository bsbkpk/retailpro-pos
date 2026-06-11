import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { 
  TrendingUp, 
  ShoppingCart, 
  AlertTriangle, 
  Wallet,
  Calendar,
  Download,
  PlusCircle,
  Barcode,
  HelpCircle,
  Users
} from 'lucide-react';

const data = [
  { day: 'MON', sales: 2400 },
  { day: 'TUE', sales: 3200 },
  { day: 'WED', sales: 4800 },
  { day: 'THU', sales: 2100 },
  { day: 'FRI', sales: 3600 },
  { day: 'SAT', sales: 1800 },
  { day: 'SUN', sales: 1200 },
];

import { formatRupiah } from '../lib/format';

const StatCard = ({ icon: Icon, title, value, change, changeType, iconBg, iconColor }: any) => (
  <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm flex flex-col justify-between hover:shadow-md transition-all">
    <div className="flex justify-between items-start mb-4">
      <div className={`w-10 h-10 rounded-lg ${iconBg} ${iconColor} flex items-center justify-center`}>
        <Icon size={20} />
      </div>
      <span className={`px-2 py-1 rounded text-[11px] font-bold flex items-center gap-1 ${
        changeType === 'positive' ? 'text-emerald-600 bg-emerald-50' : 'text-red-600 bg-red-50'
      }`}>
        <TrendingUp size={12} className={changeType === 'positive' ? '' : 'rotate-180'} />
        {change}
      </span>
    </div>
    <div>
      <p className="text-slate-500 text-[11px] font-bold uppercase tracking-widest mb-1">{title}</p>
      <h2 className="text-2xl font-extrabold text-slate-900">{value}</h2>
    </div>
  </div>
);

export default function Dashboard() {
  const [products, setProducts] = useState<any[]>([]);
  const [transactions, setTransactions] = useState<any[]>([]);
  const [users, setUsers] = useState<any[]>([]);

  useEffect(() => {
    Promise.all([
      fetch('/api/products').then(res => res.json()),
      fetch('/api/transactions').then(res => res.json()),
      fetch('/api/users').then(res => res.json())
    ]).then(([productsData, transactionsData, usersData]) => {
      setProducts(productsData);
      setTransactions(transactionsData);
      setUsers(usersData);
    }).catch(err => console.error('Dashboard fetch failed:', err));
  }, []);

  const totalRevenue = transactions.reduce((acc, t) => acc + t.total_amount, 0);
  const totalVolume = transactions.length;
  const stockAlerts = products.filter(p => p.stock < 10).length;
  const personnelCount = users.length;

  return (
    <div className="space-y-8 pb-12">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="text-4xl font-serif font-bold text-on-surface-variant flex items-center gap-4">
            Dashboard Overview
            <div className="h-0.5 w-16 bg-secondary rounded-full hidden md:block"></div>
          </h1>
          <p className="text-primary/50 mt-2 font-medium">Welcome back, Alex Rivera. Here's your automated supply chain report.</p>
        </div>
        <div className="flex gap-3">
          <button className="flex items-center gap-2 px-6 py-3 bg-white border border-surface-container rounded-2xl font-bold text-xs uppercase tracking-widest text-primary/60 hover:bg-surface-container-low transition-all shadow-sm">
            <Calendar size={16} />
            Aug 24, 2023
          </button>
          <button className="flex items-center gap-2 px-6 py-3 bg-primary text-white rounded-2xl font-bold text-xs uppercase tracking-widest hover:opacity-90 transition-all shadow-lg shadow-primary/20">
            <Download size={16} />
            Export Data
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <StatCard 
          icon={Wallet} 
          title="Daily Revenue" 
          value={formatRupiah(totalRevenue)} 
          change="+12.5%" 
          changeType="positive"
          iconBg="bg-surface-container-low"
          iconColor="text-primary"
        />
        <StatCard 
          icon={ShoppingCart} 
          title="Volume Orders" 
          value={totalVolume} 
          change="+8.2%" 
          changeType="positive"
          iconBg="bg-surface-container-low"
          iconColor="text-primary"
        />
        <StatCard 
          icon={AlertTriangle} 
          title="Stock Alerts" 
          value={stockAlerts} 
          change="Urgent" 
          changeType="negative"
          iconBg="bg-secondary/10"
          iconColor="text-secondary"
        />
        <StatCard 
          icon={Users} 
          title="System Personnel" 
          value={personnelCount} 
          change="+1 New" 
          changeType="positive"
          iconBg="bg-surface-container-low"
          iconColor="text-primary"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-8">
          <div className="bg-white p-8 rounded-[40px] border border-surface-container shadow-sm">
            <div className="flex justify-between items-center mb-10">
              <div>
                <h3 className="text-xl font-serif font-bold text-on-surface-variant flex items-center gap-2">
                  Revenue Trends
                  <div className="w-1.5 h-1.5 bg-secondary rounded-full"></div>
                </h3>
                <p className="text-sm text-primary/40 font-medium">Weekly fiscal performance comparison</p>
              </div>
              <select className="bg-surface-container-low border border-surface-container rounded-xl text-[10px] font-black uppercase tracking-widest py-2 px-4 outline-none text-primary/60">
                <option>Last 7 Days</option>
                <option>Last 30 Days</option>
              </select>
            </div>
            <div className="h-[300px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={data}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E5E2D9" />
                  <XAxis 
                    dataKey="day" 
                    axisLine={false} 
                    tickLine={false} 
                    tick={{ fontSize: 10, fontStyle: 'normal', fontWeight: 800, fill: '#7C8363', letterSpacing: '0.1em' }} 
                    dy={12}
                  />
                  <YAxis hide />
                  <Tooltip 
                    cursor={{ fill: '#F8F7F2' }}
                    contentStyle={{ borderRadius: '24px', border: '1px solid #E5E2D9', boxShadow: '0 20px 25px -5px rgb(0 0 0 / 0.05)', padding: '16px' }}
                  />
                  <Bar 
                    dataKey="sales" 
                    fill="#7C8363" 
                    radius={[12, 12, 12, 12]} 
                    barSize={44}
                  />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="bg-white rounded-[40px] border border-surface-container shadow-sm overflow-hidden">
            <div className="p-8 border-b border-surface-container flex justify-between items-center bg-surface-container-low/30">
              <h3 className="text-xl font-serif font-bold text-on-surface-variant">Live Transactions</h3>
              <button className="text-secondary font-bold text-[11px] uppercase tracking-widest hover:underline decoration-2 underline-offset-4">Audit History</button>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead>
                  <tr className="bg-surface-container-low/50">
                    <th className="px-8 py-5 text-[10px] font-black text-primary/50 uppercase tracking-[0.2em]">Hash ID</th>
                    <th className="px-8 py-5 text-[10px] font-black text-primary/50 uppercase tracking-[0.2em]">Customer Entity</th>
                    <th className="px-8 py-5 text-[10px] font-black text-primary/50 uppercase tracking-[0.2em]">Payload</th>
                    <th className="px-8 py-5 text-[10px] font-black text-primary/50 uppercase tracking-[0.2em]">Fiscal Value</th>
                    <th className="px-8 py-5 text-[10px] font-black text-primary/50 uppercase tracking-[0.2em]">Integrity</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-surface-container">
                  {transactions.map((row, i) => (
                    <tr key={i} className="hover:bg-surface-container-low/40 transition-colors">
                      <td className="px-8 py-6 font-bold text-on-surface-variant text-sm">{row.id}</td>
                      <td className="px-8 py-6 font-semibold text-primary/70 text-sm italic font-serif">{row.customer}</td>
                      <td className="px-8 py-6 text-xs font-bold text-primary/50 tracking-wide uppercase">{row.items_count} Units</td>
                      <td className="px-8 py-6 font-black text-on-surface text-sm font-mono">{formatRupiah(row.total_amount)}</td>
                      <td className="px-8 py-6">
                        <span className={`px-3 py-1 rounded-lg text-[10px] font-black uppercase tracking-widest ${
                          row.status === 'PAID' ? 'bg-green-100 text-green-700' : 'bg-orange-100 text-orange-700'
                        }`}>
                          {row.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                  {transactions.length === 0 && (
                    <tr>
                      <td colSpan={5} className="px-8 py-20 text-center text-primary/30 uppercase tracking-[0.2em] font-black">No transaction data on record</td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        <div className="space-y-8">
          <div className="bg-white p-8 rounded-[40px] border border-surface-container shadow-sm">
            <h3 className="text-xl font-serif font-bold text-on-surface-variant mb-8">System Operations</h3>
            <div className="space-y-5">
              <button className="w-full flex items-center gap-5 p-5 rounded-[28px] border-2 border-primary bg-primary text-white hover:opacity-90 transition-all shadow-xl shadow-primary/20">
                <div className="w-12 h-12 rounded-2xl bg-white/10 flex items-center justify-center">
                  <PlusCircle size={22} />
                </div>
                <div className="text-left">
                  <p className="font-bold text-sm tracking-wide">Manual Checkout</p>
                  <p className="text-[10px] text-white/60 font-black uppercase tracking-widest mt-0.5">Terminal A-1</p>
                </div>
              </button>
              <button className="w-full flex items-center gap-5 p-5 rounded-[28px] border border-surface-container bg-surface-container-low/30 text-on-surface-variant hover:bg-surface-container-low transition-all">
                <div className="w-12 h-12 rounded-2xl bg-white flex items-center justify-center border border-surface-container shadow-sm">
                  <ShoppingCart className="text-primary" size={22} />
                </div>
                <div className="text-left">
                  <p className="font-bold text-sm tracking-wide">Supply Intake</p>
                  <p className="text-[10px] text-primary/40 font-black uppercase tracking-widest mt-0.5">Inventory Core</p>
                </div>
              </button>
            </div>
          </div>

          <div className="bg-primary text-white p-10 rounded-[48px] relative overflow-hidden group shadow-2xl shadow-primary/30 min-h-[300px] flex flex-col justify-end">
            <div className="absolute -right-16 -top-16 opacity-5 pointer-events-none group-hover:scale-110 transition-transform duration-1000">
              <Barcode size={300} />
            </div>
            <div className="relative">
              <div className="w-14 h-14 bg-white/10 backdrop-blur-md rounded-2xl flex items-center justify-center mb-8 border border-white/20">
                <HelpCircle className="text-secondary" size={28} />
              </div>
              <span className="text-[11px] font-black text-secondary uppercase tracking-[0.3em] mb-3 block">Expert Insight</span>
              <p className="font-serif italic text-2xl leading-relaxed mb-6">Optimized scan patterns detected. Auto-focus is currently active.</p>
              <button className="text-[11px] font-black text-white hover:text-secondary transition-colors underline decoration-2 underline-offset-4 uppercase tracking-[0.2em]">
                System Documentation
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
