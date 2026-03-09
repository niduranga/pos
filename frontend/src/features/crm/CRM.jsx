import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchCustomers, createCustomer } from './customerSlice';
import { Plus, User, Phone, MapPin, DollarSign, Search, Edit, Trash2, Mail, MoreVertical } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

function CRM() {
  const dispatch = useDispatch();
  const { list: customers, loading, error } = useSelector((state) => state.customers);
  const [activeTab, setActiveTab] = useState('customers');
  const [searchTerm, setSearchTerm] = useState('');
  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    dispatch(fetchCustomers());
  }, [dispatch]);

  const stats = [
    { label: 'Total Customers', value: customers.length, icon: <User size={20} />, color: 'primary' },
    { label: 'Active Credit', value: '$12,450.00', icon: <DollarSign size={20} />, color: 'secondary' },
    { label: 'New This Month', value: '+15', icon: <Plus size={20} />, color: 'accent' },
  ];

  return (
    <div className="space-y-6 anti-gravity p-2 h-full flex flex-col">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-3xl font-bold gradient-text underline decoration-primary/20 decoration-4 underline-offset-8">CRM Hub</h2>
          <p className="text-white/40 mt-3 font-medium">Relationships drive the Anti-Gravity era. Manage profiles and credits.</p>
        </div>
        <button 
            onClick={() => setShowModal(true)}
            className="btn-primary flex items-center space-x-2 px-8 py-3 group"
        >
          <Plus size={22} className="group-hover:rotate-90 transition-transform duration-300" />
          <span className="font-bold tracking-widest text-sm">ADD NEW PROFILE</span>
        </button>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {stats.map((stat, i) => (
            <div key={i} className="glass-card p-6 flex items-center space-x-6 hover:bg-white/10 group overflow-hidden relative">
                <div className={`w-14 h-14 rounded-2xl bg-${stat.color}/10 flex items-center justify-center text-${stat.color} group-hover:scale-110 transition-transform`}>
                    {stat.icon}
                </div>
                <div>
                    <p className="text-white/30 text-[10px] font-black uppercase tracking-widest">{stat.label}</p>
                    <h3 className="text-2xl font-black text-white/90">{stat.value}</h3>
                </div>
                <div className={`absolute -right-4 -bottom-4 w-16 h-16 bg-${stat.color}/5 rounded-full blur-xl group-hover:scale-150 transition-all opacity-0 group-hover:opacity-100`} />
            </div>
        ))}
      </div>

      {/* Content Area */}
      <div className="flex-1 glass-card p-8 border-none flex flex-col min-h-0 bg-white/[0.02]">
        <div className="flex items-center space-x-4 mb-8">
            <div className="flex space-x-1 p-1 bg-white/5 rounded-xl border border-white/5 w-fit">
                {['customers', 'suppliers'].map(tab => (
                    <button 
                        key={tab}
                        onClick={() => setActiveTab(tab)}
                        className={`px-8 py-2.5 rounded-lg text-xs font-black uppercase tracking-widest transition-all ${activeTab === tab ? 'bg-primary shadow-neon-primary text-white' : 'text-white/20 hover:text-white/50'}`}
                    >
                        {tab}
                    </button>
                ))}
            </div>
            <div className="flex-1 glass bg-white/5 px-6 py-2.5 flex items-center border-none focus-within:ring-1 ring-primary/30 max-w-md transition-all">
                <Search size={16} className="text-white/20 mr-4" />
                <input 
                    type="text" 
                    placeholder={`Filter ${activeTab}...`} 
                    className="bg-transparent border-none outline-none text-xs w-full placeholder:text-white/10"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                />
            </div>
        </div>

        {loading ? (
            <div className="flex-1 flex flex-col items-center justify-center text-white/10">
                <div className="w-16 h-16 border-4 border-primary/20 border-t-primary rounded-full animate-spin mb-6" />
                <p className="font-black tracking-[0.3em] uppercase text-xs">Synchronizing Neural Links...</p>
            </div>
        ) : (
            <div className="flex-1 overflow-y-auto custom-scrollbar pr-2 pb-4">
                <div className="grid grid-cols-1 lg:grid-cols-2 2xl:grid-cols-3 gap-6">
                    {customers.map((c) => (
                        <motion.div 
                            layout
                            key={c.id}
                            className="glass-card p-6 bg-white/[0.03] border-white/5 hover:bg-white/[0.08] transition-all group overflow-hidden relative"
                        >
                            <div className="flex items-start justify-between relative z-10">
                                <div className="flex items-center space-x-5">
                                    <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center text-primary-glow border border-white/10 group-hover:scale-105 transition-transform overflow-hidden shadow-glass">
                                        <User size={28} />
                                    </div>
                                    <div className="space-y-1">
                                        <h4 className="font-black text-lg tracking-tight group-hover:text-primary-glow transition-colors">{c.name}</h4>
                                        <div className="flex items-center text-white/30 text-[10px] font-bold uppercase tracking-widest bg-white/5 px-2 py-0.5 rounded w-fit">
                                            #{c.status || 'Active'}
                                        </div>
                                    </div>
                                </div>
                                <button className="p-3 bg-white/5 rounded-xl hover:bg-primary/20 hover:text-primary-glow transition-all text-white/20">
                                    <MoreVertical size={18} />
                                </button>
                            </div>

                            <div className="mt-8 space-y-4 relative z-10">
                                <div className="flex items-center space-x-4 group/item">
                                    <div className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center text-white/20 group-hover/item:bg-primary/10 group-hover/item:text-primary-glow transition-colors">
                                        <Phone size={14} />
                                    </div>
                                    <span className="text-white/60 text-sm font-medium">{c.phone || '+1 (555) 000-000'}</span>
                                </div>
                                <div className="flex items-center space-x-4 group/item">
                                    <div className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center text-white/20 group-hover/item:bg-secondary/10 group-hover/item:text-secondary-glow transition-colors">
                                        <MapPin size={14} />
                                    </div>
                                    <span className="text-white/60 text-sm font-medium truncate">{c.address || 'Andromeda Sector 42'}</span>
                                </div>
                            </div>

                            <div className="mt-8 pt-6 border-t border-white/5 flex items-center justify-between relative z-10">
                                <div>
                                    <p className="text-[10px] text-white/20 font-black uppercase tracking-widest mb-1">Current Balance</p>
                                    <p className="text-xl font-black text-primary-glow">${parseFloat(c.balance || 0).toFixed(2)}</p>
                                </div>
                                <div className="flex space-x-2">
                                    <button className="p-2.5 bg-white/5 hover:bg-primary/20 hover:text-primary-glow rounded-xl transition-all text-white/20">
                                        <Edit size={16} />
                                    </button>
                                    <button className="p-2.5 bg-white/5 hover:bg-secondary/20 hover:text-secondary-glow rounded-xl transition-all text-white/20">
                                        <Trash2 size={16} />
                                    </button>
                                </div>
                            </div>

                            {/* Background Glow */}
                            <div className="absolute top-0 right-0 w-24 h-24 bg-primary/5 rounded-full blur-[40px] opacity-0 group-hover:opacity-100 transition-opacity" />
                        </motion.div>
                    ))}
                </div>
            </div>
        )}
      </div>
    </div>
  );
}

export default CRM;
