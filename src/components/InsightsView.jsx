import React from 'react';
import Insights from './Insights';
import BalanceTrend from './Charts/BalanceTrend';
import ExpenseCategories from './Charts/ExpenseCategories';
import { monthlyBalanceTrend, expenseCategoriesData } from '../data/mockData';

const InsightsView = ({ transactions }) => {
  return (
    <div className="space-y-8">
      <Insights transactions={transactions} />
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="glass-card rounded-2xl p-8">
          <h3 className="text-lg font-black uppercase tracking-wide mb-6">Spending Trend Analysis</h3>
          <BalanceTrend data={monthlyBalanceTrend} />
        </div>
        <div className="glass-card rounded-2xl p-8">
          <h3 className="text-lg font-black uppercase tracking-wide mb-6">Category Breakdown</h3>
          <ExpenseCategories data={expenseCategoriesData} />
        </div>
      </div>
    </div>
  );
};

export default InsightsView;
