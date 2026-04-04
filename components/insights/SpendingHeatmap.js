'use client';
import { motion } from 'framer-motion';
import useStore from '../../store/useStore';
import { formatCurrency } from '../../lib/utils';
import { useState } from 'react';

const MONTHS = [
  { key: '2026-01', label: 'January 2026', days: 31 },
  { key: '2026-02', label: 'February 2026', days: 28 },
  { key: '2026-03', label: 'March 2026', days: 31 },
];

const DAY_LABELS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

function getColor(amount, max) {
  if (amount === 0) return null;
  const intensity = Math.min(amount / max, 1);
  if (intensity < 0.25) return 'rgba(139,92,246,0.2)';
  if (intensity < 0.5)  return 'rgba(139,92,246,0.45)';
  if (intensity < 0.75) return 'rgba(139,92,246,0.7)';
  return 'rgba(139,92,246,0.95)';
}

export default function SpendingHeatmap() {
  const { transactions, darkMode } = useStore();
  const [tooltip, setTooltip] = useState(null);
  const [activeMonth, setActiveMonth] = useState('2026-03');

  const textPrimary = darkMode ? '#fff' : '#0f172a';
  const textMuted   = darkMode ? 'rgba(255,255,255,0.45)' : 'rgba(0,0,0,0.45)';

  const monthInfo = MONTHS.find((m) => m.key === activeMonth);

  // Build spend-by-day map
  const spendByDay = {};
  transactions
    .filter((t) => t.type === 'expense' && t.date.startsWith(activeMonth))
    .forEach((t) => {
      const day = parseInt(t.date.split('-')[2], 10);
      spendByDay[day] = (spendByDay[day] || 0) + t.amount;
    });

  const maxSpend = Math.max(...Object.values(spendByDay), 1);

  // Build calendar grid
  const firstDay = new Date(`${activeMonth}-01`).getDay(); // 0=Sun
  const cells = [];
  for (let i = 0; i < firstDay; i++) cells.push(null);
  for (let d = 1; d <= monthInfo.days; d++) cells.push(d);

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.3 }}
      className="rounded-2xl p-6 card-hover-glow"
      style={{
        background: darkMode ? 'rgba(255,255,255,0.04)' : 'rgba(255,255,255,0.8)',
        backdropFilter: 'blur(20px)',
        border: `1px solid ${darkMode ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.08)'}`,
      }}
    >
      <div className="flex items-center justify-between mb-1">
        <h3 className="font-semibold" style={{ color: textPrimary }}>Spending Heatmap</h3>
        <div className="flex gap-1">
          {MONTHS.map((m) => (
            <button
              key={m.key}
              onClick={() => setActiveMonth(m.key)}
              className="px-2 py-1 rounded-lg text-xs font-medium transition-all focus:outline-none"
              style={{
                background: activeMonth === m.key ? 'rgba(139,92,246,0.2)' : 'transparent',
                color: activeMonth === m.key ? '#8b5cf6' : textMuted,
                border: `1px solid ${activeMonth === m.key ? 'rgba(139,92,246,0.4)' : 'transparent'}`,
              }}
            >
              {m.label.split(' ')[0].slice(0, 3)}
            </button>
          ))}
        </div>
      </div>
      <p className="text-xs mb-5" style={{ color: textMuted }}>Daily spending intensity — {monthInfo.label}</p>

      {/* Day labels */}
      <div className="grid grid-cols-7 gap-1 mb-1">
        {DAY_LABELS.map((d) => (
          <div key={d} className="text-center text-xs" style={{ color: textMuted }}>{d}</div>
        ))}
      </div>

      {/* Calendar grid */}
      <div className="grid grid-cols-7 gap-1 relative">
        {cells.map((day, i) => {
          if (day === null) return <div key={`e-${i}`} />;
          const spend = spendByDay[day] || 0;
          const bg = getColor(spend, maxSpend);
          return (
            <div
              key={day}
              className="heatmap-cell aspect-square rounded-md flex items-center justify-center cursor-pointer"
              style={{
                background: bg || (darkMode ? 'rgba(255,255,255,0.04)' : 'rgba(0,0,0,0.04)'),
                border: `1px solid ${bg ? 'rgba(139,92,246,0.3)' : (darkMode ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.06)')}`,
              }}
              onMouseEnter={() => setTooltip({ day, spend })}
              onMouseLeave={() => setTooltip(null)}
            >
              <span className="text-xs" style={{ color: bg ? '#fff' : textMuted, fontSize: '10px' }}>{day}</span>
            </div>
          );
        })}
      </div>

      {/* Tooltip */}
      {tooltip && (
        <div className="mt-3 px-3 py-2 rounded-lg text-xs" style={{ background: 'rgba(139,92,246,0.15)', color: '#8b5cf6', border: '1px solid rgba(139,92,246,0.3)' }}>
          {activeMonth}-{String(tooltip.day).padStart(2, '0')}: {tooltip.spend > 0 ? formatCurrency(tooltip.spend) : 'No spending'}
        </div>
      )}

      {/* Legend */}
      <div className="flex items-center gap-2 mt-4">
        <span className="text-xs" style={{ color: textMuted }}>Less</span>
        {['rgba(139,92,246,0.15)', 'rgba(139,92,246,0.35)', 'rgba(139,92,246,0.6)', 'rgba(139,92,246,0.9)'].map((c, i) => (
          <div key={i} className="w-4 h-4 rounded" style={{ background: c }} />
        ))}
        <span className="text-xs" style={{ color: textMuted }}>More</span>
      </div>
    </motion.div>
  );
}
