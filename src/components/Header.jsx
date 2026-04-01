import React from 'react';
import { Search, Sun, Moon, Bell } from 'lucide-react';
import RoleSwitcher from './RoleSwitcher';

const Header = ({ role, setRole, darkMode, setDarkMode }) => {
  return (
    <header className="h-20 bg-white/50 dark:bg-slate-950/50 backdrop-blur-xl border-b border-gray-100 dark:border-slate-800 sticky top-0 z-[40] hidden lg:flex items-center justify-between px-10">
      <div className="flex items-center gap-4">
         <div className="relative group w-72">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 group-focus-within:text-primary" />
            <input type="search" placeholder="Quick search..." className="w-full pl-10 pr-4 py-2.5 bg-gray-100 dark:bg-slate-900 border-none rounded-xl text-sm focus:ring-2 focus:ring-primary/20 outline-none transition-all" />
         </div>
      </div>

      <div className="flex items-center gap-6">
        <RoleSwitcher currentRole={role} setRole={setRole} />
        <button onClick={() => setDarkMode(!darkMode)} className="p-2.5 hover:bg-gray-100 dark:hover:bg-slate-800 rounded-xl transition-all">
          {darkMode ? <Sun className="text-orange-400" /> : <Moon className="text-slate-600" />}
        </button>
        <button className="relative p-2.5 hover:bg-gray-100 dark:hover:bg-slate-800 rounded-xl">
           <Bell size={20} className="text-gray-500" />
           <span className="absolute top-2.5 right-2.5 w-2 h-2 bg-danger rounded-full ring-2 ring-white dark:ring-slate-950"></span>
        </button>
      </div>
    </header>
  );
};

export default Header;
