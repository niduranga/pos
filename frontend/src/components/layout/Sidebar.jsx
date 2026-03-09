import React, { useState } from 'react';
import { 
  Home, ShoppingCart, Package, Users, BarChart3, 
  Settings, LogOut, ChevronLeft, ChevronRight, 
  Layers, CreditCard, Shield, Database
} from 'lucide-react';
import { NavLink, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { logout } from '../../features/auth/authSlice';
import { motion } from 'framer-motion';

function Sidebar() {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { user } = useSelector((state) => state.auth);

  const menuItems = [
    { name: 'Dashboard', icon: <Home size={22} />, path: '/' },
    { name: 'Sales Hub', icon: <ShoppingCart size={22} />, path: '/sales' },
    { name: 'Inventory', icon: <Package size={22} />, path: '/inventory' },
    { name: 'CRM Hub', icon: <Users size={22} />, path: '/crm' },
    { name: 'Reports', icon: <BarChart3 size={22} />, path: '/' }, // Placeholder
    { name: 'Settings', icon: <Settings size={22} />, path: '/settings' },
  ];

  const handleLogout = () => {
    dispatch(logout()).then(() => navigate('/login'));
  };

  return (
    <motion.div 
      animate={{ width: isCollapsed ? '80px' : '280px' }}
      className="h-full glass border-r border-white/5 bg-surface/5 flex flex-col transition-all duration-500 overflow-hidden"
    >
      <div className="p-6 flex items-center justify-between">
        {!isCollapsed && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center shadow-neon-primary animate-pulse">
                <Database className="text-white" size={24} />
            </div>
            <span className="font-extrabold text-xl tracking-tighter gradient-text">ANTI-G</span>
          </motion.div>
        )}
        <button 
          onClick={() => setIsCollapsed(!isCollapsed)}
          className="p-2 hover:bg-white/10 rounded-lg transition-colors text-white/50"
        >
          {isCollapsed ? <ChevronRight size={20} /> : <ChevronLeft size={20} />}
        </button>
      </div>

      <nav className="flex-1 px-4 space-y-3 mt-4">
        {menuItems.map((item) => (
          <NavLink
            key={item.name}
            to={item.path}
            className={({ isActive }) => `
              nav-item group
              ${isActive ? 'bg-primary/20 text-white border-none scale-[1.02]' : 'bg-transparent text-white/40 ring-0'}
            `}
          >
            {({ isActive }) => (
              <>
                <span className={`group-hover:text-primary-glow transition-colors ${isCollapsed ? 'mx-auto' : 'mr-4'}`}>
                  {item.icon}
                </span>
                {!isCollapsed && <span className="font-black text-xs uppercase tracking-[0.2em]">{item.name}</span>}
                {isActive && !isCollapsed && (
                  <motion.div layoutId="activeNav" className="ml-auto w-1.5 h-1.5 rounded-full bg-primary shadow-neon-primary" />
                )}
              </>
            )}
          </NavLink>
        ))}
      </nav>

      <div className="p-4 border-t border-white/5 space-y-3 bg-white/[0.02]">
        {!isCollapsed && (
            <div className="px-4 py-3 glass bg-primary/5 border-primary/10 rounded-2xl flex items-center space-x-3 mb-4">
                <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center text-[10px] font-black">{user?.name?.charAt(0)}</div>
                <div className="flex-1 min-w-0">
                    <p className="text-[10px] font-black truncate">{user?.name}</p>
                    <p className="text-[8px] text-white/30 uppercase tracking-widest">{user?.roles?.[0] || 'Member'}</p>
                </div>
            </div>
        )}
        <button 
          onClick={handleLogout}
          className="nav-item w-full flex items-center text-secondary/60 hover:text-secondary hover:bg-secondary/10 border-none transition-all"
        >
          <span className={`${isCollapsed ? 'mx-auto' : 'mr-4'}`}><LogOut size={22} /></span>
          {!isCollapsed && <span className="font-black text-xs uppercase tracking-[0.2em]">Exit Sequence</span>}
        </button>
      </div>
    </motion.div>
  );
}

export default Sidebar;
