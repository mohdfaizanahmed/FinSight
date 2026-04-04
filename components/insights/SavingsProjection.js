'use client';
import { motion } from 'framer-motion';
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer
} from 'recharts';
import useStore from '../../store/useStore';
import { formatCurrency } from '../../lib/utils';
import { getMonthlyData } from '../../data/mockData';

export default function SavingsProjection() {
  const { transactions, darkMode } = useStore();

  const textPrimary = darkMode ? '#fff' : '#0f172a';
  const textMuted   = darkMode ? 'rgba(255,255,255,0.45)' : 'rgba(0,0,0,0.45)';
  const gridColor   = darkMode ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.05)';

  const monthly = getMonthlyData(transactions);
  const avgSavings = monthly.reduce((s, m) => s + (m.income - m.expenses), 0) / monthly.length;

  // Actual + 6 months projected
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep'];
  let cumulative = 0;

  const data = months.map((m, i) => {
    if (i < monthly.length) {
      cumulative += monthly[i].income - monthly[i].expenses;
      return { month: m, savings: Math.round(cumulative), projected: null };
    } else {
      const prev = cumulative;
      cumulative += avgSavings;
      return { month: m, savings: null, projected: Math.round(cumulative) };
    }
  });

  // Connect the gap
  if (data[monthly.length - 1]) {
    data[monthly.length] = {
      month: months[monthly.length],
      savings: null,
      projected: data[monthly.length - 1].savings,
    };
  }

  const CustomTooltip = ({ active, payload, label }) => {
    if (!active || !payload?.length) return null;
    const val = payload.find((p) => p.value != null);
    return (
      <div className="rounded-xl p-3" style={{ background: darkMode ? 'rgba(15,15,40,0.95)' : 'rgba(255,255,255,0.95)', border: '1px solid rgba(16,185,129,0.3)' }}>
        <p className="text-xs font-semibold mb-1" style={{ color: textPrimary }}>{label}</p>
        <p className="text-xs" style={{ color: '#10b981' }}>Savings: {formatCurrency(val?.value || 0)}</p>
      </div>
    );
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.45 }}
      className="rounded-2xl p-6 card-hover-glow"
      style={{
        background: darkMode ? 'rgba(255,255,255,0.04)' : 'rgba(255,255,255,0.8)',
        backdropFilter: 'blur(20px)',
        border: `1px solid ${darkMode ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.08)'}`,
      }}
    >
      <div className="flex items-start justify-between mb-1">
        <h3 className="font-semibold" style={{ color: textPrimary }}>Savings Projection</h3>
        <div className="flex gap-3">
          <div className="flex items-center gap-1.5">
            <div className="w-2.5 h-2.5 rounded-full" style={{ background: '#10b981' }} />
            <span className="text-xs" style={{ color: textMuted }}>Actual</span>
          </div>
          <div className="flex items-center gap-1.5">
            <div className="w-2.5 h-2.5 rounded-full border border-dashed" style={{ borderColor: '#10b981' }} />
            <span className="text-xs" style={{ color: textMuted }}>Projected</span>
          </div>
        </div>
      </div>
      <p className="text-xs mb-5" style={{ color: textMuted }}>
        Avg monthly savings: {formatCurrency(avgSavings)} — projected +6 months
      </p>

      <ResponsiveContainer width="100%" height={200}>
        <AreaChart data={data} margin={{ top: 5, right: 10, left: -10, bottom: 5 }}>
          <defs>
            <linearGradient id="savingsGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#10b981" stopOpacity={0.3} />
              <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
            </linearGradient>
            <linearGradient id="projGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#10b981" stopOpacity={0.15} />
              <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke={gridColor} />
          <XAxis dataKey="month" tick={{ fill: textMuted, fontSize: 11 }} axisLine={false} tickLine={false} />
          <YAxis tick={{ fill: textMuted, fontSize: 11 }} axisLine={false} tickLine={false} tickFormatter={(v) => `$${v}`} />
          <Tooltip content={<CustomTooltip />} />
          <Area
            type="monotone"
            dataKey="savings"
            stroke="#10b981"
            strokeWidth={2}
            fill="url(#savingsGrad)"
            dot={{ r: 4, fill: '#10b981' }}
            connectNulls={false}
          />
          <Area
            type="monotone"
            dataKey="projected"
            stroke="#10b981"
            strokeWidth={2}
            strokeDasharray="5 5"
            fill="url(#projGrad)"
            dot={{ r: 3, fill: '#10b981', strokeDasharray: '0' }}
            connectNulls={false}
          />
        </AreaChart>
      </ResponsiveContainer>
    </motion.div>
  );
}
