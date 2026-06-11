import { useState, useEffect, FormEvent, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Package, 
  Search, 
  Filter, 
  ArrowUpDown, 
  Edit3, 
  Trash2, 
  ChevronLeft, 
  ChevronRight,
  Warehouse,
  Zap,
  X,
  Plus,
  Maximize
} from 'lucide-react';

import Scanner from '../components/Scanner';
import { formatRupiah } from '../lib/format';

export default function Inventory() {
  const [products, setProducts] = useState<any[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isScannerOpen, setIsScannerOpen] = useState(false);
  const [scanResult, setScanResult] = useState<string | null>(null);
  const [newItem, setNewItem] = useState({
    name: '',
    category: 'COFFEE',
    price: '',
    stock: '',
    img: ''
  });

  const fetchProducts = () => {
    fetch('/api/products')
      .then(res => res.json())
      .then(data => setProducts(data))
      .catch(err => console.error('Failed to fetch products:', err));
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const handleCreate = async (e: FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch('/api/products', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...newItem,
          price: Number(newItem.price),
          stock: Number(newItem.stock)
        })
      });
      if (res.ok) {
        setIsModalOpen(false);
        setNewItem({ name: '', category: 'COFFEE', price: '', stock: '', img: '' });
        fetchProducts();
      }
    } catch (err) {
      console.error('Failed to create product:', err);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to decommission this resource?')) return;
    try {
      const res = await fetch(`/api/products/${id}`, { method: 'DELETE' });
      if (res.ok) fetchProducts();
    } catch (err) {
      console.error('Failed to delete product:', err);
    }
  };

  const handleUpdateStock = async (id: string, currentStock: number) => {
    const newStock = prompt('Enter new capacity level:', currentStock.toString());
    if (newStock === null) return;
    
    try {
      const res = await fetch(`/api/products/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ stock: Number(newStock) })
      });
      if (res.ok) fetchProducts();
    } catch (err) {
      console.error('Failed to update stock:', err);
    }
  };

  const handleScanSuccess = useCallback((text: string) => {
    setScanResult(text);
  }, []);

  const handleScanFailure = useCallback((err: any) => {
    // quiet fail
  }, []);

  const totalValue = products.reduce((acc, p) => acc + (p.price * p.stock), 0);

  return (
    <div className="space-y-10">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <h1 className="text-4xl font-serif font-bold text-on-surface-variant flex items-center gap-4">
            Stock Registry
            <div className="h-0.5 w-12 bg-secondary rounded-full hidden md:block"></div>
          </h1>
          <p className="text-primary/50 mt-2 font-medium">Global resource monitoring across distributed warehouse sectors.</p>
        </div>
        <div className="flex gap-4">
          <button 
            onClick={() => setIsScannerOpen(true)}
            className="bg-surface-container-low text-primary px-6 py-3 rounded-2xl font-bold flex items-center gap-2 hover:bg-surface-container transition-all text-[11px] uppercase tracking-widest border border-surface-container"
          >
            Digital Scan
          </button>
          <button 
            onClick={() => setIsModalOpen(true)}
            className="bg-primary text-white px-8 py-3 rounded-2xl font-bold flex items-center gap-2 hover:opacity-95 transition-all text-[11px] uppercase tracking-widest shadow-xl shadow-primary/20"
          >
            Record Item
          </button>
        </div>
      </div>

      <AnimatePresence>
        {isScannerOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-6">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsScannerOpen(false)}
              className="absolute inset-0 bg-on-surface/60 backdrop-blur-md"
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative w-full max-w-lg bg-white rounded-[48px] p-10 shadow-2xl overflow-hidden"
            >
              <div className="flex justify-between items-center mb-8">
                <div>
                  <h2 className="text-3xl font-serif font-bold text-on-surface-variant italic">Neural Scanner</h2>
                  <p className="text-primary/40 text-xs font-bold uppercase tracking-widest mt-1">Syncing with visual matrix...</p>
                </div>
                <button onClick={() => setIsScannerOpen(false)} className="p-3 hover:bg-surface-container-low rounded-full transition-colors text-primary/30">
                  <X size={24} />
                </button>
              </div>

              {scanResult ? (
                <div className="space-y-6">
                  <div className="p-8 bg-surface-container-low/50 rounded-[32px] border border-dashed border-primary/20 text-center">
                    <p className="text-[10px] font-black uppercase tracking-[0.2em] text-primary/40 mb-4">Payload Decoded</p>
                    <p className="text-xl font-mono font-black text-primary">{scanResult}</p>
                  </div>
                  <button 
                    onClick={() => {
                      setSearchTerm(scanResult);
                      setIsScannerOpen(false);
                      setScanResult(null);
                    }}
                    className="w-full bg-primary text-white font-black py-5 rounded-[24px] text-[11px] uppercase tracking-[0.2em] shadow-xl shadow-primary/20 hover:opacity-90 transition-all flex items-center justify-center gap-3"
                  >
                    Locate in Registry
                  </button>
                  <button 
                    onClick={() => setScanResult(null)}
                    className="w-full text-primary/40 font-black py-2 text-[10px] uppercase tracking-[0.2em]"
                  >
                    Scan Another Node
                  </button>
                </div>
              ) : (
                <div className="space-y-8">
                  <Scanner 
                    onScanSuccess={handleScanSuccess}
                    onScanFailure={handleScanFailure}
                  />
                  <div className="flex items-center gap-4 p-5 bg-secondary/5 rounded-2xl border border-secondary/10">
                    <Maximize className="text-secondary" size={20} />
                    <p className="text-[10px] font-bold text-on-surface-variant leading-relaxed">
                      Position the identifier code within the prism boundaries for optimal synchronization.
                    </p>
                  </div>
                </div>
              )}
            </motion.div>
          </div>
        )}

        {isModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-6">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsModalOpen(false)}
              className="absolute inset-0 bg-on-surface/40 backdrop-blur-sm"
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative w-full max-w-xl bg-white rounded-[48px] p-10 shadow-2xl overflow-hidden"
            >
              <div className="flex justify-between items-center mb-10">
                <h2 className="text-3xl font-serif font-bold text-on-surface-variant italic">New Resource Registry</h2>
                <button onClick={() => setIsModalOpen(false)} className="p-3 hover:bg-surface-container-low rounded-full transition-colors text-primary/30">
                  <X size={24} />
                </button>
              </div>

              <form onSubmit={handleCreate} className="space-y-6">
                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase tracking-widest text-primary/40 px-2">Identity Name</label>
                  <input 
                    required
                    type="text" 
                    placeholder="E.g. Vintage Leather Jacket"
                    className="w-full px-6 py-4 bg-surface-container-low/50 border border-surface-container rounded-[24px] outline-none focus:ring-4 focus:ring-primary/5 focus:border-primary transition-all font-medium text-sm"
                    value={newItem.name}
                    onChange={e => setNewItem({...newItem, name: e.target.value})}
                  />
                </div>

                <div className="grid grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-[10px] font-black uppercase tracking-widest text-primary/40 px-2">Matrix Sector</label>
                    <select 
                      className="w-full px-6 py-4 bg-surface-container-low/50 border border-surface-container rounded-[24px] outline-none focus:ring-4 focus:ring-primary/5 focus:border-primary transition-all font-medium text-sm appearance-none"
                      value={newItem.category}
                      onChange={e => setNewItem({...newItem, category: e.target.value})}
                    >
                      <option value="COFFEE">COFFEE</option>
                      <option value="EQUIPMENT">EQUIPMENT</option>
                      <option value="LIFESTYLE">LIFESTYLE</option>
                      <option value="APPAREL">APPAREL</option>
                    </select>
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-black uppercase tracking-widest text-primary/40 px-2">Fiscal Evaluation</label>
                    <input 
                      required
                      type="number" 
                      placeholder="Amount in IDR"
                      className="w-full px-6 py-4 bg-surface-container-low/50 border border-surface-container rounded-[24px] outline-none focus:ring-4 focus:ring-primary/5 focus:border-primary transition-all font-medium text-sm"
                      value={newItem.price}
                      onChange={e => setNewItem({...newItem, price: e.target.value})}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-[10px] font-black uppercase tracking-widest text-primary/40 px-2">Initial Capacity</label>
                    <input 
                      required
                      type="number" 
                      placeholder="Units"
                      className="w-full px-6 py-4 bg-surface-container-low/50 border border-surface-container rounded-[24px] outline-none focus:ring-4 focus:ring-primary/5 focus:border-primary transition-all font-medium text-sm"
                      value={newItem.stock}
                      onChange={e => setNewItem({...newItem, stock: e.target.value})}
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-black uppercase tracking-widest text-primary/40 px-2">Interface Alias (Optional URL)</label>
                    <input 
                      type="text" 
                      placeholder="Image HTTP Payload"
                      className="w-full px-6 py-4 bg-surface-container-low/50 border border-surface-container rounded-[24px] outline-none focus:ring-4 focus:ring-primary/5 focus:border-primary transition-all font-medium text-sm text-primary/40 italic"
                      value={newItem.img}
                      onChange={e => setNewItem({...newItem, img: e.target.value})}
                    />
                  </div>
                </div>

                <div className="pt-6">
                  <button type="submit" className="w-full bg-primary text-white font-black py-5 rounded-[24px] text-[11px] uppercase tracking-[0.2em] shadow-xl shadow-primary/20 hover:opacity-90 transition-all flex items-center justify-center gap-3 active:scale-[0.98]">
                    <Plus size={18} />
                    Integrate Resource
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {[
          { label: 'Total Catalog', value: products.length, change: '+12%', color: 'text-on-surface-variant', labelColor: 'text-primary/40' },
          { label: 'Resource Alerts', value: products.filter(p => p.stock < 10).length, change: 'Action', color: 'text-secondary', labelColor: 'text-primary/40' },
          { label: 'Voided Stock', value: products.filter(p => p.stock === 0).length, change: 'Critical', color: 'text-on-surface-variant', labelColor: 'text-primary/40' },
          { label: 'Asset Valuation', value: formatRupiah(totalValue), change: 'Live', color: 'text-primary', labelColor: 'text-primary/40' },
        ].map((stat, i) => (
          <div key={i} className="bg-white p-7 rounded-[32px] border border-surface-container shadow-sm flex flex-col gap-3 group hover:border-primary/20 transition-colors">
            <p className={`text-[10px] font-black uppercase tracking-[0.2em] ${stat.labelColor}`}>{stat.label}</p>
            <div className="flex items-end gap-3">
              <span className={`text-3xl font-serif font-bold ${stat.color}`}>{stat.value}</span>
              <span className={`text-[10px] font-black px-2 py-1 rounded-lg ${i === 1 ? 'bg-secondary/10 text-secondary' : 'bg-primary/10 text-primary'} uppercase tracking-widest`}>
                {stat.change}
              </span>
            </div>
          </div>
        ))}
      </div>

      <div className="bg-white p-5 rounded-[32px] border border-surface-container shadow-sm flex flex-wrap items-center gap-5">
        <div className="flex-1 min-w-[300px] relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-primary/30" size={20} />
          <input 
            type="text" 
            placeholder="Search catalog by identity, serial, or sector..."
            className="w-full pl-12 pr-6 py-3.5 bg-surface-container-low/50 border border-surface-container rounded-[20px] text-sm focus:ring-4 focus:ring-primary/5 focus:border-primary outline-none transition-all placeholder:text-primary/30 font-medium"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <div className="flex items-center gap-3">
          <button className="flex items-center gap-3 px-5 py-3.5 bg-white border border-surface-container rounded-[20px] text-[11px] font-bold uppercase tracking-widest text-primary/60 hover:bg-surface-container-low transition-all">
            <Filter size={16} />
            Sector
          </button>
          <button className="flex items-center gap-3 px-5 py-3.5 bg-white border border-surface-container rounded-[20px] text-[11px] font-bold uppercase tracking-widest text-primary/60 hover:bg-surface-container-low transition-all">
            <ArrowUpDown size={16} />
            Sequence
          </button>
        </div>
      </div>

      <div className="bg-white rounded-[40px] border border-surface-container shadow-sm overflow-hidden mb-12">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-surface-container-low/30 border-b border-surface-container">
                <th className="px-8 py-6 text-[10px] font-black text-primary/50 uppercase tracking-[0.2em]">Resource Identity</th>
                <th className="px-8 py-6 text-[10px] font-black text-primary/50 uppercase tracking-[0.2em]">Serial Hash</th>
                <th className="px-8 py-6 text-[10px] font-black text-primary/50 uppercase tracking-[0.2em]">Sector</th>
                <th className="px-8 py-6 text-[10px] font-black text-primary/50 uppercase tracking-[0.2em]">Capacity</th>
                <th className="px-8 py-6 text-[10px] font-black text-primary/50 uppercase tracking-[0.2em]">Fiscal Rating</th>
                <th className="px-8 py-6 text-[10px] font-black text-primary/50 uppercase tracking-[0.2em] text-right">Ops</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-surface-container">
              {products.map((p) => (
                <tr key={p.id} className="hover:bg-surface-container-low/20 transition-all group">
                  <td className="px-8 py-6">
                    <div className="flex items-center gap-5">
                      <div className="w-16 h-16 rounded-2xl bg-surface-container-low flex-shrink-0 overflow-hidden border border-surface-container shadow-sm group-hover:scale-105 transition-transform">
                        <img src={p.img} alt={p.name} className="w-full h-full object-cover" />
                      </div>
                      <div>
                        <p className="text-sm font-bold text-on-surface-variant leading-tight">{p.name}</p>
                        <p className="text-[10px] text-primary/40 font-bold uppercase tracking-widest mt-2">Audit: {p.time}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-8 py-6 font-mono text-[11px] text-primary/40 font-bold">{p.id}</td>
                  <td className="px-8 py-6">
                    <span className="px-3 py-1.5 bg-surface-container-low text-primary text-[10px] font-black rounded-lg uppercase tracking-widest border border-surface-container">
                      {p.category}
                    </span>
                  </td>
                  <td className="px-8 py-6">
                    <div className="flex items-center gap-4">
                      <span className={`text-[13px] font-black ${p.stock < 10 ? 'text-secondary' : 'text-on-surface-variant'}`}>{p.stock}</span>
                      <div className="w-24 h-2 bg-surface-container-low rounded-full overflow-hidden border border-surface-container">
                        <div className={`${p.stock < 10 ? 'bg-secondary' : 'bg-primary'} h-full rounded-full`} style={{ width: `${Math.min(100, p.stock)}%` }}></div>
                      </div>
                    </div>
                  </td>
                  <td className="px-8 py-6 font-black text-on-surface text-sm font-mono">{formatRupiah(p.price)}</td>
                  <td className="px-8 py-6 text-right">
                    <div className="flex items-center justify-end gap-2">
                      <button 
                        onClick={() => handleUpdateStock(p.id, p.stock)}
                        className="p-2.5 text-primary/40 hover:text-primary hover:bg-surface-container-low rounded-xl transition-all"
                      >
                        <Edit3 size={18} />
                      </button>
                      <button 
                        onClick={() => handleDelete(p.id)}
                        className="p-2.5 text-primary/40 hover:text-error hover:bg-error/5 rounded-xl transition-all"
                      >
                        <Trash2 size={18} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="px-8 py-6 border-t border-surface-container flex items-center justify-between bg-surface-container-low/10">
          <p className="text-[11px] font-bold text-primary/40 uppercase tracking-widest">Displaying Sector Data <span className="text-primary">1-4</span> of <span className="text-primary">1,248</span></p>
          <div className="flex items-center gap-3">
            <button className="p-2 bg-white border border-surface-container rounded-xl text-primary/30 hover:bg-surface-container-low disabled:opacity-20" disabled>
              <ChevronLeft size={20} />
            </button>
            <button className="w-10 h-10 rounded-xl bg-primary text-white text-xs font-black shadow-md shadow-primary/20">1</button>
            <button className="w-10 h-10 rounded-xl text-primary/40 text-xs font-black hover:bg-surface-container-low">2</button>
            <button className="p-2 bg-white border border-surface-container rounded-xl text-primary/30 hover:bg-surface-container-low">
              <ChevronRight size={20} />
            </button>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pb-12">
        <div className="md:col-span-2 bg-white rounded-[40px] border border-surface-container p-8 shadow-sm">
          <div className="flex items-center justify-between mb-10">
            <div>
              <h3 className="text-xl font-serif font-bold text-on-surface-variant">Infrastructure Load</h3>
              <p className="text-sm text-primary/40 font-medium">Real-time sector capacity utilization</p>
            </div>
            <div className="w-12 h-12 bg-surface-container-low rounded-2xl flex items-center justify-center text-primary/40">
              <Warehouse size={22} />
            </div>
          </div>
          <div className="space-y-6">
            {[
              { label: 'Digital Archive (Sector A)', value: 88, color: 'bg-primary' },
              { label: 'Physical Repository (Sector B)', value: 42, color: 'bg-primary/40' },
              { label: 'Temporary Buffer Zone', value: 12, color: 'bg-secondary' }
            ].map((zone, i) => (
              <div key={i}>
                <div className="flex justify-between text-[11px] mb-3 uppercase tracking-widest font-black">
                  <span className="text-primary/60">{zone.label}</span>
                  <span className="text-on-surface-variant">{zone.value}% Capacity</span>
                </div>
                <div className="w-full h-3 bg-surface-container-low rounded-full overflow-hidden border border-surface-container">
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: `${zone.value}%` }}
                    transition={{ duration: 1.5, ease: 'circOut' }}
                    className={`${zone.color} h-full rounded-full`}
                  ></motion.div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-primary text-white rounded-[40px] p-10 flex flex-col justify-between shadow-2xl shadow-primary/30 relative overflow-hidden group">
          <div className="absolute -right-12 -bottom-12 opacity-5 pointer-events-none group-hover:scale-110 transition-transform duration-1000">
            <Zap size={200} />
          </div>
          <div className="relative">
            <div className="w-14 h-14 bg-white/10 backdrop-blur-md rounded-2xl flex items-center justify-center mb-8 border border-white/20">
              <Zap className="text-secondary" size={28} />
            </div>
            <h3 className="text-2xl font-serif font-bold italic mb-4">Neural Hub Optimization</h3>
            <p className="text-sm text-white/70 leading-relaxed font-medium">Activate predictive restocking protocols to minimize supply chain latency by 32% using our cloud core.</p>
          </div>
          <button className="mt-8 bg-white text-primary font-bold py-4 px-8 rounded-2xl text-[11px] uppercase tracking-widest self-start hover:opacity-90 transition-all shadow-xl active:scale-95">
            Optimize Core
          </button>
        </div>
      </div>
    </div>
  );
}
