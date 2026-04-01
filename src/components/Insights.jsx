import React, { useMemo } from 'react';
import { Lightbulb, Info, TrendingDown, Target, Zap } from 'lucide-react';
import { motion } from 'framer-motion';

const Insights = ({ transactions }) => {
  const insights = useMemo(() => {
    const expenses = transactions.filter(t => t.type === 'expense');
    
    // Highest spending category
    const categoryTotals = expenses.reduce((acc, t) => {
      acc[t.category] = (acc[t.category] || 0) + t.amount;
      return acc;
    }, {});
    const highestSpendingCategory = Object.keys(categoryTotals).sort((a, b) => categoryTotals[b] - categoryTotals[a])[0];
    const highestAmount = categoryTotals[highestSpendingCategory];

    // Most frequent category
    const categoryCounts = expenses.reduce((acc, t) => {
      acc[t.category] = (acc[t.category] || 0) + 1;
      return acc;
    }, {});
    const mostFrequentCategory = Object.keys(categoryCounts).sort((a, b) => categoryCounts[b] - categoryCounts[a])[0];

    const totalIncome = transactions.filter(t => t.type === 'income').reduce((acc, t) => acc + t.amount, 0);
    const totalExpense = expenses.reduce((acc, t) => acc + t.amount, 0);
    const savingRatio = ((totalIncome - totalExpense) / totalIncome * 100).toFixed(1);

    return {
      highestSpending: { category: highestSpendingCategory, amount: highestAmount },
      mostFrequent: mostFrequentCategory,
      savingRatio,
      savingRate: (totalExpense / totalIncome * 100).toFixed(0)
    };
  }, [transactions]);

  const cards = [
    {
      title: "Spending Limit",
      content: `Your biggest spent is in ${insights.highestSpending.category} ($${insights.highestSpending.amount.toLocaleString()})`,
      icon: <Target className="w-5 h-5 text-danger" />,
      bg: "bg-danger/10",
      border: "border-danger/30"
    },
    {
      title: "Saving Ratio",
      content: `You are saving about ${insights.savingRatio}% of your total income. Good work!`,
      icon: <TrendingDown className="w-5 h-5 text-success" />,
      bg: "bg-success/10",
      border: "border-success/30"
    },
    {
      title: "Frequent Spend",
      content: `You frequently spend money on ${insights.mostFrequent}. Consider checking for subscriptions or habits.`,
      icon: <Zap className="w-5 h-5 text-primary" />,
      bg: "bg-primary/10",
      border: "border-primary/30"
    },
    {
       title: "Smart Observation",
       content: `Your expenses account for ${insights.savingRate}% of your income. Typically, 50% is the ideal benchmark.`,
       icon: <Lightbulb className="w-5 h-5 text-warning" />,
       bg: "bg-warning/10",
       border: "border-warning/30"
    }
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      {cards.map((card, idx) => (
        <motion.div
          key={idx}
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: idx * 0.1 }}
          className={`flex flex-col gap-3 p-5 rounded-2xl border ${card.border} ${card.bg} relative overflow-hidden group`}
        >
          <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:scale-150 transition-transform duration-500">
             {card.icon}
          </div>
          <div className="flex items-center gap-3">
             <div className="p-2 rounded-lg bg-white/20">
               {card.icon}
             </div>
             <h4 className="font-bold text-sm">{card.title}</h4>
          </div>
          <p className="text-xs font-semibold leading-relaxed opacity-80">{card.content}</p>
        </motion.div>
      ))}
    </div>
  );
};

export default Insights;
