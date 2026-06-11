import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { 
  Users as UsersIcon, 
  UserPlus, 
  Search, 
  Filter, 
  MoreVertical,
  Mail,
  Shield,
  Circle
} from 'lucide-react';

export default function Users() {
  const [users, setUsers] = useState<any[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    fetch('/api/users')
      .then(res => res.json())
      .then(data => {
        setUsers(data);
        setIsLoading(false);
      })
      .catch(err => {
        console.error('Failed to fetch users:', err);
        setIsLoading(false);
      });
  }, []);

  const filteredUsers = users.filter(user => 
    user.username.toLowerCase().includes(searchTerm.toLowerCase()) ||
    user.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-10">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <h1 className="text-4xl font-serif font-bold text-on-surface-variant flex items-center gap-4">
            User Personnel
            <div className="h-0.5 w-12 bg-secondary rounded-full hidden md:block"></div>
          </h1>
          <p className="text-primary/50 mt-2 font-medium">Manage access protocols and personnel permissions for the RetailPro ecosystem.</p>
        </div>
        <button className="bg-primary text-white px-8 py-3 rounded-2xl font-bold flex items-center gap-2 hover:opacity-95 transition-all text-[11px] uppercase tracking-widest shadow-xl shadow-primary/20">
          <UserPlus size={16} />
          Register Agent
        </button>
      </div>

      <div className="bg-white p-5 rounded-[32px] border border-surface-container shadow-sm flex flex-wrap items-center gap-5">
        <div className="flex-1 min-w-[300px] relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-primary/30" size={20} />
          <input 
            type="text" 
            placeholder="Search personnel by identity or email matrix..."
            className="w-full pl-12 pr-6 py-3.5 bg-surface-container-low/50 border border-surface-container rounded-[20px] text-sm focus:ring-4 focus:ring-primary/5 focus:border-primary outline-none transition-all placeholder:text-primary/30 font-medium"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <div className="flex items-center gap-3">
          <button className="flex items-center gap-3 px-5 py-3.5 bg-white border border-surface-container rounded-[20px] text-[11px] font-bold uppercase tracking-widest text-primary/60 hover:bg-surface-container-low transition-all">
            <Filter size={16} />
            Privilege Level
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {isLoading ? (
          <div className="col-span-full py-20 text-center text-primary/30 uppercase tracking-[0.2em] font-black italic">Syncing personnel data...</div>
        ) : (
          filteredUsers.map((user) => (
            <motion.div 
              key={user.id}
              whileHover={{ y: -5 }}
              className="bg-white p-8 rounded-[40px] border border-surface-container shadow-sm group hover:border-primary/20 transition-all"
            >
              <div className="flex justify-between items-start mb-6">
                <div className="w-16 h-16 rounded-2xl bg-surface-container-low flex items-center justify-center text-primary/40 border border-surface-container shadow-inner">
                  <UsersIcon size={28} />
                </div>
                <button className="p-2 text-primary/20 hover:text-primary hover:bg-surface-container-low rounded-xl transition-all">
                  <MoreVertical size={20} />
                </button>
              </div>

              <div className="mb-6">
                <h3 className="text-xl font-serif font-bold text-on-surface-variant italic">{user.username}</h3>
                <div className="flex items-center gap-2 mt-2 text-primary/40 text-xs font-semibold">
                  <Mail size={14} />
                  <span>{user.email}</span>
                </div>
              </div>

              <div className="space-y-4">
                <div className="flex justify-between items-center p-4 bg-surface-container-low/30 rounded-2xl border border-surface-container">
                  <div className="flex items-center gap-2">
                    <Shield size={14} className="text-secondary" />
                    <span className="text-[10px] font-black uppercase tracking-widest text-primary/40">Clearance</span>
                  </div>
                  <span className="text-[10px] font-black uppercase tracking-widest text-secondary bg-secondary/10 px-3 py-1 rounded-full border border-secondary/10">
                    {user.role}
                  </span>
                </div>

                <div className="flex justify-between items-center p-4 bg-surface-container-low/30 rounded-2xl border border-surface-container">
                  <div className="flex items-center gap-2">
                    <Circle size={14} className={user.status === 'ACTIVE' ? 'text-green-500 fill-green-500' : 'text-primary/20'} />
                    <span className="text-[10px] font-black uppercase tracking-widest text-primary/40">Protocol Status</span>
                  </div>
                  <span className={`text-[10px] font-black uppercase tracking-widest ${user.status === 'ACTIVE' ? 'text-green-600' : 'text-primary/40'}`}>
                    {user.status}
                  </span>
                </div>
              </div>

              <div className="mt-8 pt-6 border-t border-surface-container flex justify-between items-center text-[10px] font-bold text-primary/30 uppercase tracking-widest">
                <span>Last Access</span>
                <span>{new Date(user.last_login).toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' })}</span>
              </div>
            </motion.div>
          ))
        )}
        {!isLoading && filteredUsers.length === 0 && (
          <div className="col-span-full py-20 text-center text-primary/30 uppercase tracking-[0.2em] font-black italic">No personnel found in the matrix.</div>
        )}
      </div>
    </div>
  );
}
