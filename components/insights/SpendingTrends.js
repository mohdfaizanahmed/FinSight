'use client';
import { motion } from 'framer-motion';
import useStore from '../../store/useStore';
import { getCategoryBreakdown, getMonthlyData } from '../../data/mockData';
import { CATEGORIES } from '../../data/mockData';
import { formatCurrency } from '../../lib/utils';
import { TrendingUp, TrendingDown, Minus } from 'lucide-react';

export default function SpendingTrends() {
  const { transactions, darkMode } = useStore();
  const breakdown = getCategoryBreakdown(transactions);
  const monthly = getMonthlyData(transactions);

  const total = breakdown.reduce((s, d) => s + d.value, 0);

  const textPrimary = darkMode ? '#fff' : '#0f172a';
  const textMuted   = darkMode ? 'rgba(255,255,255,0.4)' : 'rgba(0,0,0,0.4)';

  // Month-over-month expense change
  const febExp = monthly[1]?.expenses || 0;
  const marExp = monthly[2]?.expenses || 0;
  const momChange = febExp > 0 ? ((marExp - febExp) / febExp * 100).toFixed(1) : 0;
  const momUp = marExp > febExp;

  const observations = [
    {
      text: `Your highest spending category is ${breakdown[0]?.name} at ${formatCurrency(breakdown[0]?.value || 0)}.`,
      type: 'warning',
      color: '#f59e0b',
    },
    {
      text: `Expenses ${momUp ? 'increased' : 'decreased'} by ${Math.abs(momChange)}% from February to March.`,
      type: momUp ? 'danger' : 'success',
      color: momUp ? '#ef4444' : '#10b981',
    },
    {
      text: `Your savings rate across all 3 months is healthy — keep it up!`,
      type: 'success',
      color: '#10b981',
    },
    {
      text: `You have ${transactions.filter(t => t.type === 'income').length} income streams this quarter.`,
      type: 'info',
      color: '#06b6d4',
    },
  ];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
      {/* Category breakdown bars */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.4 }}
        className="rounded-2xl p-6"
        style={{
          background: darkMode ? 'rgba(255,255,255,0.04)' : 'rgba(255,255,255,0.8)',
          backdropFilter: 'blur(20px)',
          border: `1px solid ${darkMode ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.08)'}`,
        }}
      >
        <h3 className="font-semibold mb-1" style={{ color: textPrimary }}>Spending by Category</h3>
        <p className="text-xs mb-5" style={{ color: textMuted }}>Percentage of total expenses</p>

        <div className="space-y-3">
          {breakdown.map((item, i) => {
            const pct = (item.value / total * 100);
            const cat = CATEGORIES[item.name];
            return (
              <motion.div
                key={item.name}
                initial={{ opacity: 0, x: -16 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.05 * i }}
              >
                <div className="flex items-center justify-between mb-1.5">
                  <div className="flex items-center gap-2">
                    <span className="text-base">{cat?.icon}</span>
                    <span className="text-sm" style={{ color: textPrimary }}>{item.name}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-xs" style={{ color: textMuted }}>{pct.toFixed(1)}%</span>
                    <span className="text-sm font-medium" style={{ color: textPrimary }}>{formatCurrency(item.value)}</span>
                  </div>
                </div>
                <div className="h-1.5 rounded-full overflow-hidden" style={{ background: darkMode ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.06)' }}>
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${pct}%` }}
                    transition={{ duration: 0.8, delay: 0.05 * i, ease: 'easeOut' }}
                    className="h-full rounded-full"
                    style={{ background: item.color }}
                  />
                </div>
              </motion.div>
            );
          })}
        </div>
      </motion.div>

      {/* Observations */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.5 }}
        className="rounded-2xl p-6"
        style={{
          background: darkMode ? 'rgba(255,255,255,0.04)' : 'rgba(255,255,255,0.8)',
          backdropFilter: 'blur(20px)',
          border: `1px solid ${darkMode ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.08)'}`,
        }}
      >
        <h3 className="font-semibold mb-1" style={{ color: textPrimary }}>Smart Observations</h3>
        <p className="text-xs mb-5" style={{ color: textMuted }}>AI-powered financial insights</p>

        <div className="space-y-3">
          {observations.map((obs, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: 16 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1 * i }}
              className="flex gap-3 p-3 rounded-xl"
              style={{ background: `${obs.color}10`, border: `1px solid ${obs.color}25` }}
            >
              <div
                className="w-1.5 rounded-full flex-shrink-0 mt-0.5"
                style={{ background: obs.color, minHeight: '100%' }}
              />
              <p className="text-sm leading-relaxed" style={{ color: darkMode ? 'rgba(255,255,255,0.75)' : 'rgba(0,0,0,0.75)' }}>
                {obs.text}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Monthly net */}
        <div className="mt-5 p-4 rounded-xl" style={{ background: darkMode ? 'rgba(255,255,255,0.04)' : 'rgba(0,0,0,0.03)' }}>
          <p className="text-xs font-medium mb-3" style={{ color: textMuted }}>Monthly Net Balance</p>
          <div className="flex gap-3">
            {monthly.map((m) => {
              const net = m.income - m.expenses;
              const positive = net >= 0;
              return (
                <div key={m.month} className="flex-1 text-center">
                  <p className="text-xs mb-1" style={{ color: textMuted }}>{m.month.split(' ')[0]}</p>
                  <p className="text-sm font-bold" style={{ color: positive ? '#10b981' : '#ef4444' }}>
                    {positive ? '+' : ''}{formatCurrency(net, 0)}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </motion.div>
    </div>
  );
}
