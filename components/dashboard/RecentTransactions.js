'use client';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import useStore from '../../store/useStore';
import { CATEGORIES } from '../../data/mockData';
import { formatCurrency, formatDateShort } from '../../lib/utils';

export default function RecentTransactions() {
  const { transactions, darkMode } = useStore();
  const recent = [...transactions]
    .sort((a, b) => new Date(b.date) - new Date(a.date))
    .slice(0, 6);

  const textPrimary = darkMode ? '#fff' : '#0f172a';
  const textMuted   = darkMode ? 'rgba(255,255,255,0.4)' : 'rgba(0,0,0,0.4)';

  return (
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
      <div className="flex items-center justify-between mb-5">
        <div>
          <h3 className="font-semibold" style={{ color: textPrimary }}>Recent Transactions</h3>
          <p className="text-xs mt-0.5" style={{ color: textMuted }}>Latest activity</p>
        </div>
        <Link href="/transactions">
          <motion.div
            whileHover={{ x: 2 }}
            className="flex items-center gap-1 text-xs font-medium cursor-pointer"
            style={{ color: '#8b5cf6' }}
          >
            View all <ArrowRight size={13} />
          </motion.div>
        </Link>
      </div>

      <div className="space-y-3">
        {recent.map((tx, i) => {
          const cat = CATEGORIES[tx.category] || { color: '#8b5cf6', bg: 'rgba(139,92,246,0.15)', icon: '•' };
          const isIncome = tx.type === 'income';
          return (
            <motion.div
              key={tx.id}
              initial={{ opacity: 0, x: -12 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.05 * i }}
              className="flex items-center gap-3 p-3 rounded-xl transition-all duration-200"
              style={{
                background: darkMode ? 'rgba(255,255,255,0.03)' : 'rgba(0,0,0,0.03)',
              }}
              whileHover={{
                background: darkMode ? 'rgba(139,92,246,0.08)' : 'rgba(139,92,246,0.05)',
              }}
            >
              <div
                className="w-9 h-9 rounded-xl flex items-center justify-center text-base flex-shrink-0"
                style={{ background: cat.bg }}
              >
                {cat.icon}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium truncate" style={{ color: textPrimary }}>
                  {tx.description}
                </p>
                <p className="text-xs mt-0.5" style={{ color: textMuted }}>
                  {formatDateShort(tx.date)} · {tx.category}
                </p>
              </div>
              <span
                className="text-sm font-bold flex-shrink-0"
                style={{ color: isIncome ? '#10b981' : '#ef4444' }}
              >
                {isIncome ? '+' : '-'}{formatCurrency(tx.amount)}
              </span>
            </motion.div>
          );
        })}
      </div>
    </motion.div>
  );
}
