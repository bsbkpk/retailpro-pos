import { Search, Bell, HelpCircle } from 'lucide-react';

export default function TopBar() {
  return (
    <header className="fixed top-0 right-0 left-64 h-20 bg-white/80 backdrop-blur-md border-b border-surface-container z-30 flex justify-between items-center px-8 shadow-sm">
      <div className="flex items-center gap-6 w-full max-w-xl">
        <div className="relative w-full">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-primary/40" size={18} />
          <input 
            type="text" 
            placeholder="Search resources, inventory, analytics..."
            className="w-full pl-12 pr-4 py-3 bg-surface-container-low border border-surface-container rounded-2xl text-sm focus:ring-4 focus:ring-primary/5 focus:border-primary outline-none transition-all placeholder:text-primary/30 font-medium"
          />
        </div>
      </div>

      <div className="flex items-center gap-6">
        <div className="flex items-center gap-2">
          <button className="p-3 text-primary/60 hover:bg-surface-container-low transition-all rounded-xl relative">
            <Bell size={20} />
            <span className="absolute top-3 right-3 w-2 h-2 bg-secondary rounded-full border-2 border-white shadow-sm shadow-secondary/50"></span>
          </button>
          <button className="p-3 text-primary/60 hover:bg-surface-container-low transition-all rounded-xl">
            <HelpCircle size={20} />
          </button>
        </div>
        
        <div className="h-10 w-[1px] bg-surface-container"></div>
        
        <div className="flex items-center gap-4">
          <div className="text-right">
            <div className="text-[13px] font-bold text-on-surface-variant flex items-center gap-1.5 justify-end">
              Alex Rivera
              <div className="w-1.5 h-1.5 bg-green-500 rounded-full"></div>
            </div>
            <p className="text-[10px] text-primary/50 font-bold uppercase tracking-widest mt-0.5">Store Manager</p>
          </div>
          <div className="w-11 h-11 rounded-2xl overflow-hidden border-2 border-white shadow-md shadow-primary/5 ring-1 ring-surface-container">
            <img 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuBg0vxJpy2FJt4RU4soscFFS5ta6PfB959pC3AyCUJwVUCSKtkQDxmAi05nHKJUVfdR96tJQtzn4lnwduUtDAmVyKjgBj3KP6R1hANXzmt7wgPzxG-yPCjRbnuI-npQP-uWEgIR0rEKyhJPsXb4_dBIgEYOQ-6_cRfL34X82J6v3dfPb-Clk4iAM92F0cgIeyCUKHSEf0uhEIDq8JRKGu4ych9lzeg2xsGcqKqy9FmWt5aOWUGKPzBN9gaTH9RdnmMi9yb_oEZQ8xI" 
              alt="Manager Profile"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </div>
    </header>
  );
}
