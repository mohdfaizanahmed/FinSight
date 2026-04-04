'use client';
import Layout from '../../components/layout/Layout';
import TransactionFilters from '../../components/transactions/TransactionFilters';
import TransactionList from '../../components/transactions/TransactionList';
import useStore from '../../store/useStore';
import { motion } from 'framer-motion';
import { formatCurrency } from '../../lib/utils';

export default function TransactionsPage() {
  const { getSummary, getFilteredTransactions, darkMode } = useStore();
  const { income, expenses } = getSummary();
  const filtered = getFilteredTransactions();

  const textMuted = darkMode ? 'rgba(255,255,255,0.4)' : 'rgba(0,0,0,0.4)';

  const quickStats = [
    { label: 'Filtered Results', value: filtered.length, suffix: ' txns', color: '#8b5cf6' },
    { label: 'Filtered Income', value: formatCurrency(filtered.filter(t=>t.type==='income').reduce((s,t)=>s+t.amount,0)), color: '#10b981' },
    { label: 'Filtered Expenses', value: formatCurrency(filtered.filter(t=>t.type==='expense').reduce((s,t)=>s+t.amount,0)), color: '#ef4444' },
  ];

  return (
    <Layout>
      {/* Quick stats bar */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-wrap gap-4 mb-5"
      >
        {quickStats.map((s) => (
          <div
            key={s.label}
            className="flex items-center gap-3 px-4 py-3 rounded-xl"
            style={{
              background: darkMode ? 'rgba(255,255,255,0.04)' : 'rgba(255,255,255,0.8)',
              backdropFilter: 'blur(16px)',
              border: `1px solid ${s.color}25`,
            }}
          >
            <div className="w-2 h-2 rounded-full" style={{ background: s.color }} />
            <span className="text-xs" style={{ color: textMuted }}>{s.label}</span>
            <span className="text-sm font-bold" style={{ color: s.color }}>
              {s.value}{s.suffix || ''}
            </span>
          </div>
        ))}
      </motion.div>

      <TransactionFilters />
      <TransactionList />
    </Layout>
  );
}
