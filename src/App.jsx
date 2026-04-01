import React, { useState, useEffect } from 'react';
import { Routes, Route, useLocation, Navigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';

import Sidebar from './components/Sidebar';
import Dashboard from './components/Dashboard';
import InsightsView from './components/InsightsView';
import TransactionTable from './components/TransactionTable';
import SettingsPage from './components/Settings';
import { transactionsMock } from './data/mockData';

function App() {
  const [role, setRole] = useState('admin');
  const [darkMode, setDarkMode] = useState(false);
  const [transactions, setTransactions] = useState(transactionsMock);
  const [user, setUser] = useState({
    name: 'Riju Kumari',
    email: 'riju.kumari@example.com',
    initials: 'RK'
  });
  const location = useLocation();

  useEffect(() => {
    if (darkMode) document.documentElement.classList.add('dark');
    else document.documentElement.classList.remove('dark');
  }, [darkMode]);

  const handleDelete = (id) => setTransactions(prev => prev.filter(t => t.id !== id));
  const handleAdd = () => {
    const categories = ['Food', 'Transport', 'Entertainment', 'Shopping', 'Health'];
    const newTx = { id: Date.now(), date: new Date().toISOString().split('T')[0], amount: Math.floor(Math.random() * 500) + 1, category: categories[Math.floor(Math.random() * categories.length)], type: 'expense', description: 'New expense' };
    setTransactions(prev => [newTx, ...prev]);
  };

  const pageTitle = location.pathname.substring(1) || 'dashboard';

  return (
    <Sidebar 
      role={role} 
      setRole={setRole} 
      darkMode={darkMode} 
      setDarkMode={setDarkMode} 
      title={pageTitle}
      user={user}
    >
      <AnimatePresence mode="wait">
        <motion.div key={location.pathname} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}>
          <Routes location={location}>
            <Route path="/" element={<Navigate to="/dashboard" replace />} />
            <Route path="/dashboard" element={<Dashboard transactions={transactions} role={role} onDelete={handleDelete} onAdd={handleAdd} />} />
            <Route path="/transactions" element={<TransactionTable transactions={transactions} role={role} onDelete={handleDelete} onAdd={handleAdd} />} />
            <Route path="/insights" element={<InsightsView transactions={transactions} />} />
            <Route path="/settings" element={<SettingsPage user={user} setUser={setUser} darkMode={darkMode} setDarkMode={setDarkMode} />} />
          </Routes>
        </motion.div>
      </AnimatePresence>
    </Sidebar>
  );
}

export default App;
