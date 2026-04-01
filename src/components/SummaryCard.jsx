import React from 'react';
import { motion } from 'framer-motion';
import { TrendingUp, TrendingDown, Wallet } from 'lucide-react';
import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";

function cn(...inputs) {
  return twMerge(clsx(inputs));
}

const SummaryCard = ({ title, value, type, trend }) => {
  const isPositive = trend >= 0;
  
  const icons = {
    balance: <Wallet className="w-6 h-6 text-primary" />,
    income: <TrendingUp className="w-6 h-6 text-success" />,
    expense: <TrendingDown className="w-6 h-6 text-danger" />,
  };

  const bgColors = {
    balance: "bg-primary/10",
    income: "bg-success/10",
    expense: "bg-danger/10",
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -5 }}
      className="glass-card p-6 rounded-2xl flex flex-col gap-4 border-l-4 border-l-primary"
      style={{ borderLeftColor: type === 'income' ? '#22c55e' : type === 'expense' ? '#ef4444' : '#3b82f6' }}
    >
      <div className="flex justify-between items-start">
        <div className={cn("p-3 rounded-xl", bgColors[type])}>
          {icons[type]}
        </div>
        {trend && (
          <div className={cn(
            "flex items-center gap-1 text-xs font-semibold px-2 py-1 rounded-full",
            isPositive ? "bg-success/10 text-success" : "bg-danger/10 text-danger"
          )}>
            {isPositive ? <TrendingUp size={12} /> : <TrendingDown size={12} />}
            {Math.abs(trend)}%
          </div>
        )}
      </div>
      
      <div className="space-y-1">
        <p className="text-sm font-medium text-muted-foreground">{title}</p>
        <h3 className="text-3xl font-bold tracking-tight">
          ${value.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
        </h3>
      </div>
    </motion.div>
  );
};

export default SummaryCard;
