import React from 'react';
import { Download } from 'lucide-react';
import SummaryCard from './SummaryCard';
import BalanceTrend from './Charts/BalanceTrend';
import ExpenseCategories from './Charts/ExpenseCategories';
import TransactionTable from './TransactionTable';
import Insights from './Insights';
import { monthlyBalanceTrend, expenseCategoriesData, summaryData } from '../data/mockData';

const Dashboard = ({ transactions, role, onDelete, onAdd, onExport }) => {
  return (
    <div className="space-y-10">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <SummaryCard title="Total Balance" value={summaryData.totalBalance} type="balance" trend={+12} />
        <SummaryCard title="Total Income" value={summaryData.totalIncome} type="income" trend={+8} />
        <SummaryCard title="Total Expenses" value={summaryData.totalExpenses} type="expense" trend={-5} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 glass-card rounded-2xl p-8">
          <h3 className="text-lg font-black uppercase tracking-wide mb-2">Monthly Balance Trend</h3>
          <BalanceTrend data={monthlyBalanceTrend} />
        </div>
        <div className="glass-card rounded-2xl p-8">
          <h3 className="text-lg font-black uppercase tracking-wide mb-2">Expense Distribution</h3>
          <ExpenseCategories data={expenseCategoriesData} />
        </div>
      </div>

      <div className="space-y-4">
        <h3 className="text-lg font-black uppercase tracking-wide">Quick Insights</h3>
        <Insights transactions={transactions} />
      </div>

      <div className="pt-4">
        <TransactionTable 
          transactions={transactions} 
          role={role} 
          onDelete={onDelete} 
          onAdd={onAdd} 
        />
      </div>
    </div>
  );
};

export default Dashboard;
