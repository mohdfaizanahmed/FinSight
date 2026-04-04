'use client';
import { motion } from 'framer-motion';
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
} from 'recharts';
import useStore from '../../store/useStore';
import { getBalanceTrend } from '../../data/mockData';

const CustomTooltip = ({ active, payload, label, darkMode }) => {
  if (active && payload && payload.length) {
    return (
      <div
        className="rounded-xl px-4 py-3"
        style={{
          background: darkMode ? 'rgba(15,15,40,0.95)' : 'rgba(255,255,255,0.95)',
          border: '1px solid rgba(139,92,246,0.3)',
          backdropFilter: 'blur(12px)',
          boxShadow: '0 8px 32px rgba(0,0,0,0.3)',
        }}
      >
        <p className="text-xs mb-1" style={{ color: 'rgba(255,255,255,0.5)' }}>{label}</p>
        <p className="text-sm font-bold" style={{ color: '#8b5cf6' }}>
          ${payload[0].value.toLocaleString('en-US', { minimumFractionDigits: 2 })}
        </p>
      </div>
    );
  }
  return null;
};

export default function BalanceTrendChart() {
  const { transactions, darkMode } = useStore();
  const data = getBalanceTrend(transactions);

  const textColor = darkMode ? 'rgba(255,255,255,0.4)' : 'rgba(0,0,0,0.4)';
  const gridColor = darkMode ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.05)';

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
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="font-semibold" style={{ color: darkMode ? '#fff' : '#0f172a' }}>Balance Trend</h3>
          <p className="text-xs mt-0.5" style={{ color: textColor }}>Cumulative balance over time</p>
        </div>
        <div
          className="px-3 py-1 rounded-lg text-xs font-medium"
          style={{
            background: 'rgba(139,92,246,0.15)',
            color: '#8b5cf6',
            border: '1px solid rgba(139,92,246,0.25)',
          }}
        >
          Last 90 days
        </div>
      </div>

      <ResponsiveContainer width="100%" height={220}>
        <AreaChart data={data} margin={{ top: 5, right: 5, bottom: 0, left: 0 }}>
          <defs>
            <linearGradient id="balanceGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.4} />
              <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke={gridColor} />
          <XAxis
            dataKey="date"
            tick={{ fill: textColor, fontSize: 11 }}
            axisLine={false}
            tickLine={false}
            interval={6}
          />
          <YAxis
            tick={{ fill: textColor, fontSize: 11 }}
            axisLine={false}
            tickLine={false}
            tickFormatter={(v) => `$${(v / 1000).toFixed(1)}k`}
          />
          <Tooltip content={<CustomTooltip darkMode={darkMode} />} />
          <Area
            type="monotone"
            dataKey="balance"
            stroke="#8b5cf6"
            strokeWidth={2.5}
            fill="url(#balanceGradient)"
            dot={false}
            activeDot={{ r: 5, fill: '#8b5cf6', stroke: '#fff', strokeWidth: 2 }}
          />
        </AreaChart>
      </ResponsiveContainer>
    </motion.div>
  );
}
