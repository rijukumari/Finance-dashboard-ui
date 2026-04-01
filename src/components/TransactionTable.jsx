import React, { useState, useMemo } from 'react';
import { Search, Filter, ArrowUpDown, MoreVertical, Edit2, Trash2, PlusCircle, CheckCircle2, XCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";

function cn(...inputs) {
  return twMerge(clsx(inputs));
}

const TransactionTable = ({ transactions, role, onDelete, onAdd }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [typeFilter, setTypeFilter] = useState('all');
  const [sortConfig, setSortConfig] = useState({ key: 'date', direction: 'desc' });

  const isAdmin = role === 'admin';

  const filteredTransactions = useMemo(() => {
    let result = transactions.filter(t => 
      t.category.toLowerCase().includes(searchTerm.toLowerCase()) || 
      t.description.toLowerCase().includes(searchTerm.toLowerCase())
    );

    if (typeFilter !== 'all') {
      result = result.filter(t => t.type === typeFilter);
    }

    if (sortConfig.key) {
      result.sort((a, b) => {
        if (a[sortConfig.key] < b[sortConfig.key]) return sortConfig.direction === 'asc' ? -1 : 1;
        if (a[sortConfig.key] > b[sortConfig.key]) return sortConfig.direction === 'asc' ? 1 : -1;
        return 0;
      });
    }

    return result;
  }, [transactions, searchTerm, typeFilter, sortConfig]);

  const requestSort = (key) => {
    let direction = 'asc';
    if (sortConfig.key === key && sortConfig.direction === 'asc') {
      direction = 'desc';
    }
    setSortConfig({ key, direction });
  };

  return (
    <div className="glass-card rounded-2xl overflow-hidden shadow-lg border border-gray-100 dark:border-slate-800">
      <div className="p-6 border-b border-gray-100 dark:border-slate-800 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <h2 className="text-xl font-bold">Transaction History</h2>
        
        <div className="flex flex-wrap items-center gap-3">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input 
              type="text" 
              placeholder="Search category or desc..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 pr-4 py-2 bg-gray-50 dark:bg-slate-800 border-none rounded-xl text-sm focus:ring-2 focus:ring-primary/50 outline-none w-full md:w-64"
            />
          </div>
          
          <select 
            value={typeFilter}
            onChange={(e) => setTypeFilter(e.target.value)}
            className="bg-gray-50 dark:bg-slate-800 border-none rounded-xl text-sm py-2 px-3 focus:ring-2 focus:ring-primary/50 outline-none cursor-pointer"
          >
            <option value="all">All Types</option>
            <option value="income">Income Only</option>
            <option value="expense">Expense Only</option>
          </select>

          {isAdmin && (
            <button 
              onClick={onAdd}
              className="flex items-center gap-2 bg-primary text-white px-4 py-2 rounded-xl text-sm font-semibold hover:bg-primary/90 transition-all active:scale-95 shadow-lg shadow-primary/20"
            >
              <PlusCircle size={18} />
              Add New
            </button>
          )}
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-sm text-left">
          <thead className="bg-gray-50/50 dark:bg-slate-800/50 text-gray-500 font-semibold uppercase text-[10px] tracking-wider">
            <tr>
              <th className="px-6 py-4 cursor-pointer hover:text-primary transition-colors" onClick={() => requestSort('date')}>
                <div className="flex items-center gap-2">Date <ArrowUpDown size={12}/></div>
              </th>
              <th className="px-6 py-4 cursor-pointer hover:text-primary transition-colors" onClick={() => requestSort('category')}>
                <div className="flex items-center gap-2">Category <ArrowUpDown size={12}/></div>
              </th>
              <th className="px-6 py-4 cursor-pointer hover:text-primary transition-colors text-right" onClick={() => requestSort('amount')}>
                <div className="flex items-center gap-2 justify-end">Amount <ArrowUpDown size={12}/></div>
              </th>
              <th className="px-6 py-4">Type</th>
              {isAdmin && <th className="px-6 py-4 text-center">Actions</th>}
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100 dark:divide-slate-800">
            <AnimatePresence mode='popLayout'>
              {filteredTransactions.length > 0 ? (
                filteredTransactions.map((t) => (
                  <motion.tr 
                    key={t.id}
                    layout 
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="group hover:bg-gray-50/50 dark:hover:bg-slate-800/30 transition-colors"
                  >
                    <td className="px-6 py-4 text-gray-600 dark:text-gray-400 font-medium">
                      {new Date(t.date).toLocaleDateString('en-US', { month: 'short', day: '2-digit', year: 'numeric' })}
                    </td>
                    <td className="px-6 py-4">
                      <div>
                        <p className="font-semibold">{t.category}</p>
                        <p className="text-gray-400 text-[11px] leading-tight">{t.description}</p>
                      </div>
                    </td>
                    <td className={cn(
                      "px-6 py-4 font-bold text-right",
                      t.type === 'income' ? 'text-success' : 'text-danger'
                    )}>
                      {t.type === 'income' ? '+' : '-'}${t.amount.toLocaleString()}
                    </td>
                    <td className="px-6 py-4">
                      <span className={cn(
                        "inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wide",
                        t.type === 'income' ? 'bg-success/10 text-success' : 'bg-danger/10 text-danger'
                      )}>
                        {t.type === 'income' ? <CheckCircle2 size={10}/> : <XCircle size={10}/>}
                        {t.type}
                      </span>
                    </td>
                    {isAdmin && (
                      <td className="px-6 py-4">
                        <div className="flex items-center justify-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                          <button 
                            title="Edit"
                            className="p-2 text-gray-400 hover:text-primary hover:bg-primary/10 rounded-lg transition-all"
                          >
                            <Edit2 size={14} />
                          </button>
                          <button 
                            title="Delete"
                            onClick={() => onDelete(t.id)}
                            className="p-2 text-gray-400 hover:text-danger hover:bg-danger/10 rounded-lg transition-all active:scale-75"
                          >
                            <Trash2 size={14} />
                          </button>
                        </div>
                      </td>
                    )}
                  </motion.tr>
                ))
              ) : (
                <tr>
                  <td colSpan={isAdmin ? 5 : 4} className="px-6 py-20 text-center text-gray-400">
                    <div className="flex flex-col items-center gap-2">
                       <Search size={40} className="mb-2 opacity-20" />
                       <span className="text-lg font-medium">No transactions found</span>
                       <p className="text-sm">Try adjusting your filters or search keywords.</p>
                    </div>
                  </td>
                </tr>
              )}
            </AnimatePresence>
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default TransactionTable;
