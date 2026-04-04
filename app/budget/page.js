'use client';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Lock, Edit2, Check, X, PiggyBank, TrendingDown, TrendingUp, Download } from 'lucide-react';
import Layout from '../../components/layout/Layout';
import useStore from '../../store/useStore';
import { CATEGORIES } from '../../data/mockData';
import { formatCurrency } from '../../lib/utils';

function CircularRing({ pct, size = 80, strokeWidth = 7, color }) {
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - Math.min(pct, 100) / 100 * circumference;

  return (
    <svg width={size} height={size} className="transform -rotate-90 flex-shrink-0">
      <circle cx={size/2} cy={size/2} r={radius} fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth={strokeWidth} />
      <circle
        cx={size/2} cy={size/2} r={radius} fill="none"
        stroke={color} strokeWidth={strokeWidth} strokeLinecap="round"
        strokeDasharray={circumference}
        strokeDashoffset={offset}
        style={{ transition: 'stroke-dashoffset 1s ease, stroke 0.5s ease' }}
      />
    </svg>
  );
}

function getColor(pct) {
  if (pct < 70) return '#10b981';
  if (pct < 90) return '#f59e0b';
  return '#ef4444';
}

const EXPENSE_CATS = Object.keys(CATEGORIES).filter((c) => !['Salary', 'Freelance'].includes(c));

