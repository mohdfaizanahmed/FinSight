'use client';
import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import useStore from '../../store/useStore';

function CircularProgress({ score, size = 120, strokeWidth = 10 }) {
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const [offset, setOffset] = useState(circumference);

  useEffect(() => {
    const timer = setTimeout(() => {
      setOffset(circumference - (score / 100) * circumference);
    }, 300);
    return () => clearTimeout(timer);
  }, [score, circumference]);

  const color = score >= 80 ? '#10b981' : score >= 60 ? '#f59e0b' : '#ef4444';

  return (
    <svg width={size} height={size} className="transform -rotate-90">
      <circle
        cx={size / 2} cy={size / 2} r={radius}
        fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth={strokeWidth}
      />
      <circle
        cx={size / 2} cy={size / 2} r={radius}
        fill="none" stroke={color} strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeDasharray={circumference}
        strokeDashoffset={offset}
        style={{ transition: 'stroke-dashoffset 1.5s ease, stroke 0.5s ease' }}
      />
    </svg>
  );
}

export default function FinancialHealthScore() {
  const { getSummary, darkMode } = useStore();
  const { income, expenses, savingsRate } = getSummary();

  const textPrimary = darkMode ? '#fff' : '#0f172a';
  const textMuted   = darkMode ? 'rgba(255,255,255,0.45)' : 'rgba(0,0,0,0.45)';

  // Calculate score
  const savingsScore = Math.min(savingsRate * 2, 40);            // max 40 pts
  const expenseRatioScore = income > 0 ? Math.min(((income - expenses) / income) * 40, 40) : 0; // max 40 pts
  const diversityScore = 20;                                      // fixed 20 pts for now
  const score = Math.round(Math.min(savingsScore + expenseRatioScore + diversityScore, 100));

  const color = score >= 80 ? '#10b981' : score >= 60 ? '#f59e0b' : '#ef4444';
  const label = score >= 80 ? 'Excellent' : score >= 60 ? 'Good' : 'Needs Work';

  const factors = [
    { label: 'Savings Rate', value: `${savingsRate.toFixed(1)}%`, score: Math.round(Math.min(savingsRate * 2, 40)), max: 40, color: '#10b981' },
    { label: 'Expense Ratio', value: income > 0 ? `${((expenses / income) * 100).toFixed(1)}%` : '0%', score: Math.round(Math.min(expenseRatioScore, 40)), max: 40, color: '#8b5cf6' },
    { label: 'Diversification', value: '3 streams', score: diversityScore, max: 20, color: '#06b6d4' },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.15 }}
      className="rounded-2xl p-6 card-hover-glow"
      style={{
        background: darkMode ? 'rgba(255,255,255,0.04)' : 'rgba(255,255,255,0.8)',
        backdropFilter: 'blur(20px)',
        border: `1px solid ${darkMode ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.08)'}`,
      }}
    >
      <h3 className="font-semibold mb-1" style={{ color: textPrimary }}>Financial Health</h3>
      <p className="text-xs mb-5" style={{ color: textMuted }}>Overall score out of 100</p>

      <div className="flex items-center gap-6 mb-5">
        {/* Ring */}
        <div className="relative flex-shrink-0">
          <CircularProgress score={score} size={110} strokeWidth={9} />
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="text-2xl font-bold" style={{ color }}>{score}</span>
            <span className="text-xs font-medium" style={{ color: textMuted }}>{label}</span>
          </div>
        </div>

        {/* Factor breakdown */}
        <div className="flex-1 space-y-3">
          {factors.map((f) => (
            <div key={f.label}>
              <div className="flex justify-between mb-1">
                <span className="text-xs" style={{ color: textMuted }}>{f.label}</span>
                <span className="text-xs font-medium" style={{ color: f.color }}>{f.value}</span>
              </div>
              <div className="h-1.5 rounded-full overflow-hidden" style={{ background: darkMode ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.06)' }}>
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${(f.score / f.max) * 100}%` }}
                  transition={{ duration: 1, ease: 'easeOut', delay: 0.3 }}
                  className="h-full rounded-full"
                  style={{ background: f.color }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  );
}
