import { useState, FormEvent } from 'react';
import { motion } from 'motion/react';
import { 
  Store, 
  User, 
  Lock, 
  ArrowRight, 
  CheckCircle2, 
  Database,
  ChevronDown
} from 'lucide-react';

interface LoginProps {
  onLogin: () => void;
}

export default function Login({ onLogin }: LoginProps) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [remember, setRemember] = useState(true);
  const [error, setError] = useState('');
  const [isLoggingIn, setIsLoggingIn] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError('');
    setIsLoggingIn(true);

    try {
      const res = await fetch('/api/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password })
      });
      
      const data = await res.json();
      
      if (data.success) {
        onLogin();
      } else {
        setError(data.message || 'Invalid username or password');
      }
    } catch (err) {
      setError('Connection failed. Please try again.');
    } finally {
      setIsLoggingIn(false);
    }
  };

  return (
    <div className="min-h-screen bg-surface flex flex-col items-center justify-center p-6 bg-login-texture">
      <main className="w-full max-w-[460px] flex flex-col gap-8">
        <div className="flex flex-col items-center gap-2 mb-2">
          <div className="bg-primary p-4 rounded-[28px] shadow-xl shadow-primary/20 mb-4 border-4 border-white">
            <motion.div
              animate={{ rotate: [0, 10, -10, 0] }}
              transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }}
            >
              <Store className="text-white" size={36} />
            </motion.div>
          </div>
          <h1 className="text-5xl font-serif italic font-bold text-on-surface-variant tracking-tight text-center">RetailPro</h1>
          <p className="text-primary/60 text-center px-10 leading-relaxed font-medium mt-2">
            Professional store management with a natural touch.
          </p>
        </div>

        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="bg-white border border-surface-container rounded-[40px] p-10 shadow-2xl shadow-primary/5"
        >
          <form 
            onSubmit={handleSubmit}
            className="space-y-8"
          >
            {error && (
              <motion.div 
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                className="p-4 bg-red-50 text-red-600 rounded-2xl text-xs font-bold border border-red-100 uppercase tracking-widest text-center"
              >
                {error}
              </motion.div>
            )}

            <div className="space-y-3">
              <label className="text-[10px] font-extrabold text-primary uppercase tracking-[0.2em] ml-1 opacity-60" htmlFor="username">Credentials ID</label>
              <div className="relative">
                <User className="absolute left-6 top-1/2 -translate-y-1/2 text-primary/30" size={20} />
                <input 
                  id="username"
                  type="text" 
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder="Enter employee ID"
                  required
                  className="w-full h-16 pl-14 pr-6 bg-surface-container-low border border-surface-container rounded-2xl focus:border-primary focus:ring-8 focus:ring-primary/5 outline-none transition-all font-semibold text-on-surface-variant placeholder:text-primary/20 text-base"
                />
              </div>
            </div>

            <div className="space-y-3">
              <div className="flex justify-between items-center ml-1">
                <label className="text-[10px] font-extrabold text-primary uppercase tracking-[0.2em] opacity-60" htmlFor="password">Security Key</label>
                <button type="button" className="text-[11px] font-bold text-secondary hover:opacity-80 transition-opacity">Reset Key?</button>
              </div>
              <div className="relative">
                <Lock className="absolute left-6 top-1/2 -translate-y-1/2 text-primary/30" size={20} />
                <input 
                  id="password"
                  type="password" 
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  required
                  className="w-full h-16 pl-14 pr-6 bg-surface-container-low border border-surface-container rounded-2xl focus:border-primary focus:ring-8 focus:ring-primary/5 outline-none transition-all font-semibold text-on-surface-variant placeholder:text-primary/20 text-base"
                />
              </div>
            </div>

            <div className="flex items-center gap-4 ml-1">
              <button 
                type="button"
                onClick={() => setRemember(!remember)}
                className={`w-7 h-7 rounded-lg border-2 flex items-center justify-center transition-all ${
                  remember ? 'bg-primary border-primary text-white shadow-md shadow-primary/20' : 'bg-surface-container-low border-surface-container'
                }`}
              >
                {remember && <CheckCircle2 size={16} strokeWidth={3} />}
              </button>
              <label className="text-sm font-semibold text-primary/70 cursor-pointer select-none" onClick={() => setRemember(!remember)}>
                Trust this terminal device
              </label>
            </div>

            <motion.button 
              whileHover={{ scale: 1.01, translateY: -2 }}
              whileTap={{ scale: 0.98 }}
              disabled={isLoggingIn}
              className="w-full h-16 bg-primary text-white font-bold rounded-2xl flex items-center justify-center gap-3 hover:opacity-95 transition-all shadow-xl shadow-primary/25 text-lg tracking-wide disabled:opacity-50"
              type="submit"
            >
              <span>{isLoggingIn ? 'Verifying...' : 'Access Dashboard'}</span>
              <ArrowRight size={22} />
            </motion.button>
          </form>
        </motion.div>

        <div className="flex flex-col items-center gap-8 py-4">
          <div className="flex items-center gap-6 text-primary/10">
            <hr className="w-20 border-current" />
            <span className="text-[10px] font-black tracking-[0.3em] uppercase text-primary/30">Authenticated</span>
            <hr className="w-20 border-current" />
          </div>
          
          <div className="flex items-center gap-3 px-6 py-2 bg-white/50 backdrop-blur-sm rounded-full border border-surface-container shadow-sm">
            <Database className="text-secondary" size={14} />
            <span className="text-[11px] font-bold text-primary/60 uppercase tracking-widest">Powered by SQLite Core</span>
          </div>

          <div className="text-center space-y-3 bg-surface-container-low/50 p-6 rounded-[32px] border border-surface-container border-dashed">
            <p className="text-[10px] text-primary/50 font-black uppercase tracking-widest mb-2">Personnel Access List</p>
            <div className="grid grid-cols-1 gap-2 text-[11px]">
              <div className="flex justify-between gap-8"><span className="font-bold text-primary/60 uppercase">Admin:</span> <span className="font-mono text-primary/40">admin / admin123</span></div>
              <div className="flex justify-between gap-8"><span className="font-bold text-primary/60 uppercase">Manager:</span> <span className="font-mono text-primary/40">sarah / manager123</span></div>
              <div className="flex justify-between gap-8"><span className="font-bold text-primary/60 uppercase">Cashier:</span> <span className="font-mono text-primary/40">john / cashier123</span></div>
            </div>
          </div>
            <p className="text-[12px] text-primary/40 font-semibold tracking-wide">© 2024 AuraScan Systems • v2.4.0</p>
            <div className="flex gap-8 justify-center">
              <button className="text-[11px] font-bold text-primary/30 hover:text-primary transition-colors uppercase tracking-widest">Terms</button>
              <button className="text-[11px] font-bold text-primary/30 hover:text-primary transition-colors uppercase tracking-widest">Compliance</button>
            </div>
          </div>
        </main>
      </div>
    );
}
