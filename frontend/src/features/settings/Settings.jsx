import React, { useState } from 'react';
import { 
  Settings as SettingsIcon, Globe, Shield, CreditCard, 
  Monitor, Palette, Bell, Save, Upload, User, Lock, Mail 
} from 'lucide-react';
import { motion } from 'framer-motion';

function Settings() {
  const [activeSubTab, setActiveSubTab] = useState('general');

  const tabs = [
    { id: 'general', name: 'General Settings', icon: <SettingsIcon size={18} /> },
    { id: 'security', name: 'Security & Profile', icon: <Shield size={18} /> },
    { id: 'billing', name: 'HP & Billing', icon: <CreditCard size={18} /> },
    { id: 'appearance', name: 'System UX', icon: <Palette size={18} /> },
  ];

  return (
    <div className="h-full flex flex-col space-y-6 anti-gravity p-2 overflow-hidden">
      <div>
        <h2 className="text-3xl font-bold gradient-text underline decoration-primary/20 decoration-4 underline-offset-8">Neural Configuration</h2>
        <p className="text-white/40 mt-3 font-medium">Fine-tune your Anti-Gravity POS experience. Synchronize your parameters.</p>
      </div>

      <div className="flex-1 flex flex-col md:flex-row gap-6 min-h-0">
        {/* Navigation */}
        <div className="w-full md:w-64 flex flex-col space-y-2 shrink-0">
          {tabs.map(tab => (
            <button
                key={tab.id}
                onClick={() => setActiveSubTab(tab.id)}
                className={`flex items-center space-x-4 px-6 py-4 rounded-2xl transition-all ${activeSubTab === tab.id ? 'bg-primary shadow-neon-primary text-white font-black' : 'glass bg-white/[0.03] text-white/40 hover:text-white/70 border-none'}`}
            >
                {tab.icon}
                <span className="text-xs uppercase tracking-widest">{tab.name}</span>
            </button>
          ))}
        </div>

        {/* Content Area */}
        <div className="flex-1 glass-card p-10 border-none bg-white/[0.02] flex flex-col overflow-y-auto custom-scrollbar">
          {activeSubTab === 'general' && (
            <div className="space-y-8 animate-in fade-in slide-in-from-right-4">
                <div className="flex items-center space-x-4 mb-4">
                    <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center text-primary-glow">
                        <Globe size={24} />
                    </div>
                    <h3 className="text-xl font-bold">System Identity</h3>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    <div className="space-y-4">
                        <label className="text-[10px] text-white/30 font-black uppercase tracking-widest ml-1">System Name</label>
                        <input 
                            type="text" 
                            className="w-full glass bg-white/5 border-none px-6 py-4 rounded-2xl focus:ring-1 ring-primary/40 outline-none text-sm transition-all shadow-inner" 
                            defaultValue="Anti-Gravity POS"
                        />
                    </div>
                    <div className="space-y-4">
                        <label className="text-[10px] text-white/30 font-black uppercase tracking-widest ml-1">Registration Number</label>
                        <input 
                            type="text" 
                            className="w-full glass bg-white/5 border-none px-6 py-4 rounded-2xl focus:ring-1 ring-primary/40 outline-none text-sm transition-all shadow-inner" 
                            defaultValue="REG-AG-2026-X"
                        />
                    </div>
                </div>

                <div className="flex items-center justify-between p-8 glass-card border-primary/20 bg-primary/5 rounded-3xl group relative overflow-hidden">
                    <div className="flex items-center space-x-6 relative z-10">
                        <div className="w-20 h-20 rounded-2xl bg-white/5 flex items-center justify-center border-2 border-dashed border-white/20 group-hover:border-primary/50 transition-colors cursor-pointer">
                            <Upload className="text-white/20 group-hover:text-primary-glow transition-colors" />
                        </div>
                        <div>
                            <h4 className="font-black text-lg">System Nexus Logo</h4>
                            <p className="text-white/30 text-xs font-medium mt-1">PNG, SVG or WEBP. Max size 2MB.</p>
                        </div>
                    </div>
                    <button className="px-8 py-3 bg-white/5 hover:bg-white/10 rounded-xl border border-white/10 font-bold text-xs uppercase tracking-widest transition-all relative z-10">UPLOAD NEW</button>
                    <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full blur-[40px] opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>
            </div>
          )}

          {activeSubTab === 'security' && (
            <div className="space-y-8 animate-in fade-in slide-in-from-right-4">
                <div className="flex items-center space-x-4 mb-4">
                    <div className="w-12 h-12 bg-secondary/10 rounded-xl flex items-center justify-center text-secondary-glow">
                        <Shield size={24} />
                    </div>
                    <h3 className="text-xl font-bold">Neural Security</h3>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    <div className="space-y-4">
                        <label className="text-[10px] text-white/30 font-black uppercase tracking-widest ml-1 flex items-center">
                            <User className="mr-2" size={12} /> Display Identity
                        </label>
                        <input 
                            type="text" 
                            className="w-full glass bg-white/5 border-none px-6 py-4 rounded-2xl focus:ring-1 ring-primary/40 outline-none text-sm transition-all shadow-inner" 
                            defaultValue="Anti-Gravity Admin"
                        />
                    </div>
                    <div className="space-y-4">
                        <label className="text-[10px] text-white/30 font-black uppercase tracking-widest ml-1 flex items-center">
                            <Mail className="mr-2" size={12} /> Contact Node (Email)
                        </label>
                        <input 
                            type="email" 
                            className="w-full glass bg-white/5 border-none px-6 py-4 rounded-2xl focus:ring-1 ring-primary/40 outline-none text-sm transition-all shadow-inner" 
                            defaultValue="admin@gmail.com"
                        />
                    </div>
                </div>

                <div className="space-y-6 pt-6 mt-6 border-t border-white/5">
                    <h4 className="font-black text-xs uppercase tracking-[0.2em] text-white/20">Change Access Protocols</h4>
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                         <div className="space-y-4">
                            <label className="text-[10px] text-white/30 font-black uppercase tracking-widest ml-1 flex items-center">
                                <Lock className="mr-2" size={12} /> New Password
                            </label>
                            <input 
                                type="password" 
                                className="w-full glass bg-white/5 border-none px-6 py-4 rounded-2xl focus:ring-1 ring-primary/40 outline-none text-sm transition-all shadow-inner" 
                                placeholder="Min 8 characters"
                            />
                        </div>
                        <div className="space-y-4">
                            <label className="text-[10px] text-white/30 font-black uppercase tracking-widest ml-1 flex items-center">
                                <Lock className="mr-2" size={12} /> Confirm Sequence
                            </label>
                            <input 
                                type="password" 
                                className="w-full glass bg-white/5 border-none px-6 py-4 rounded-2xl focus:ring-1 ring-primary/40 outline-none text-sm transition-all shadow-inner" 
                                placeholder="Repeat password"
                            />
                        </div>
                    </div>
                </div>
            </div>
          )}

          {/* Footer Stats/Action */}
          <div className="mt-16 pt-10 border-t border-white/5 flex items-center justify-between">
                <div className="flex items-center space-x-6">
                    <div>
                        <p className="text-[10px] text-white/20 font-black uppercase tracking-widest mb-1">Configuration Status</p>
                        <div className="flex items-center space-x-2">
                             <div className="w-2 h-2 rounded-full bg-primary-glow shadow-neon-primary animate-pulse" />
                             <span className="text-sm font-bold text-white/80">NODE_AG_STABLE_V1</span>
                        </div>
                    </div>
                </div>
                <button className="btn-primary px-12 py-4 flex items-center space-x-3 group active:scale-95 transition-all">
                    <Save size={20} className="group-hover:rotate-12 transition-transform" />
                    <span className="text-sm font-black uppercase tracking-[0.2em]">SYNCHRONIZE PARAMETERS</span>
                </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Settings;
