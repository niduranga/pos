import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { login, clearError } from '../../features/auth/authSlice';
import { Shield, Mail, Lock, CheckCircle, Database, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

function Login() {
  const dispatch = useDispatch();
  const { loading, error } = useSelector((state) => state.auth);
  const [credentials, setCredentials] = useState({ email: 'admin@gmail.com', password: '12345678' });

  const handleChange = (e) => {
    setCredentials({ ...credentials, [e.target.name]: e.target.value });
    if (error) dispatch(clearError());
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    dispatch(login(credentials));
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center p-4">
      <motion.div 
        initial={{ opacity: 0, scale: 0.9, y: 30 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        className="w-full max-w-lg glass-card p-12 relative overflow-hidden group border-primary/20 bg-white/[0.02]"
      >
        {/* Background Glows */}
        <div className="absolute -top-10 -right-10 w-40 h-40 bg-primary/20 rounded-full blur-3xl opacity-50 transition-all group-hover:bg-primary/30" />
        <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-secondary/10 rounded-full blur-3xl opacity-50 transition-all group-hover:bg-secondary/20" />

        <div className="relative z-10 flex flex-col items-center mb-10">
          <div className="w-16 h-16 bg-primary rounded-2xl flex items-center justify-center shadow-neon-primary mb-6 animate-pulse">
            <Database size={32} className="text-white" />
          </div>
          <h2 className="text-4xl font-black gradient-text tracking-tighter mb-2">Neural Access</h2>
          <p className="text-white/30 text-xs font-black uppercase tracking-[0.4em]">Anti-Gravity POS Core</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6 relative z-10">
          <div className="space-y-4">
            <div className="relative group/field">
              <Mail className="absolute left-6 top-1/2 -translate-y-1/2 text-white/20 group-focus-within/field:text-primary-glow transition-colors" size={18} />
              <input 
                type="email" 
                name="email"
                required
                className="w-full glass bg-white/5 border-none px-14 py-4 rounded-2xl focus:ring-1 ring-primary/40 outline-none text-sm transition-all"
                placeholder="Synchronize Email"
                value={credentials.email}
                onChange={handleChange}
              />
            </div>
            <div className="relative group/field">
              <Lock className="absolute left-6 top-1/2 -translate-y-1/2 text-white/20 group-focus-within/field:text-primary-glow transition-colors" size={18} />
              <input 
                type="password" 
                name="password"
                required
                className="w-full glass bg-white/5 border-none px-14 py-4 rounded-2xl focus:ring-1 ring-primary/40 outline-none text-sm transition-all"
                placeholder="Access Protocol"
                value={credentials.password}
                onChange={handleChange}
              />
            </div>
          </div>

          <AnimatePresence>
            {error && (
              <motion.div 
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="p-4 bg-secondary/10 border border-secondary/20 rounded-xl text-secondary text-xs font-bold text-center"
              >
                {error}
              </motion.div>
            )}
          </AnimatePresence>

          <button 
            type="submit" 
            disabled={loading}
            className={`w-full py-4 bg-primary rounded-2xl font-black uppercase tracking-[0.2em] flex items-center justify-center space-x-3 shadow-neon-primary hover:scale-[1.02] active:scale-95 transition-all text-sm ${loading ? 'opacity-50' : ''}`}
          >
            {loading ? (
              <div className="w-5 h-5 border-2 border-white/20 border-t-white rounded-full animate-spin" />
            ) : (
              <>
                <span>Establish Connection</span>
                <ArrowRight size={18} />
              </>
            )}
          </button>

          <div className="flex items-center justify-center space-x-4 pt-4">
             <div className="h-[1px] flex-1 bg-white/5" />
             <p className="text-[10px] text-white/20 font-black uppercase tracking-widest">Protocol AG-V1.0</p>
             <div className="h-[1px] flex-1 bg-white/5" />
          </div>
        </form>
      </motion.div>
    </div>
  );
}

export default Login;