export default function BudgetPage() {
  const { transactions, budgets, setBudget, role, darkMode } = useStore();
  const [editing, setEditing] = useState(null);
  const [editVal, setEditVal] = useState('');

  const textPrimary = darkMode ? '#fff' : '#0f172a';
  const textMuted   = darkMode ? 'rgba(255,255,255,0.45)' : 'rgba(0,0,0,0.45)';
  const cardBg      = darkMode ? 'rgba(255,255,255,0.04)' : 'rgba(255,255,255,0.8)';
  const inputStyle  = {
    background: darkMode ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.04)',
    border: `1px solid ${darkMode ? 'rgba(255,255,255,0.15)' : 'rgba(0,0,0,0.15)'}`,
    color: textPrimary,
    borderRadius: '0.5rem',
    padding: '0.375rem 0.625rem',
    fontSize: '0.875rem',
    outline: 'none',
    width: '90px',
  };

  const catData = EXPENSE_CATS.map((cat) => {
    const actual = transactions
      .filter((t) => t.category === cat && t.type === 'expense')
      .reduce((s, t) => s + t.amount, 0);
    const budget = budgets[cat] || 0;
    const pct = budget > 0 ? (actual / budget) * 100 : 0;
    return { cat, actual, budget, pct };
  });

  const totalBudget = catData.reduce((s, d) => s + d.budget, 0);
  const totalActual = catData.reduce((s, d) => s + d.actual, 0);
  const totalPct = totalBudget > 0 ? (totalActual / totalBudget) * 100 : 0;
  const totalColor = getColor(totalPct);

  const startEdit = (cat, val) => {
    if (role !== 'admin') return;
    setEditing(cat);
    setEditVal(String(val));
  };

  const saveEdit = (cat) => {
    const v = parseFloat(editVal);
    if (!isNaN(v) && v >= 0) setBudget(cat, v);
    setEditing(null);
  };

  const handleDownloadCSV = () => {
    // CSV headers
    const headers = ['Category', 'Actual Spent', 'Monthly Budget', 'Percentage'];

    // Map data to CSV rows
    const rows = catData.map(d => [
      d.cat,
      d.actual,
      d.budget,
      `${d.pct.toFixed(1)}%`
    ]);

    // Combine headers and rows
    const csvContent = [
      headers.join(','),
      ...rows.map(r => r.join(','))
    ].join('\n');

    // Create a blob and trigger download
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', `budget_report_${new Date().toISOString().split('T')[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <Layout>
      {/* Total budget overview */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="rounded-2xl p-6 mb-6 card-hover-glow relative overflow-hidden"
        style={{
          background: darkMode ? 'rgba(255,255,255,0.04)' : 'rgba(255,255,255,0.8)',
          backdropFilter: 'blur(20px)',
          border: `1px solid ${darkMode ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.08)'}`,
        }}
      >
        {/* Download button */}
        <button
          onClick={handleDownloadCSV}
          className="absolute top-6 right-6 flex items-center gap-2 px-3 py-1.5 text-xs font-medium transition-all duration-200 rounded-lg hover:opacity-80 active:scale-95"
          style={{
            background: 'linear-gradient(135deg, #10b981, #059669)',
            color: '#fff',
            border: 'none',
            zIndex: 10,
          }}
          title="Download Budget CSV"
        >
          <Download size={14} />
          <span>Export CSV</span>
        </button>

        <div className="flex flex-col sm:flex-row items-center gap-6">
          {/* Big progress ring */}
          <div className="relative flex-shrink-0">
            <CircularRing pct={totalPct} size={140} strokeWidth={12} color={totalColor} />
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-3xl font-bold" style={{ color: totalColor }}>{totalPct.toFixed(0)}%</span>
              <span className="text-xs" style={{ color: textMuted }}>of budget</span>
            </div>
          </div>

          <div className="flex-1 w-full">
            <h2 className="text-xl font-bold mb-1 gradient-text">Monthly Budget Overview</h2>
            <p className="text-sm mb-4" style={{ color: textMuted }}>
              {role === 'admin' ? 'Click any category budget to edit' : 'View-only mode'}
            </p>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
              {[
                { label: 'Total Budget', value: formatCurrency(totalBudget), color: '#8b5cf6', Icon: PiggyBank },
                { label: 'Total Spent', value: formatCurrency(totalActual), color: totalColor, Icon: TrendingDown },
                { label: 'Remaining', value: formatCurrency(Math.max(totalBudget - totalActual, 0)), color: '#10b981', Icon: TrendingUp },
              ].map(({ label, value, color, Icon }) => (
                <div key={label} className="p-3 rounded-xl" style={{ background: `${color}15`, border: `1px solid ${color}30` }}>
                  <Icon size={16} style={{ color, marginBottom: 4 }} />
                  <p className="text-xs" style={{ color: textMuted }}>{label}</p>
                  <p className="text-base font-bold" style={{ color }}>{value}</p>
                </div>
              ))}
            </div>

            {/* Big progress bar */}
            <div className="mt-4 h-3 rounded-full overflow-hidden" style={{ background: darkMode ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.06)' }}>
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${Math.min(totalPct, 100)}%` }}
                transition={{ duration: 1.2, ease: 'easeOut' }}
                className="h-full rounded-full"
                style={{ background: `linear-gradient(90deg, ${totalColor}99, ${totalColor})` }}
              />
            </div>
            <div className="flex justify-between mt-1">
              <span className="text-xs" style={{ color: textMuted }}>0</span>
              <span className="text-xs" style={{ color: textMuted }}>{formatCurrency(totalBudget)}</span>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Category budget cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
        {catData.map(({ cat, actual, budget, pct }, i) => {
          const color = getColor(pct);
          const catInfo = CATEGORIES[cat];
          const isEditing = editing === cat;

          return (
            <motion.div
              key={cat}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: i * 0.05 }}
              className="rounded-2xl p-5 card-hover-glow"
              style={{
                background: cardBg,
                backdropFilter: 'blur(20px)',
                border: `1px solid ${darkMode ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.08)'}`,
              }}
            >
              <div className="flex items-center gap-4">
                {/* Ring */}
                <div className="relative flex-shrink-0">
                  <CircularRing pct={pct} size={70} strokeWidth={6} color={budget > 0 ? color : '#8b5cf6'} />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="text-xl">{catInfo?.icon}</span>
                  </div>
                </div>

                {/* Info */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between mb-0.5">
                    <p className="font-semibold text-sm truncate" style={{ color: textPrimary }}>{cat}</p>
                    {budget > 0 && (
                      <span
                        className="text-xs font-bold px-1.5 py-0.5 rounded-full flex-shrink-0 ml-1"
                        style={{ background: `${color}20`, color }}
                      >
                        {pct.toFixed(0)}%
                      </span>
                    )}
                  </div>

                  <p className="text-xs mb-2" style={{ color: textMuted }}>
                    Spent: <span style={{ color: textPrimary, fontWeight: 600 }}>{formatCurrency(actual, 0)}</span>
                  </p>

                  {/* Budget edit */}
                  <div className="flex items-center gap-2">
                    <span className="text-xs" style={{ color: textMuted }}>Budget:</span>
                    <AnimatePresence mode="wait">
                      {isEditing ? (
                        <motion.div
                          key="edit"
                          initial={{ opacity: 0, scale: 0.9 }}
                          animate={{ opacity: 1, scale: 1 }}
                          exit={{ opacity: 0, scale: 0.9 }}
                          className="flex items-center gap-1"
                        >
                          <input
                            type="number"
                            value={editVal}
                            onChange={(e) => setEditVal(e.target.value)}
                            style={inputStyle}
                            autoFocus
                            onKeyDown={(e) => { if (e.key === 'Enter') saveEdit(cat); if (e.key === 'Escape') setEditing(null); }}
                          />
                          <motion.button whileTap={{ scale: 0.9 }} onClick={() => saveEdit(cat)} className="p-1 rounded-md focus:outline-none" style={{ background: 'rgba(16,185,129,0.2)', color: '#10b981' }}>
                            <Check size={12} />
                          </motion.button>
                          <motion.button whileTap={{ scale: 0.9 }} onClick={() => setEditing(null)} className="p-1 rounded-md focus:outline-none" style={{ background: 'rgba(239,68,68,0.2)', color: '#ef4444' }}>
                            <X size={12} />
                          </motion.button>
                        </motion.div>
                      ) : (
                        <motion.div
                          key="display"
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          className="flex items-center gap-1"
                        >
                          <span className="text-sm font-semibold" style={{ color: budget > 0 ? color : textMuted }}>
                            {budget > 0 ? formatCurrency(budget, 0) : 'Not set'}
                          </span>
                          {role === 'admin' && (
                            <motion.button
                              whileHover={{ scale: 1.1 }}
                              whileTap={{ scale: 0.9 }}
                              onClick={() => startEdit(cat, budget)}
                              className="p-1 rounded-md focus:outline-none"
                              style={{ background: 'rgba(139,92,246,0.1)', color: '#8b5cf6' }}
                            >
                              <Edit2 size={10} />
                            </motion.button>
                          )}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>

                  {/* Mini progress bar */}
                  {budget > 0 && (
                    <div className="mt-2 h-1.5 rounded-full overflow-hidden" style={{ background: darkMode ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.06)' }}>
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${Math.min(pct, 100)}%` }}
                        transition={{ duration: 0.9, delay: i * 0.05, ease: 'easeOut' }}
                        className="h-full rounded-full"
                        style={{ background: `linear-gradient(90deg, ${color}99, ${color})` }}
                      />
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Admin note */}
      {role !== 'admin' && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="mt-6 flex items-center gap-2 px-4 py-3 rounded-xl"
          style={{ background: 'rgba(245,158,11,0.1)', border: '1px solid rgba(245,158,11,0.2)' }}
        >
          <Lock size={14} style={{ color: '#f59e0b' }} />
          <p className="text-sm" style={{ color: '#f59e0b' }}>
            Switch to Admin role to edit budget targets.
          </p>
        </motion.div>
      )}
    </Layout>
  );
}
