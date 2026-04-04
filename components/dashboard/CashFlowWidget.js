'use client';
import { motion } from 'framer-motion';
import { ArrowDownLeft, ArrowUpRight } from 'lucide-react';
import useStore from '../../store/useStore';
import { formatCurrency } from '../../lib/utils';

export default function CashFlowWidget() {
  const { getSummary, darkMode } = useStore();
  const { income, expenses } = getSummary();
  const total = income + expenses;
  const incomePct = total > 0 ? (income / total) * 100 : 50;
  const expensePct = 100 - incomePct;

  const textPrimary = darkMode ? '#fff' : '#0f172a';
  const textMuted   = darkMode ? 'rgba(255,255,255,0.45)' : 'rgba(0,0,0,0.45)';

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.1 }}
      className="rounded-2xl p-6 card-hover-glow"
      style={{
        background: darkMode ? 'rgba(255,255,255,0.04)' : 'rgba(255,255,255,0.8)',
        backdropFilter: 'blur(20px)',
        border: `1px solid ${darkMode ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.08)'}`,
      }}
    >
      <h3 className="font-semibold mb-1" style={{ color: textPrimary }}>Cash Flow</h3>
      <p className="text-xs mb-5" style={{ color: textMuted }}>Income vs Expenses ratio</p>

      {/* Stacked bar */}
      <div className="relative h-6 rounded-full overflow-hidden mb-4" style={{ background: darkMode ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.06)' }}>
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${incomePct}%` }}
          transition={{ duration: 1.2, ease: 'easeOut' }}
          className="absolute left-0 top-0 h-full fill-bar"
          style={{ background: 'linear-gradient(90deg, #10b981, #059669)', borderRadius: '9999px 0 0 9999px' }}
        />
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${expensePct}%` }}
          transition={{ duration: 1.2, ease: 'easeOut', delay: 0.1 }}
          className="absolute right-0 top-0 h-full fill-bar"
          style={{ background: 'linear-gradient(90deg, #f87171, #ef4444)', borderRadius: '0 9999px 9999px 0' }}
        />
        {/* Center divider dot */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-2 h-2 rounded-full bg-white z-10 shadow" />
      </div>

      {/* Labels */}
      <div className="flex justify-between">
        <div className="flex items-center gap-2">
          <div className="w-2.5 h-2.5 rounded-full" style={{ background: '#10b981' }} />
          <div>
            <p className="text-xs font-semibold" style={{ color: '#10b981' }}>{incomePct.toFixed(1)}%</p>
            <p className="text-xs" style={{ color: textMuted }}>Income</p>
            <p className="text-sm font-bold" style={{ color: textPrimary }}>{formatCurrency(income)}</p>
          </div>
        </div>
        <div className="flex items-center gap-2 text-right">
          <div>
            <p className="text-xs font-semibold" style={{ color: '#ef4444' }}>{expensePct.toFixed(1)}%</p>
            <p className="text-xs" style={{ color: textMuted }}>Expenses</p>
            <p className="text-sm font-bold" style={{ color: textPrimary }}>{formatCurrency(expenses)}</p>
          </div>
          <div className="w-2.5 h-2.5 rounded-full" style={{ background: '#ef4444' }} />
        </div>
      </div>
    </motion.div>
  );
}
