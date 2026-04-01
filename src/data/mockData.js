export const transactionsMock = [
  { id: 1, date: '2024-03-01', amount: 2500, category: 'Salary', type: 'income', description: 'Monthly Salary' },
  { id: 2, date: '2024-03-02', amount: 120, category: 'Food', type: 'expense', description: 'Grocery shopping' },
  { id: 3, date: '2024-03-03', amount: 45, category: 'Transport', type: 'expense', description: 'Uber ride' },
  { id: 4, date: '2024-03-05', amount: 800, category: 'Rent', type: 'expense', description: 'Monthly Rent' },
  { id: 5, date: '2024-03-07', amount: 300, category: 'Entertainment', type: 'expense', description: 'Concert tickets' },
  { id: 6, date: '2024-03-10', amount: 1500, category: 'Freelance', type: 'income', description: 'Web project' },
  { id: 7, date: '2024-03-12', amount: 60, category: 'Food', type: 'expense', description: 'Restaurant dinner' },
  { id: 8, date: '2024-03-15', amount: 200, category: 'Shopping', type: 'expense', description: 'New sneakers' },
  { id: 9, date: '2024-03-18', amount: 100, category: 'Utilities', type: 'expense', description: 'Electricity bill' },
  { id: 10, date: '2024-03-20', amount: 50, category: 'Transport', type: 'expense', description: 'Bus pass' },
  { id: 11, date: '2024-03-22', amount: 1200, category: 'Salary', type: 'income', description: 'Bonus' },
  { id: 12, date: '2024-03-25', amount: 80, category: 'Health', type: 'expense', description: 'Pharmacy' },
  { id: 13, date: '2024-03-27', amount: 150, category: 'Food', type: 'expense', description: 'Weekend groceries' },
  { id: 14, date: '2024-03-28', amount: 400, category: 'Shopping', type: 'expense', description: 'Electronics' },
];

export const monthlyBalanceTrend = [
  { month: 'Jan', balance: 3200 },
  { month: 'Feb', balance: 4100 },
  { month: 'Mar', balance: 4800 },
  { month: 'Apr', balance: 4500 },
  { month: 'May', balance: 5200 },
  { month: 'Jun', balance: 5900 },
];

export const expenseCategoriesData = [
  { name: 'Food', value: 330, color: '#3b82f6' },
  { name: 'Rent', value: 800, color: '#22c55e' },
  { name: 'Transport', value: 95, color: '#f59e0b' },
  { name: 'Entertainment', value: 300, color: '#ef4444' },
  { name: 'Shopping', value: 600, color: '#8b5cf6' },
  { name: 'Others', value: 180, color: '#64748b' },
];

export const summaryData = {
  totalBalance: 5900,
  totalIncome: 7500,
  totalExpenses: 2305,
};
