'use client';
import { motion } from 'framer-motion';
import useStore from '../../store/useStore';
import { CATEGORIES } from '../../data/mockData';
import { formatCurrency } from '../../lib/utils';

export default function BudgetVsActual() {
  const { transactions, budgets, darkMode } = useStore();

  const textPrimary = darkMode ? '#fff' : '#0f172a';
  const textMuted   = darkMode ? 'rgba(255,255,255,0.45)' : 'rgba(0,0,0,0.45)';

  const expenseCategories = Object.keys(CATEGORIES).filter((c) => !['Salary', 'Freelance', 'Investment'].includes(c));

  const data = expenseCategories
    .map((cat) => {
      const actual = transactions
        .filter((t) => t.category === cat && t.type === 'expense')
        .reduce((s, t) => s + t.amount, 0);
      const budget = budgets[cat] || 0;
      return { cat, actual, budget, pct: budget > 0 ? Math.min((actual / budget) * 100, 120) : 0 };
    })
    .filter((d) => d.budget > 0)
    .sort((a, b) => b.pct - a.pct);

  const getBarColor = (pct) => {
    if (pct < 70) return '#10b981';
    if (pct < 90) return '#f59e0b';
    return '#ef4444';
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.4 }}
      className="rounded-2xl p-6 card-hover-glow"
      style={{
        background: darkMode ? 'rgba(255,255,255,0.04)' : 'rgba(255,255,255,0.8)',
        backdropFilter: 'blur(20px)',
        border: `1px solid ${darkMode ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.08)'}`,
      }}
    >
      <h3 className="font-semibold mb-1" style={{ color: textPrimary }}>Budget vs Actual</h3>
      <p className="text-xs mb-5" style={{ color: textMuted }}>Spending against monthly budget targets</p>

      <div className="space-y-4">
        {data.map(({ cat, actual, budget, pct }, i) => {
          const color = getBarColor(pct);
          const icon  = CATEGORIES[cat]?.icon || '•';
          return (
            <motion.div
              key={cat}
              initial={{ opacity: 0, x: -12 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.04 * i }}
            >
              <div className="flex items-center justify-between mb-1.5">
                <div className="flex items-center gap-2">
                  <span>{icon}</span>
                  <span className="text-sm" style={{ color: textPrimary }}>{cat}</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-xs" style={{ color: textMuted }}>{formatCurrency(actual, 0)}</span>
                  <span className="text-xs" style={{ color: textMuted }}>/</span>
                  <span className="text-xs font-medium" style={{ color: textPrimary }}>{formatCurrency(budget, 0)}</span>
                  <span
                    className="text-xs font-bold px-1.5 py-0.5 rounded-full"
                    style={{ background: `${color}20`, color }}
                  >
                    {pct.toFixed(0)}%
                  </span>
                </div>
              </div>
              {/* Track */}
              <div className="h-2 rounded-full overflow-hidden relative" style={{ background: darkMode ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.06)' }}>
                {/* Budget marker */}
                <div className="absolute top-0 right-0 bottom-0 w-0.5" style={{ background: darkMode ? 'rgba(255,255,255,0.2)' : 'rgba(0,0,0,0.2)' }} />
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${Math.min(pct, 100)}%` }}
                  transition={{ duration: 0.9, delay: 0.04 * i, ease: 'easeOut' }}
                  className="h-full rounded-full"
                  style={{ background: `linear-gradient(90deg, ${color}99, ${color})` }}
                />
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Legend */}
      <div className="flex gap-4 mt-4 pt-4" style={{ borderTop: `1px solid ${darkMode ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.06)'}` }}>
        {[['#10b981', '< 70%'], ['#f59e0b', '70-90%'], ['#ef4444', '> 90%']].map(([c, l]) => (
          <div key={l} className="flex items-center gap-1.5">
            <div className="w-2.5 h-2.5 rounded-full" style={{ background: c }} />
            <span className="text-xs" style={{ color: textMuted }}>{l}</span>
          </div>
        ))}
      </div>
    </motion.div>
  );
}
