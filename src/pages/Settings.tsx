import { useState } from 'react';
import { motion } from 'motion/react';
import { 
  Settings as SettingsIcon, 
  Globe, 
  Bell, 
  Shield, 
  Database, 
  Cpu,
  Monitor,
  Save,
  RefreshCw,
  HardDrive
} from 'lucide-react';

export default function Settings() {
  const [activeTab, setActiveTab] = useState('SYSTEM');

  const tabs = [
    { id: 'SYSTEM', icon: Cpu, label: 'Core Config' },
    { id: 'INTERFACE', icon: Monitor, label: 'Visual Matrix' },
    { id: 'SECURITY', icon: Shield, label: 'Shield Protocols' },
    { id: 'DATABASE', icon: Database, label: 'Memory Storage' },
  ];

  return (
    <div className="space-y-10">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <h1 className="text-4xl font-serif font-bold text-on-surface-variant flex items-center gap-4">
            System Settings
            <div className="h-0.5 w-12 bg-secondary rounded-full hidden md:block"></div>
          </h1>
          <p className="text-primary/50 mt-2 font-medium">Fine-tune the RetailPro neural engine and environment variables.</p>
        </div>
        <div className="flex gap-4">
          <button className="bg-surface-container-low text-primary px-6 py-3 rounded-2xl font-bold flex items-center gap-2 hover:bg-surface-container transition-all text-[11px] uppercase tracking-widest border border-surface-container">
            <RefreshCw size={16} />
            Recalibrate
          </button>
          <button className="bg-primary text-white px-8 py-3 rounded-2xl font-bold flex items-center gap-2 hover:opacity-95 transition-all text-[11px] uppercase tracking-widest shadow-xl shadow-primary/20">
            <Save size={16} />
            Commit Changes
          </button>
        </div>
      </div>

      <div className="flex flex-col lg:flex-row gap-10">
        <aside className="lg:w-80 flex flex-col gap-2">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`
                flex items-center gap-4 p-5 rounded-[24px] transition-all duration-300 text-sm font-bold tracking-wide
                ${activeTab === tab.id 
                  ? 'bg-primary text-white shadow-xl shadow-primary/20 scale-[1.02]' 
                  : 'bg-white text-primary/40 hover:bg-surface-container-low border border-surface-container'}
              `}
            >
              <tab.icon size={20} />
              <span className="uppercase tracking-widest text-[11px] font-black">{tab.label}</span>
            </button>
          ))}
          
          <div className="mt-10 p-8 bg-surface-container-low/30 rounded-[40px] border border-surface-container border-dashed">
            <div className="flex items-center gap-3 text-secondary mb-4">
              <HardDrive size={18} />
              <span className="text-[11px] font-black uppercase tracking-widest">Disk Status</span>
            </div>
            <p className="text-[10px] text-primary/40 font-bold mb-4 uppercase tracking-[0.2em]">Neural Storage Latency: 4ms</p>
            <div className="w-full h-1.5 bg-surface-container rounded-full overflow-hidden">
              <div className="w-2/3 h-full bg-secondary rounded-full"></div>
            </div>
          </div>
        </aside>

        <main className="flex-1 space-y-8">
          <div className="bg-white p-10 rounded-[48px] border border-surface-container shadow-sm">
            <h3 className="text-2xl font-serif font-bold text-on-surface-variant italic mb-10 flex items-center gap-3">
              {tabs.find(t => t.id === activeTab)?.label}
              <div className="h-px flex-1 bg-surface-container"></div>
            </h3>

            <div className="space-y-10">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                <div className="space-y-3">
                  <label className="text-[10px] font-black text-primary/40 uppercase tracking-[0.2em] px-2">Store Identity</label>
                  <input 
                    type="text" 
                    defaultValue="RetailPro Main Branch"
                    className="w-full px-6 py-4 bg-surface-container-low/50 border border-surface-container rounded-[24px] outline-none focus:ring-4 focus:ring-primary/5 focus:border-primary transition-all font-medium text-sm"
                  />
                </div>
                <div className="space-y-3">
                  <label className="text-[10px] font-black text-primary/40 uppercase tracking-[0.2em] px-2">System Locale</label>
                  <select className="w-full px-6 py-4 bg-surface-container-low/50 border border-surface-container rounded-[24px] outline-none focus:ring-4 focus:ring-primary/5 focus:border-primary transition-all font-medium text-sm appearance-none">
                    <option>Indonesia (IDR)</option>
                    <option>United States (USD)</option>
                    <option>Europe (EUR)</option>
                  </select>
                </div>
              </div>

              <div className="p-8 rounded-[32px] bg-surface-container-low/50 border border-surface-container space-y-6">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-2xl bg-white flex items-center justify-center text-secondary border border-surface-container">
                      <Globe size={20} />
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-on-surface-variant">Public Cloud Access</h4>
                      <p className="text-xs text-primary/40 font-medium">Allow external neural nodes to sync with local core.</p>
                    </div>
                  </div>
                  <div className="w-14 h-8 bg-primary rounded-full relative p-1 cursor-pointer">
                    <div className="w-6 h-6 bg-white rounded-full absolute right-1"></div>
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-2xl bg-white flex items-center justify-center text-primary/30 border border-surface-container">
                      <Bell size={20} />
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-on-surface-variant">Personnel Alerts</h4>
                      <p className="text-xs text-primary/40 font-medium">Broadcast system notifications to secondary agents.</p>
                    </div>
                  </div>
                  <div className="w-14 h-8 bg-surface-container rounded-full relative p-1 cursor-pointer">
                    <div className="w-6 h-6 bg-white rounded-full absolute left-1"></div>
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                <label className="text-[10px] font-black text-primary/40 uppercase tracking-[0.2em] px-2 flex items-center gap-2">
                  <Shield size={14} className="text-secondary" />
                  Encryption Payload (RSA-4096)
                </label>
                <div className="p-6 bg-on-surface-variant text-white font-mono text-xs rounded-[24px] overflow-hidden opacity-90 leading-relaxed shadow-lg">
                  MIIEpAIBAAKCAQEA7V+J... [ENCRYPTED_DATA_REDACTED] ...
                  <br />
                  LAST_ROTATION: 2024-10-24 14:32:00
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
