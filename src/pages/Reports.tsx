import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { 
  TrendingUp, 
  TrendingDown, 
  PieChart as PieIcon, 
  Download,
  Calendar,
  CheckCircle2,
  XCircle,
  Clock,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer, 
  Cell,
  PieChart,
  Pie
} from 'recharts';

const transactionData = [
  { name: 'QRIS', value: 45, color: '#26445d' },
  { name: 'Transfer', value: 30, color: '#29657e' },
  { name: 'Cash', value: 25, color: '#abcae8' },
];

import { formatRupiah } from '../lib/format';

export default function Reports() {
  const [dbTransactions, setDbTransactions] = useState<any[]>([]);

  useEffect(() => {
    fetch('/api/transactions')
      .then(res => res.json())
      .then(data => setDbTransactions(data))
      .catch(err => console.error('Failed to fetch transactions:', err));
  }, []);

  const totalIncome = dbTransactions.reduce((acc, t) => acc + t.total_amount, 0);
  const totalExpenses = totalIncome * 0.35; // Mock expense
  const netProfit = totalIncome - totalExpenses;

  return (
    <div className="space-y-8 pb-12">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-primary">Financial Reports</h1>
          <p className="text-sm text-slate-500">Real-time overview of your store's fiscal performance.</p>
        </div>
        <div className="flex items-center bg-white p-1 rounded-full border border-slate-200 shadow-sm">
          {['Today', 'Week', 'Month'].map((btn) => (
            <button 
              key={btn}
              className={`px-5 py-2 rounded-full text-xs font-bold transition-all ${
                btn === 'Month' ? 'bg-primary text-white shadow-md' : 'text-slate-500 hover:bg-slate-50'
              }`}
            >
              {btn}
            </button>
          ))}
          <div className="h-4 w-px bg-slate-200 mx-2"></div>
          <button className="p-2 rounded-full text-slate-500 hover:bg-slate-50">
            <Calendar size={18} />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-xl border border-slate-200 relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-24 h-24 bg-blue-50 rounded-bl-full -mr-8 -mt-8"></div>
          <div className="relative">
            <div className="flex items-center justify-between mb-4">
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Total Income</span>
              <div className="bg-blue-100 text-blue-600 p-2 rounded-lg">
                <TrendingUp size={20} />
              </div>
            </div>
            <div className="text-3xl font-extrabold text-primary mb-2">{formatRupiah(totalIncome)}</div>
            <div className="flex items-center gap-1 text-[11px] text-green-600 font-bold">
              <TrendingUp size={14} />
              12.5% vs last month
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl border border-slate-200 relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-24 h-24 bg-slate-50 rounded-bl-full -mr-8 -mt-8"></div>
          <div className="relative">
            <div className="flex items-center justify-between mb-4">
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Total Expenses</span>
              <div className="bg-slate-100 text-slate-600 p-2 rounded-lg">
                <TrendingDown size={20} />
              </div>
            </div>
            <div className="text-3xl font-extrabold text-primary mb-2">{formatRupiah(totalExpenses)}</div>
            <div className="flex items-center gap-1 text-[11px] text-red-500 font-bold">
              <TrendingDown size={14} />
              4.2% vs last month
            </div>
          </div>
        </div>

        <div className="bg-primary text-white p-6 rounded-xl relative overflow-hidden shadow-lg">
          <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-white/10 rounded-full blur-2xl"></div>
          <div className="relative">
            <div className="flex items-center justify-between mb-4">
              <span className="text-[10px] font-bold text-blue-100 uppercase tracking-widest">Net Profit</span>
              <div className="bg-white/20 text-white p-2 rounded-lg">
                <PieIcon size={20} />
              </div>
            </div>
            <div className="text-3xl font-extrabold text-white mb-2">{formatRupiah(netProfit)}</div>
            <div className="flex items-center gap-1 text-[11px] text-blue-200 font-bold">
              <CheckCircle2 size={14} />
              Healthy Margin (67%)
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="bg-white p-8 rounded-xl border border-slate-200 shadow-sm flex flex-col items-center">
          <h3 className="text-lg font-bold text-primary w-full text-left mb-8">Payment Methods</h3>
          <div className="h-48 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={transactionData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {transactionData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="mt-8 w-full space-y-4">
            {transactionData.map((item) => (
              <div key={item.name} className="flex items-center justify-between text-sm">
                <div className="flex items-center gap-3">
                  <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }}></div>
                  <span className="font-medium text-slate-600">{item.name}</span>
                </div>
                <span className="font-bold text-slate-900">{item.value}%</span>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-2 bg-white rounded-xl border border-slate-200 flex flex-col shadow-sm">
          <div className="p-6 border-b border-slate-100 flex items-center justify-between">
            <h3 className="text-lg font-bold text-primary">Detailed Transactions</h3>
            <button className="text-xs font-bold text-secondary hover:underline flex items-center gap-2">
              Export CSV
              <Download size={14} />
            </button>
          </div>
          <div className="overflow-x-auto flex-1">
            <table className="w-full text-left">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-100">
                  <th className="px-6 py-4 text-[10px] font-bold text-slate-500 uppercase tracking-widest">Date</th>
                  <th className="px-6 py-4 text-[10px] font-bold text-slate-500 uppercase tracking-widest">ID</th>
                  <th className="px-6 py-4 text-[10px] font-bold text-slate-500 uppercase tracking-widest">Method</th>
                  <th className="px-6 py-4 text-[10px] font-bold text-slate-500 uppercase tracking-widest">Amount</th>
                  <th className="px-6 py-4 text-[10px] font-bold text-slate-500 uppercase tracking-widest">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {dbTransactions.map((tx) => (
                  <tr key={tx.id} className="hover:bg-slate-50 transition-colors">
                    <td className="px-6 py-4 text-[13px] text-slate-600">
                      {new Date(tx.created_at).toLocaleDateString('id-ID', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' })}
                    </td>
                    <td className="px-6 py-4 text-[13px] font-bold text-primary">{tx.id}</td>
                    <td className="px-6 py-4">
                      <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-slate-100 text-slate-700 text-[10px] font-bold">
                        SYSTEM
                      </span>
                    </td>
                    <td className="px-6 py-4 text-[13px] font-bold text-slate-900">{formatRupiah(tx.total_amount)}</td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        {tx.status === 'PAID' && <CheckCircle2 size={14} className="text-emerald-500" />}
                        <span className={`text-[11px] font-bold uppercase tracking-wide
                          ${tx.status === 'PAID' ? 'text-emerald-600' : 'text-amber-600'}
                        `}>
                          {tx.status}
                        </span>
                      </div>
                    </td>
                  </tr>
                ))}
                {dbTransactions.length === 0 && (
                  <tr>
                    <td colSpan={5} className="px-6 py-20 text-center text-slate-400 font-bold uppercase tracking-widest text-[10px]">No records found</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
          <div className="p-4 bg-slate-50 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-500">
            <span>Showing 5 of 124 transactions</span>
            <div className="flex px-1 gap-2">
              <button className="p-1 hover:text-primary transition-colors"><ChevronLeft size={16} /></button>
              <button className="p-1 hover:text-primary transition-colors"><ChevronRight size={16} /></button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
