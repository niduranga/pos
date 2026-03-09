import React from 'react';
import { Search, Bell, User, Calendar, Clock } from 'lucide-react';

function Header() {
  const [time, setTime] = React.useState(new Date());

  React.useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <header className="px-8 py-4 flex items-center justify-between z-50 sticky top-0 backdrop-blur-md bg-background/30 border-b border-white/5">
      <div className="flex items-center space-x-6">
        <div className="hidden md:flex items-center space-x-2 text-white/60 font-medium bg-white/5 px-4 py-2 rounded-xl">
          <Calendar size={16} className="text-primary-glow" />
          <span className="text-sm">{time.toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</span>
        </div>
        <div className="flex items-center space-x-2 text-white/60 font-medium bg-white/5 px-4 py-2 rounded-xl">
          <Clock size={16} className="text-secondary-glow" />
          <span className="text-sm">{time.toLocaleTimeString()}</span>
        </div>
      </div>

      <div className="flex-1 max-w-xl mx-8 relative group hidden lg:block">
        <div className="absolute inset-0 bg-primary/20 blur-xl opacity-0 group-focus-within:opacity-100 transition-opacity duration-500 rounded-2xl"></div>
        <div className="relative glass-card px-4 py-2 flex items-center bg-white/5 border-none">
          <Search size={18} className="text-white/40 mr-3" />
          <input 
            type="text" 
            placeholder="Search products, invoices, customers (Alt + S)..." 
            className="bg-transparent border-none outline-none text-white w-full placeholder:text-white/30 text-sm"
          />
        </div>
      </div>

      <div className="flex items-center space-x-4">
        <button className="glass-card p-2 border-none relative hover:bg-white/10 transition-colors">
          <Bell size={20} className="text-white/60" />
          <span className="absolute top-1 right-1 w-2 h-2 bg-secondary rounded-full shadow-neon-secondary"></span>
        </button>
        <div className="flex items-center space-x-4 ml-2">
          <div className="text-right hidden sm:block">
             <p className="text-sm font-semibold text-white">John Doe</p>
             <p className="text-xs text-white/40">Admin</p>
          </div>
          <div className="w-10 h-10 glass-card p-0.5 border-none bg-gradient-to-tr from-primary to-secondary p-[2px] rounded-xl">
             <div className="bg-background rounded-xl w-full h-full flex items-center justify-center overflow-hidden">
                <User size={24} className="text-white/60" />
             </div>
          </div>
        </div>
      </div>
    </header>
  );
}

export default Header;
