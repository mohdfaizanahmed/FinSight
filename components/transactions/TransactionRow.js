'use client';
import { motion } from 'framer-motion';
import { Trash2, Edit2, ChevronLeft } from 'lucide-react';
import { CATEGORIES } from '../../data/mockData';
import { formatCurrency, formatDate } from '../../lib/utils';
import Badge from '../ui/Badge';
import useStore from '../../store/useStore';

export default function TransactionRow({ tx, index, onEdit }) {
  const { role, deleteTransaction, darkMode } = useStore();
  const cat = CATEGORIES[tx.category] || { color: '#8b5cf6', bg: 'rgba(139,92,246,0.15)', icon: '•' };
  const isIncome = tx.type === 'income';
  const textPrimary = darkMode ? '#fff' : '#0f172a';
  const textMuted   = darkMode ? 'rgba(255,255,255,0.4)' : 'rgba(0,0,0,0.4)';

  return (
    <motion.div
      initial={{ opacity: 0, x: -16 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: 16 }}
      transition={{ delay: index * 0.03 }}
      className="flex items-center gap-4 p-4 rounded-xl group transition-all duration-200"
      style={{
        background: darkMode ? 'rgba(255,255,255,0.02)' : 'rgba(0,0,0,0.02)',
        border: `1px solid transparent`,
      }}
      whileHover={{
        background: darkMode ? 'rgba(139,92,246,0.07)' : 'rgba(139,92,246,0.04)',
        borderColor: 'rgba(139,92,246,0.15)',
      }}
    >
      {/* Icon */}
      <div
        className="w-10 h-10 rounded-xl flex items-center justify-center text-lg flex-shrink-0"
        style={{ background: cat.bg }}
      >
        {cat.icon}
      </div>

      {/* Description */}
      <div className="flex-1 min-w-0">
        <p className="text-sm font-medium truncate" style={{ color: textPrimary }}>
          {tx.description}
        </p>
        <p className="text-xs mt-0.5" style={{ color: textMuted }}>
          {formatDate(tx.date)}
        </p>
      </div>

      {/* Category badge */}
      <div className="hidden sm:block">
        <Badge category={tx.category} size="sm" />
      </div>

      {/* Type badge */}
      <div className="hidden md:block">
        <Badge type={tx.type} />
      </div>

      {/* Amount */}
      <span
        className="text-sm font-bold min-w-24 text-right"
        style={{ color: isIncome ? '#10b981' : '#ef4444' }}
      >
        {isIncome ? '+' : '-'}{formatCurrency(tx.amount)}
      </span>

      {/* Mobile swipe hint */}
      <ChevronLeft size={12} className="sm:hidden swipe-hint flex-shrink-0" style={{ color: 'rgba(139,92,246,0.4)' }} />

      {/* Actions (admin only) */}
      {role === 'admin' && (
        <div className="hidden sm:flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => onEdit(tx)}
            className="p-1.5 rounded-lg focus:outline-none transition-all"
            style={{ background: 'rgba(139,92,246,0.15)', color: '#8b5cf6' }}
          >
            <Edit2 size={13} />
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => deleteTransaction(tx.id)}
            className="p-1.5 rounded-lg focus:outline-none transition-all"
            style={{ background: 'rgba(239,68,68,0.15)', color: '#ef4444' }}
          >
            <Trash2 size={13} />
          </motion.button>
        </div>
      )}
    </motion.div>
  );
}
