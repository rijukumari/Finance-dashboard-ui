import React, { useState } from 'react';
import { User, Bell, Shield, Moon, Sun, Globe, Mail, Lock, ChevronRight, Save, CheckCircle2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Settings = ({ user, setUser, darkMode, setDarkMode }) => {
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSave = () => {
    // Generate initials automatically
    const initials = user.name.split(' ').map(n => n[0]).join('').toUpperCase().substring(0, 2);
    setUser(prev => ({ ...prev, initials }));
    
    setIsSuccess(true);
    setTimeout(() => setIsSuccess(false), 3000);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="max-w-4xl mx-auto space-y-8"
    >
      {/* Profile Header Card */}
      <div className="glass-card rounded-3xl p-8 flex flex-col md:flex-row items-center gap-8 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full -mr-16 -mt-16 blur-2xl"></div>
        <div className="relative">
          <div className="w-24 h-24 rounded-2xl bg-gradient-to-br from-primary to-blue-600 shadow-xl shadow-primary/20 flex items-center justify-center text-white text-3xl font-bold">
            {user.initials || user.name.charAt(0)}
          </div>
          <div className="absolute -bottom-2 -right-2 w-8 h-8 bg-success rounded-full border-4 border-white dark:border-slate-900 flex items-center justify-center">
            <div className="w-2 h-2 bg-white rounded-full animate-pulse"></div>
          </div>
        </div>
        <div className="text-center md:text-left flex-1 min-w-0">
          <h3 className="text-2xl font-black tracking-tight truncate">{user.name}</h3>
          <p className="text-gray-400 font-medium truncate">{user.email} • Pro Business Account</p>
          <div className="mt-4 flex flex-wrap justify-center md:justify-start gap-2">
            <span className="px-3 py-1 bg-primary/10 text-primary text-[10px] font-black uppercase tracking-wider rounded-full">Admin Status</span>
            <span className="px-3 py-1 bg-gray-100 dark:bg-slate-800 text-gray-500 text-[10px] font-black uppercase tracking-wider rounded-full">Secure Session</span>
          </div>
        </div>
        <div className="flex flex-col gap-2">
          <button
            onClick={handleSave}
            className="px-6 py-3 bg-primary text-white rounded-2xl font-bold text-sm shadow-lg shadow-primary/20 hover:scale-105 transition-transform active:scale-95"
          >
            Save Profile
          </button>
          <AnimatePresence>
            {isSuccess && (
              <motion.div
                initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
                className="flex items-center gap-2 text-success text-[10px] font-bold uppercase tracking-widest"
              >
                <CheckCircle2 size={12} /> Updated Successfully
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <motion.div className="glass-card rounded-3xl p-6 hover:border-primary/30 transition-all group">
          <div className="flex items-center gap-4 mb-6">
            <div className="p-3 bg-gray-50 dark:bg-slate-800 rounded-2xl group-hover:bg-primary/10 group-hover:text-primary transition-colors">
              <User className="w-5 h-5" />
            </div>
            <div>
              <h4 className="font-bold">Profile Details</h4>
              <p className="text-xs text-gray-400">Update your name and email address.</p>
            </div>
          </div>

          <div className="space-y-4">
            <div>
              <label className="text-[10px] font-black uppercase tracking-widest text-gray-400 mb-1 block">Full Name</label>
              <input
                type="text"
                value={user.name}
                onChange={(e) => setUser(prev => ({ ...prev, name: e.target.value }))}
                className="w-full bg-gray-50 dark:bg-slate-800 border-none rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-primary/20 outline-none"
              />
            </div>
            <div>
              <label className="text-[10px] font-black uppercase tracking-widest text-gray-400 mb-1 block">Email Address</label>
              <input
                type="email"
                value={user.email}
                onChange={(e) => setUser(prev => ({ ...prev, email: e.target.value }))}
                className="w-full bg-gray-50 dark:bg-slate-800 border-none rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-primary/20 outline-none"
              />
            </div>
          </div>
        </motion.div>

        <motion.div className="glass-card rounded-3xl p-6 hover:border-primary/30 transition-all group">
          <div className="flex items-center gap-4 mb-6">
            <div className="p-3 bg-gray-50 dark:bg-slate-800 rounded-2xl group-hover:bg-primary/10 group-hover:text-primary transition-colors">
              <Moon className="w-5 h-5 text-purple-500" />
            </div>
            <div>
              <h4 className="font-bold">UI Preferences</h4>
              <p className="text-xs text-gray-400">Theme and display settings.</p>
            </div>
          </div>
          <div className="flex items-center justify-between p-4 bg-gray-50 dark:bg-slate-800 rounded-2xl cursor-pointer" onClick={() => setDarkMode(!darkMode)}>
            <div className="flex items-center gap-3">
              {darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
              <span className="text-sm font-bold">Dark Mode</span>
            </div>
            <div className={`w-12 h-6 rounded-full relative transition-colors ${darkMode ? 'bg-primary' : 'bg-gray-300 dark:bg-slate-700'}`}>
              <div className={`absolute top-1 left-1 w-4 h-4 bg-white rounded-full transition-transform ${darkMode ? 'translate-x-6' : ''}`}></div>
            </div>
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
};

export default Settings;
