import React from 'react';
import { User, Shield, ChevronDown } from 'lucide-react';
import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";

function cn(...inputs) {
  return twMerge(clsx(inputs));
}

const RoleSwitcher = ({ currentRole, setRole }) => {
  const [isOpen, setIsOpen] = React.useState(false);

  const roles = [
    { value: 'viewer', label: 'Viewer', icon: <User className="w-4 h-4" /> },
    { value: 'admin', label: 'Admin', icon: <Shield className="w-4 h-4" /> },
  ];

  const selectedRole = roles.find(r => r.value === currentRole);

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 px-4 py-2 bg-white dark:bg-slate-900 border border-gray-200 dark:border-slate-800 rounded-xl shadow-sm hover:border-primary/50 transition-all outline-none"
      >
        <span className="text-primary">{selectedRole?.icon}</span>
        <span className="text-sm font-medium mr-1">{selectedRole?.label}</span>
        <ChevronDown className={cn("w-4 h-4 transition-transform", isOpen && "rotate-180")} />
      </button>

      {isOpen && (
        <>
          <div 
            className="fixed inset-0 z-10" 
            onClick={() => setIsOpen(false)}
          />
          <div className="absolute right-0 mt-2 w-40 bg-white dark:bg-slate-900 border border-gray-200 dark:border-slate-800 rounded-xl shadow-xl z-20 overflow-hidden animate-in fade-in zoom-in duration-200">
            {roles.map((role) => (
              <button
                key={role.value}
                onClick={() => {
                  setRole(role.value);
                  setIsOpen(false);
                }}
                className={cn(
                  "w-full flex items-center gap-3 px-4 py-3 text-sm transition-colors",
                  currentRole === role.value 
                    ? "bg-primary/10 text-primary font-semibold" 
                    : "hover:bg-gray-50 dark:hover:bg-slate-800 text-gray-600 dark:text-gray-300"
                )}
              >
                {role.icon}
                {role.label}
              </button>
            ))}
          </div>
        </>
      )}
    </div>
  );
};

export default RoleSwitcher;
