'use client';
import { motion } from 'framer-motion';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer
} from 'recharts';
import useStore from '../../store/useStore';
import { getMonthlyData } from '../../data/mockData';

const CustomTooltip = ({ active, payload, label, darkMode }) => {
  if (active && payload && payload.length) {
    return (
      <div
        className="rounded-xl px-4 py-3"
        style={{
          background: darkMode ? 'rgba(15,15,40,0.95)' : 'rgba(255,255,255,0.95)',
          border: '1px solid rgba(139,92,246,0.3)',
          backdropFilter: 'blur(12px)',
        }}
      >
        <p className="text-xs font-medium mb-2" style={{ color: darkMode ? 'rgba(255,255,255,0.6)' : 'rgba(0,0,0,0.6)' }}>{label}</p>
        {payload.map((p) => (
          <div key={p.dataKey} className="flex items-center gap-2 text-sm">
            <div className="w-2 h-2 rounded-full" style={{ background: p.color }} />
            <span className="capitalize" style={{ color: darkMode ? 'rgba(255,255,255,0.7)' : 'rgba(0,0,0,0.7)' }}>{p.dataKey}:</span>
            <span className="font-bold" style={{ color: p.color }}>${p.value.toLocaleString()}</span>
          </div>
        ))}
      </div>
    );
  }
  return null;
};

export default function MonthlyComparisonChart() {
  const { transactions, darkMode } = useStore();
  const data = getMonthlyData(transactions);

  const textColor = darkMode ? 'rgba(255,255,255,0.4)' : 'rgba(0,0,0,0.4)';
  const gridColor = darkMode ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.05)';
  const textPrimary = darkMode ? '#fff' : '#0f172a';
  const textMuted   = darkMode ? 'rgba(255,255,255,0.4)' : 'rgba(0,0,0,0.4)';

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.3 }}
      className="rounded-2xl p-6"
      style={{
        background: darkMode ? 'rgba(255,255,255,0.04)' : 'rgba(255,255,255,0.8)',
        backdropFilter: 'blur(20px)',
        border: `1px solid ${darkMode ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.08)'}`,
      }}
    >
      <div className="mb-6">
        <h3 className="font-semibold" style={{ color: textPrimary }}>Monthly Comparison</h3>
        <p className="text-xs mt-0.5" style={{ color: textMuted }}>Income vs Expenses by month</p>
      </div>

      <ResponsiveContainer width="100%" height={260}>
        <BarChart data={data} margin={{ top: 5, right: 5, bottom: 0, left: 0 }} barGap={6}>
          <CartesianGrid strokeDasharray="3 3" stroke={gridColor} vertical={false} />
          <XAxis dataKey="month" tick={{ fill: textColor, fontSize: 12 }} axisLine={false} tickLine={false} />
          <YAxis tick={{ fill: textColor, fontSize: 11 }} axisLine={false} tickLine={false} tickFormatter={(v) => `$${(v/1000).toFixed(0)}k`} />
          <Tooltip content={<CustomTooltip darkMode={darkMode} />} cursor={{ fill: 'rgba(139,92,246,0.05)', radius: 6 }} />
          <Bar dataKey="income" fill="#10b981" radius={[6, 6, 0, 0]} maxBarSize={48} />
          <Bar dataKey="expenses" fill="#ef4444" radius={[6, 6, 0, 0]} maxBarSize={48} />
        </BarChart>
      </ResponsiveContainer>

      <div className="flex gap-6 mt-4 justify-center">
        {[
          { key: 'income', color: '#10b981', label: 'Income' },
          { key: 'expenses', color: '#ef4444', label: 'Expenses' },
        ].map(({ key, color, label }) => (
          <div key={key} className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-sm" style={{ background: color }} />
            <span className="text-xs" style={{ color: textMuted }}>{label}</span>
          </div>
        ))}
      </div>
    </motion.div>
  );
}
