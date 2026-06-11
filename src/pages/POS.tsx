import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Barcode as BarcodeIcon, 
  Search, 
  User, 
  Minus, 
  Plus, 
  CreditCard, 
  Banknote, 
  QrCode,
  ChevronRight,
  Trash2,
  ShoppingCart
} from 'lucide-react';
import BarcodeScanner from '../components/BarcodeScanner.tsx';

import { formatRupiah } from '../lib/format';

export default function POS() {
  const [products, setProducts] = useState<any[]>([]);
  const [cart, setCart] = useState<{product: any, qty: number}[]>([]);
  const [showScanner, setShowScanner] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [paidAmount, setPaidAmount] = useState<number>(0);
  const [isProcessing, setIsProcessing] = useState(false);

  useEffect(() => {
    fetch('/api/products')
      .then(res => res.json())
      .then(data => setProducts(data))
      .catch(err => console.error('Failed to fetch products:', err));
  }, []);

  const addToCart = (product: any) => {
    setCart(prev => {
      const existing = prev.find(item => item.product.id === product.id);
      if (existing) {
        return prev.map(item => item.product.id === product.id ? { ...item, qty: item.qty + 1 } : item);
      }
      return [...prev, { product, qty: 1 }];
    });
    setPaidAmount(0); // Reset on cart change
  };

  const updateQty = (id: number, delta: number) => {
    setCart(prev => prev.map(item => {
      if (item.product.id === id) {
        const newQty = Math.max(0, item.qty + delta);
        return { ...item, qty: newQty };
      }
      return item;
    }).filter(item => item.qty > 0));
    setPaidAmount(0); // Reset on cart change
  };

  const subtotal = cart.reduce((acc, item) => acc + (item.product.price * item.qty), 0);
  const tax = subtotal * 0.08;
  const total = subtotal + tax;
  const change = Math.max(0, paidAmount - total);

  const filteredProducts = products.filter(p => 
    p.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    p.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleScan = useCallback((text: string) => {
    console.log("Scanned:", text);
    // Try to find product by ID
    const foundProduct = products.find(p => p.id === text || p.name.toLowerCase().includes(text.toLowerCase()));
    if (foundProduct) {
      addToCart(foundProduct);
    } else {
      // If not perfectly found, set search term
      setSearchTerm(text);
    }
    setShowScanner(false);
  }, [products]);

  const handleCheckout = async () => {
    if (cart.length === 0 || isProcessing) return;
    setIsProcessing(true);
    try {
      const res = await fetch('/api/transactions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          customer: 'Standard Consumer',
          items_count: cart.reduce((a, b) => a + b.qty, 0),
          total_amount: total,
          status: 'PAID'
        })
      });
      if (res.ok) {
        setCart([]);
        setPaidAmount(0);
        alert('Transaction Successful!');
      }
    } catch (err) {
      console.error(err);
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div className="flex gap-10 h-[calc(100vh-140px)] overflow-hidden">
      <section className="flex-1 flex flex-col gap-8 overflow-hidden">
        <div className="flex items-center justify-between gap-6">
          <div className="flex-1 relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-primary/30" size={20} />
            <input 
              type="text" 
              placeholder="Search resource hash or identity..."
              className="w-full pl-12 pr-6 py-4 bg-white border border-surface-container rounded-[24px] outline-none focus:ring-4 focus:ring-primary/5 focus:border-primary transition-all font-medium text-sm placeholder:text-primary/30"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <motion.button 
            whileTap={{ scale: 0.95 }}
            onClick={() => setShowScanner(true)}
            className="flex items-center gap-3 bg-secondary text-white px-8 py-4 rounded-[24px] font-bold shadow-xl shadow-secondary/20 hover:opacity-95 transition-all whitespace-nowrap text-[11px] uppercase tracking-widest"
          >
            <BarcodeIcon size={20} />
            <span>Optic Scan</span>
          </motion.button>
        </div>

        <div className="flex-1 overflow-y-auto pr-4 scrollbar-hide">
          <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 pb-6">
            {filteredProducts.map((p, i) => (
              <motion.div 
                key={`${p.id}-${i}`}
                whileHover={{ y: -6 }}
                onClick={() => addToCart(p)}
                className="bg-white border border-surface-container rounded-[32px] p-4 flex flex-col gap-4 group hover:border-primary/20 transition-all cursor-pointer shadow-sm"
              >
                <div className="relative aspect-square rounded-[24px] overflow-hidden bg-surface-container-low border border-surface-container/50">
                  <img src={p.img} alt={p.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                  <div className="absolute top-3 right-3 bg-white/90 backdrop-blur px-3 py-1.5 rounded-xl text-[9px] font-black text-primary uppercase tracking-widest border border-surface-container/20">
                    AV: {p.stock}
                  </div>
                </div>
                  <div>
                    <p className="text-[10px] text-primary/40 font-black uppercase tracking-[0.2em] mb-2">{p.category}</p>
                    <h3 className="font-serif font-bold text-base text-on-surface-variant leading-tight mb-2 italic">{p.name}</h3>
                    <p className="font-black text-lg text-primary">{formatRupiah(p.price)}</p>
                  </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="w-[420px] bg-white border border-surface-container rounded-[48px] shadow-2xl shadow-primary/10 flex flex-col overflow-hidden relative">
        <div className="p-10 border-b border-surface-container bg-surface-container-low/20">
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-2xl font-serif font-bold text-on-surface-variant italic">Active Session</h2>
            <span className="bg-primary/10 text-primary px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest overflow-hidden border border-primary/10">
              {cart.reduce((a, b) => a + b.qty, 0)} Units
            </span>
          </div>
          <div className="flex items-center gap-3 p-4 bg-white border border-surface-container rounded-2xl shadow-sm">
            <div className="w-10 h-10 rounded-xl bg-surface-container-low flex items-center justify-center text-primary/30">
              <User size={18} />
            </div>
            <div>
              <p className="text-[10px] text-primary/40 font-black uppercase tracking-widest">Customer Entity</p>
              <p className="text-sm font-bold text-on-surface-variant italic font-serif">Standard Consumer</p>
            </div>
            <button className="text-secondary font-black text-[10px] uppercase tracking-widest ml-auto hover:underline decoration-2 underline-offset-4">Modify</button>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-10 space-y-8 scrollbar-hide">
          <AnimatePresence initial={false}>
            {cart.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-primary/20 gap-6 py-12">
                <div className="w-24 h-24 rounded-[40px] bg-surface-container-low flex items-center justify-center border-2 border-dashed border-surface-container">
                  <ShoppingCart className="w-10 h-10" />
                </div>
                <div className="text-center">
                  <p className="text-sm font-bold text-primary/40 uppercase tracking-widest mb-1">Queue Empty</p>
                  <p className="text-xs font-medium italic font-serif">Awaiting resource intake...</p>
                </div>
              </div>
            ) : (
              cart.map((item) => (
                <motion.div 
                  layout
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  key={item.product.id} 
                  className="flex gap-5 group"
                >
                  <div className="w-20 h-20 rounded-2xl overflow-hidden bg-surface-container-low flex-shrink-0 border border-surface-container shadow-sm group-hover:scale-105 transition-transform duration-500">
                    <img src={item.product.img} alt={item.product.name} className="w-full h-full object-cover" />
                  </div>
                  <div className="flex-1 flex flex-col justify-between py-1">
                    <div className="flex justify-between gap-4">
                      <h4 className="text-sm font-bold text-on-surface-variant line-clamp-2 leading-snug font-serif italic">{item.product.name}</h4>
                      <p className="text-sm font-black text-primary font-mono">{formatRupiah(item.product.price * item.qty)}</p>
                    </div>
                    <div className="flex items-center justify-between mt-4">
                      <div className="flex items-center gap-5 bg-surface-container-low rounded-2xl px-2 py-1.5 border border-surface-container">
                        <button 
                          onClick={() => updateQty(item.product.id, -1)}
                          className="w-7 h-7 rounded-lg flex items-center justify-center bg-white text-secondary hover:bg-surface-container transition-all shadow-sm"
                        >
                          <Minus size={14} />
                        </button>
                        <span className="text-sm font-black w-4 text-center text-on-surface-variant font-mono">{item.qty}</span>
                        <button 
                          onClick={() => updateQty(item.product.id, 1)}
                          className="w-7 h-7 rounded-lg flex items-center justify-center bg-white text-secondary hover:bg-surface-container transition-all shadow-sm"
                        >
                          <Plus size={14} />
                        </button>
                      </div>
                      <button 
                        onClick={() => updateQty(item.product.id, -999)}
                        className="p-2 text-primary/20 hover:text-secondary hover:bg-secondary/5 rounded-xl transition-all"
                      >
                        <Trash2 size={18} />
                      </button>
                    </div>
                  </div>
                </motion.div>
              ))
            )}
          </AnimatePresence>
        </div>

        <div className="p-10 bg-surface-container-low/40 border-t border-surface-container space-y-6">
          <div className="space-y-3">
            <div className="flex justify-between text-[11px] font-black uppercase tracking-[0.2em] text-primary/40">
              <span>Gross Total</span>
              <span className="text-on-surface-variant font-mono">{formatRupiah(subtotal)}</span>
            </div>
            <div className="flex justify-between text-[11px] font-black uppercase tracking-[0.2em] text-primary/40">
              <span>Fiscal Surcharge (8%)</span>
              <span className="text-on-surface-variant font-mono">{formatRupiah(tax)}</span>
            </div>
          </div>
          <div className="pt-6 border-t border-surface-container flex justify-between items-end">
            <div>
              <span className="text-[12px] font-black text-secondary uppercase tracking-[0.4em] mb-1 block">Final Value</span>
              <span className="text-4xl font-serif font-bold italic text-on-surface">Total</span>
            </div>
            <span className="text-4xl font-black text-primary font-mono tracking-tighter">{formatRupiah(total)}</span>
          </div>

          <div className="space-y-4">
            <div className="flex justify-between items-center text-[10px] font-black uppercase tracking-widest text-primary/40">
              <span>Quick Cash Input</span>
              {paidAmount > 0 && <button onClick={() => setPaidAmount(0)} className="text-secondary hover:underline">Clear</button>}
            </div>
            <div className="grid grid-cols-4 gap-2">
              {[10000, 20000, 50000, 100000].map((nominal) => (
                <button
                  key={nominal}
                  onClick={() => setPaidAmount(prev => prev + nominal)}
                  className="py-3 bg-white border border-surface-container rounded-xl text-[11px] font-black text-on-surface-variant hover:bg-secondary/5 hover:border-secondary transition-all shadow-sm active:scale-95"
                >
                  {nominal / 1000}K
                </button>
              ))}
            </div>
            {paidAmount > 0 && (
              <motion.div 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-secondary/5 border border-secondary/20 rounded-2xl p-4 flex justify-between items-center"
              >
                <div>
                  <p className="text-[10px] font-black text-secondary uppercase tracking-widest">Paid Amount</p>
                  <p className="text-sm font-bold text-on-surface-variant font-mono">{formatRupiah(paidAmount)}</p>
                </div>
                <div className="text-right">
                  <p className="text-[10px] font-black text-secondary uppercase tracking-widest">Change</p>
                  <p className="text-lg font-black text-secondary font-mono">{formatRupiah(change)}</p>
                </div>
              </motion.div>
            )}
          </div>

          <div className="grid grid-cols-3 gap-3">
            {[
              { icon: Banknote, label: 'ASSET' },
              { icon: CreditCard, label: 'VOID' },
              { icon: QrCode, label: 'SCAN', onClick: () => setShowScanner(true) }
            ].map((method) => (
              <button 
                key={method.label}
                onClick={method.onClick}
                className="flex flex-col items-center justify-center py-4 bg-white border border-surface-container rounded-2xl hover:border-secondary hover:bg-secondary/5 transition-all group"
              >
                <method.icon size={22} className="mb-2 text-primary/30 group-hover:text-secondary transition-colors" />
                <span className="text-[9px] font-black tracking-widest text-primary/40 group-hover:text-secondary transition-colors">{method.label}</span>
              </button>
            ))}
          </div>

          <motion.button 
            whileHover={{ scale: 1.02, y: -2 }}
            whileTap={{ scale: 0.98 }}
            disabled={cart.length === 0 || isProcessing}
            onClick={handleCheckout}
            className="w-full bg-primary text-white py-6 rounded-[28px] font-black text-[12px] uppercase tracking-[0.3em] flex items-center justify-center gap-4 disabled:opacity-50 disabled:grayscale shadow-2xl shadow-primary/30"
          >
            <span>{isProcessing ? 'PROCESSING...' : 'Execute Final Transaction'}</span>
            <ChevronRight size={20} className="text-secondary" />
          </motion.button>
        </div>
      </section>

      {showScanner && (
        <BarcodeScanner 
          onScan={handleScan}
          onClose={() => setShowScanner(false)}
        />
      )}
    </div>
  );
}
