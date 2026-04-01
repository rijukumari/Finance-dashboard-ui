import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { LayoutDashboard, CreditCard, PieChart, Settings, Wallet, Menu, Bell, Sun, Moon, Search, HelpCircle, ChevronRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import RoleSwitcher from './RoleSwitcher';

const Sidebar = ({ role, setRole, darkMode, setDarkMode, children, title, user }) => {
  const [isOpen, setIsOpen] = useState(false);

  const menuItems = [
    { id: 'dashboard', icon: <LayoutDashboard size={20} />, label: 'Dashboard', path: '/dashboard' },
    { id: 'transactions', icon: <CreditCard size={20} />, label: 'Transactions', path: '/transactions' },
    { id: 'insights', icon: <PieChart size={20} />, label: 'Insights', path: '/insights' },
    { id: 'settings', icon: <Settings size={20} />, label: 'Settings', path: '/settings' },
  ];

  const sidebarContent = (
    <>
      <div className="flex items-center gap-3 mb-10 px-2">
        <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center shadow-lg shadow-primary/30">
          <Wallet className="text-white w-6 h-6" />
        </div>
        <h1 className="text-xl font-black lowercase tracking-tight">FinDash</h1>
      </div>

      <nav className="flex-1 space-y-2">
        {menuItems.map((item) => (
          <NavLink
            key={item.id}
            to={item.path}
            onClick={() => setIsOpen(false)}
            className={({ isActive }) => `
              w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold transition-all group
              ${isActive ? 'bg-primary text-white shadow-lg shadow-primary/20' : 'text-gray-500 hover:bg-gray-50 dark:hover:bg-slate-800 hover:text-primary'}
            `}
          >
            <span className="group-hover:scale-110 transition-transform">{item.icon}</span>
            {item.label}
          </NavLink>
        ))}
      </nav>

      <div className="mt-auto pt-6 border-t border-gray-100 dark:border-slate-800 flex items-center gap-3">
        <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-primary to-blue-400 flex items-center justify-center text-[10px] text-white font-bold">
          {user.initials || user.name.charAt(0)}
        </div>
        <div className="flex-1 min-w-0 font-medium">
          <p className="text-xs font-bold truncate">{user.name}</p>
          <p className="text-[10px] text-gray-400">Pro Account</p>
        </div>
      </div>
    </>
  );

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-slate-950 text-gray-900 dark:text-gray-100">
      {/* Sidebar Desktop */}
      <aside className="w-64 bg-white dark:bg-slate-900 h-screen fixed left-0 top-0 border-r border-gray-100 dark:border-slate-800 hidden lg:flex flex-col p-6 z-50">
        {sidebarContent}
      </aside>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[60] lg:hidden"
            onClick={() => setIsOpen(false)}
          >
            <motion.div 
              initial={{ x: -250 }} animate={{ x: 0 }} exit={{ x: -250 }}
              className="w-64 h-full bg-white dark:bg-slate-900 p-6"
              onClick={e => e.stopPropagation()}
            >
               {sidebarContent}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <main className="lg:pl-64 min-h-screen">
        {/* Header */}
        <header className="h-20 bg-white/50 dark:bg-slate-950/50 backdrop-blur-xl border-b border-gray-100 dark:border-slate-800 sticky top-0 z-40 hidden lg:flex items-center justify-between px-10">
          <div className="relative w-72">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input type="search" placeholder="Quick search..." className="w-full pl-10 pr-4 py-2 bg-gray-100 dark:bg-slate-800 border-none rounded-xl text-xs outline-none" />
          </div>
          <div className="flex items-center gap-6">
            <RoleSwitcher currentRole={role} setRole={setRole} />
            <button onClick={() => setDarkMode(!darkMode)} className="p-2 hover:bg-gray-100 dark:hover:bg-slate-800 rounded-xl">
              {darkMode ? <Sun size={20} className="text-orange-400" /> : <Moon size={20} className="text-slate-500" />}
            </button>
            <Bell size={20} className="text-gray-400" />
          </div>
        </header>

        {/* Mobile Navbar */}
        <div className="lg:hidden h-16 bg-white dark:bg-slate-900 border-b flex items-center justify-between px-6 sticky top-0 z-50">
           <span className="font-bold">FinDash</span>
           <button onClick={() => setIsOpen(true)} className="p-2"><Menu size={24} /></button>
        </div>

        {/* Page Content */}
        <div className="p-6 md:p-10 max-w-[1600px] mx-auto">
          <div className="mb-10 flex justify-between items-center capitalize">
            <h2 className="text-3xl font-black tracking-tight">{title}</h2>
             {role === 'admin' && <span className="text-[10px] uppercase bg-primary text-white py-1 px-2 rounded-lg font-black">Admin Access</span>}
          </div>
          {children}
        </div>
      </main>
    </div>
  );
};

export default Sidebar;
