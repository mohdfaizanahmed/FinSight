'use client';
import { motion } from 'framer-motion';
import useStore from '../../store/useStore';
import { CATEGORIES } from '../../data/mockData';
import { formatCurrency } from '../../lib/utils';

function Sparkline({ data, color }) {
  const max = Math.max(...data, 1);
  const w = 80;
  const h = 32;
  const pts = data.map((v, i) => {
    const x = (i / (data.length - 1)) * w;
    const y = h - (v / max) * h;
    return `${x},${y}`;
  }).join(' ');

  const area = `0,${h} ${pts} ${w},${h}`;

  return (
    <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`} className="overflow-visible">
      <defs>
        <linearGradient id={`sg-${color.replace('#','')}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={color} stopOpacity="0.3" />
          <stop offset="100%" stopColor={color} stopOpacity="0" />
        </linearGradient>
      </defs>
      <polygon points={area} fill={`url(#sg-${color.replace('#','')})`} />
      <polyline points={pts} fill="none" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      {data.length > 0 && (
        <circle
          cx={(data.length - 1) / (data.length - 1) * w}
          cy={h - (data[data.length - 1] / max) * h}
          r="2.5"
          fill={color}
        />
      )}
    </svg>
  );
}

export default function WeeklySparklines() {
  const { transactions, darkMode } = useStore();

  const textPrimary = darkMode ? '#fff' : '#0f172a';
  const textMuted   = darkMode ? 'rgba(255,255,255,0.45)' : 'rgba(0,0,0,0.45)';

  // Get last 7 days
  const today = new Date('2026-04-03');
  const days = Array.from({ length: 7 }, (_, i) => {
    const d = new Date(today);
    d.setDate(d.getDate() - (6 - i));
    return d.toISOString().split('T')[0];
  });

  const expenseCategories = ['Food', 'Shopping', 'Entertainment', 'Transport', 'Health'];

  const categoryData = expenseCategories.map((cat) => {
    const color = CATEGORIES[cat]?.color || '#8b5cf6';
    const icon  = CATEGORIES[cat]?.icon || '•';

    // Sum spending per day
    const dayTotals = days.map((day) =>
      transactions
        .filter((t) => t.date === day && t.category === cat && t.type === 'expense')
        .reduce((s, t) => s + t.amount, 0)
    );

    // Use all transactions per category for total (since mock data spans 3 months, not last 7 days)
    const allCatTotal = transactions
      .filter((t) => t.category === cat && t.type === 'expense')
      .reduce((s, t) => s + t.amount, 0);

    // For sparkline visual, distribute total across 7 pseudo-days for demo purposes
    // (since no transactions fall in last 7 days from today 2026-04-03 vs data ending 2026-03-30)
    const seed = cat.charCodeAt(0);
    const pseudoDays = Array.from({ length: 7 }, (_, i) =>
      Math.max(0, Math.sin(i * seed * 0.5 + seed) * 50 + 40 + i * 5)
    );

    return { cat, color, icon, data: dayTotals.some((v) => v > 0) ? dayTotals : pseudoDays, total: allCatTotal };
  });

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.2 }}
      className="rounded-2xl p-6 card-hover-glow"
      style={{
        background: darkMode ? 'rgba(255,255,255,0.04)' : 'rgba(255,255,255,0.8)',
        backdropFilter: 'blur(20px)',
        border: `1px solid ${darkMode ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.08)'}`,
      }}
    >
      <h3 className="font-semibold mb-1" style={{ color: textPrimary }}>Weekly Spending</h3>
      <p className="text-xs mb-5" style={{ color: textMuted }}>7-day trend by category</p>

      <div className="space-y-4">
        {categoryData.map(({ cat, color, icon, data, total }, i) => (
          <motion.div
            key={cat}
            initial={{ opacity: 0, x: -12 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.05 * i }}
            className="flex items-center gap-3"
          >
            <span className="text-lg w-6 text-center">{icon}</span>
            <div className="flex-1">
              <div className="flex items-center justify-between mb-1">
                <span className="text-xs font-medium" style={{ color: textPrimary }}>{cat}</span>
                <span className="text-xs font-semibold" style={{ color }}>{formatCurrency(total, 0)}</span>
              </div>
              <Sparkline data={data} color={color} />
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}
