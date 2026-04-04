'use client';
import { motion } from 'framer-motion';
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer
} from 'recharts';
import useStore from '../../store/useStore';
import { CATEGORIES } from '../../data/mockData';

const MONTH_KEYS = ['2026-01', '2026-02', '2026-03'];
const MONTH_LABELS = ['Jan', 'Feb', 'Mar'];
const TOP_CATS = ['Shopping', 'Food', 'Entertainment'];

export default function CategoryTrendLines() {
  const { transactions, darkMode } = useStore();

  const textPrimary = darkMode ? '#fff' : '#0f172a';
  const textMuted   = darkMode ? 'rgba(255,255,255,0.45)' : 'rgba(0,0,0,0.45)';
  const gridColor   = darkMode ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.05)';

  const data = MONTH_KEYS.map((key, i) => {
    const row = { month: MONTH_LABELS[i] };
    TOP_CATS.forEach((cat) => {
      row[cat] = transactions
        .filter((t) => t.date.startsWith(key) && t.category === cat && t.type === 'expense')
        .reduce((s, t) => s + t.amount, 0);
    });
    return row;
  });

  const CustomTooltip = ({ active, payload, label }) => {
    if (!active || !payload?.length) return null;
    return (
      <div className="rounded-xl p-3" style={{ background: darkMode ? 'rgba(15,15,40,0.95)' : 'rgba(255,255,255,0.95)', border: '1px solid rgba(139,92,246,0.3)', boxShadow: '0 8px 32px rgba(0,0,0,0.3)' }}>
        <p className="text-xs font-semibold mb-2" style={{ color: textPrimary }}>{label}</p>
        {payload.map((p) => (
          <p key={p.dataKey} className="text-xs" style={{ color: p.color }}>
            {p.dataKey}: ${p.value.toFixed(0)}
          </p>
        ))}
      </div>
    );
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.35 }}
      className="rounded-2xl p-6 card-hover-glow"
      style={{
        background: darkMode ? 'rgba(255,255,255,0.04)' : 'rgba(255,255,255,0.8)',
        backdropFilter: 'blur(20px)',
        border: `1px solid ${darkMode ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.08)'}`,
      }}
    >
      <h3 className="font-semibold mb-1" style={{ color: textPrimary }}>Category Trends</h3>
      <p className="text-xs mb-5" style={{ color: textMuted }}>Top 3 categories over 3 months</p>

      <ResponsiveContainer width="100%" height={220}>
        <LineChart data={data} margin={{ top: 5, right: 10, left: -10, bottom: 5 }}>
          <CartesianGrid strokeDasharray="3 3" stroke={gridColor} />
          <XAxis dataKey="month" tick={{ fill: textMuted, fontSize: 11 }} axisLine={false} tickLine={false} />
          <YAxis tick={{ fill: textMuted, fontSize: 11 }} axisLine={false} tickLine={false} tickFormatter={(v) => `$${v}`} />
          <Tooltip content={<CustomTooltip />} />
          <Legend wrapperStyle={{ fontSize: '11px', color: textMuted }} />
          {TOP_CATS.map((cat) => (
            <Line
              key={cat}
              type="monotone"
              dataKey={cat}
              stroke={CATEGORIES[cat]?.color || '#8b5cf6'}
              strokeWidth={2}
              dot={{ r: 4, fill: CATEGORIES[cat]?.color || '#8b5cf6' }}
              activeDot={{ r: 6 }}
            />
          ))}
        </LineChart>
      </ResponsiveContainer>
    </motion.div>
  );
}
