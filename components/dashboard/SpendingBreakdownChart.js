'use client';
import { motion } from 'framer-motion';
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import useStore from '../../store/useStore';
import { getCategoryBreakdown } from '../../data/mockData';

const CustomTooltip = ({ active, payload, darkMode }) => {
  if (active && payload && payload.length) {
    const d = payload[0];
    return (
      <div
        className="rounded-xl px-4 py-3"
        style={{
          background: darkMode ? 'rgba(15,15,40,0.95)' : 'rgba(255,255,255,0.95)',
          border: `1px solid ${d.payload.color}40`,
          backdropFilter: 'blur(12px)',
        }}
      >
        <p className="text-xs mb-1" style={{ color: d.payload.color }}>{d.name}</p>
        <p className="text-sm font-bold text-white">${d.value.toLocaleString()}</p>
        <p className="text-xs" style={{ color: 'rgba(255,255,255,0.5)' }}>
          {(d.payload.percent * 100).toFixed(1)}%
        </p>
      </div>
    );
  }
  return null;
};

export default function SpendingBreakdownChart() {
  const { transactions, darkMode } = useStore();
  const data = getCategoryBreakdown(transactions);

  const total = data.reduce((s, d) => s + d.value, 0);

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.4 }}
      className="rounded-2xl p-6"
      style={{
        background: darkMode ? 'rgba(255,255,255,0.04)' : 'rgba(255,255,255,0.8)',
        backdropFilter: 'blur(20px)',
        border: `1px solid ${darkMode ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.08)'}`,
      }}
    >
      <div className="mb-6">
        <h3 className="font-semibold" style={{ color: darkMode ? '#fff' : '#0f172a' }}>Spending Breakdown</h3>
        <p className="text-xs mt-0.5" style={{ color: darkMode ? 'rgba(255,255,255,0.4)' : 'rgba(0,0,0,0.4)' }}>
          By category
        </p>
      </div>

      <div className="relative">
        <ResponsiveContainer width="100%" height={200}>
          <PieChart>
            <Pie
              data={data}
              cx="50%"
              cy="50%"
              innerRadius={55}
              outerRadius={85}
              paddingAngle={3}
              dataKey="value"
            >
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} stroke="transparent" />
              ))}
            </Pie>
            <Tooltip content={<CustomTooltip darkMode={darkMode} />} />
          </PieChart>
        </ResponsiveContainer>

        {/* Center label */}
        <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
          <p className="text-xs" style={{ color: darkMode ? 'rgba(255,255,255,0.4)' : 'rgba(0,0,0,0.4)' }}>Total</p>
          <p className="text-lg font-bold" style={{ color: darkMode ? '#fff' : '#0f172a' }}>
            ${(total / 1000).toFixed(1)}k
          </p>
        </div>
      </div>

      {/* Legend */}
      <div className="mt-4 grid grid-cols-2 gap-2">
        {data.slice(0, 6).map((item) => (
          <div key={item.name} className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full flex-shrink-0" style={{ background: item.color }} />
            <span className="text-xs truncate" style={{ color: darkMode ? 'rgba(255,255,255,0.6)' : 'rgba(0,0,0,0.6)' }}>
              {item.name}
            </span>
            <span className="text-xs font-medium ml-auto" style={{ color: darkMode ? '#fff' : '#0f172a' }}>
              ${item.value.toFixed(0)}
            </span>
          </div>
        ))}
      </div>
    </motion.div>
  );
}
