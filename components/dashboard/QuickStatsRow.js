'use client';
import { motion } from 'framer-motion';
import { Zap, Calendar, TrendingDown } from 'lucide-react';
import useStore from '../../store/useStore';
import { formatCurrency } from '../../lib/utils';

export default function QuickStatsRow() {
  const { transactions, darkMode } = useStore();

  const textPrimary = darkMode ? '#fff' : '#0f172a';
  const textMuted   = darkMode ? 'rgba(255,255,255,0.45)' : 'rgba(0,0,0,0.45)';
  const cardBg      = darkMode ? 'rgba(255,255,255,0.04)' : 'rgba(255,255,255,0.8)';

  // Largest single transaction
  const largest = transactions.reduce((max, t) => t.amount > (max?.amount || 0) ? t : max, null);

  // Average daily spend (expenses / distinct days with transactions)
  const expenses = transactions.filter((t) => t.type === 'expense');
  const uniqueDays = new Set(expenses.map((t) => t.date)).size;
  const avgDaily = uniqueDays > 0 ? expenses.reduce((s, t) => s + t.amount, 0) / uniqueDays : 0;

  // Days until month end (from today 2026-04-03)
  const today = new Date('2026-04-03');
  const endOfMonth = new Date(today.getFullYear(), today.getMonth() + 1, 0);
  const daysLeft = Math.ceil((endOfMonth - today) / (1000 * 60 * 60 * 24));

  const stats = [
    {
      label: 'Largest Transaction',
      value: largest ? formatCurrency(largest.amount) : '-',
      sub: largest?.description || '',
      Icon: Zap,
      color: '#f59e0b',
      bg: 'rgba(245,158,11,0.1)',
      delay: 0,
    },
    {
      label: 'Avg Daily Spend',
      value: formatCurrency(avgDaily),
      sub: `across ${uniqueDays} days`,
      Icon: TrendingDown,
      color: '#ef4444',
      bg: 'rgba(239,68,68,0.1)',
      delay: 0.05,
    },
    {
      label: 'Days Until Month End',
      value: `${daysLeft}`,
      sub: 'April 2026',
      Icon: Calendar,
      color: '#8b5cf6',
      bg: 'rgba(139,92,246,0.1)',
      delay: 0.1,
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-5">
      {stats.map(({ label, value, sub, Icon, color, bg, delay }) => (
        <motion.div
          key={label}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay }}
          className="flex items-center gap-4 p-4 rounded-2xl card-hover-glow"
          style={{
            background: cardBg,
            backdropFilter: 'blur(20px)',
            border: `1px solid ${darkMode ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.08)'}`,
          }}
        >
          <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0" style={{ background: bg }}>
            <Icon size={18} style={{ color }} />
          </div>
          <div className="min-w-0">
            <p className="text-xs" style={{ color: textMuted }}>{label}</p>
            <p className="text-base font-bold truncate" style={{ color }}>{value}</p>
            {sub && <p className="text-xs truncate" style={{ color: textMuted }}>{sub}</p>}
          </div>
        </motion.div>
      ))}
    </div>
  );
}
