'use client';
import { motion, useMotionValue, useTransform, animate } from 'framer-motion';
import { useEffect, useState } from 'react';
import { TrendingUp, TrendingDown } from 'lucide-react';
import useStore from '../../store/useStore';

function AnimatedNumber({ value, prefix = '', suffix = '', decimals = 2 }) {
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    const controls = animate(0, value, {
      duration: 1.2,
      ease: 'easeOut',
      onUpdate: (v) => setDisplay(v),
    });
    return controls.stop;
  }, [value]);

  const formatted = new Intl.NumberFormat('en-US', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  }).format(display);

  return <span>{prefix}{formatted}{suffix}</span>;
}

export default function StatsCard({ title, value, prefix = '$', suffix = '', decimals = 2, icon: Icon, gradient, glow, change, changeLabel, delay = 0 }) {
  const { darkMode } = useStore();

  return (
    <motion.div
      initial={{ opacity: 0, y: 24, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.5, delay, ease: 'easeOut' }}
      whileHover={{ y: -4, scale: 1.01 }}
      className="relative rounded-2xl p-6 overflow-hidden cursor-default"
      style={{
        background: darkMode ? 'rgba(255,255,255,0.04)' : 'rgba(255,255,255,0.8)',
        backdropFilter: 'blur(20px)',
        border: `1px solid ${darkMode ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.08)'}`,
        boxShadow: glow,
      }}
    >
      {/* Gradient orb background */}
      <div
        className="absolute -right-8 -top-8 w-32 h-32 rounded-full opacity-20 blur-2xl"
        style={{ background: gradient }}
      />

      {/* Top row */}
      <div className="flex items-start justify-between mb-4 relative z-10">
        <div>
          <p className="text-xs font-medium mb-0.5" style={{ color: darkMode ? 'rgba(255,255,255,0.5)' : 'rgba(0,0,0,0.5)' }}>
            {title}
          </p>
          <div className="text-2xl font-bold" style={{ color: darkMode ? '#fff' : '#0f172a' }}>
            <AnimatedNumber value={value} prefix={prefix} suffix={suffix} decimals={decimals} />
          </div>
        </div>
        <div
          className="w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0"
          style={{ background: gradient + '33', border: `1px solid ${gradient}40` }}
        >
          <Icon size={20} style={{ color: gradient.includes('#10b981') ? '#10b981' : gradient.includes('#ef4444') ? '#ef4444' : gradient.includes('#06b6d4') ? '#06b6d4' : '#8b5cf6' }} />
        </div>
      </div>

      {/* Change indicator */}
      {change !== undefined && (
        <div className="flex items-center gap-1.5 relative z-10">
          {change >= 0 ? (
            <TrendingUp size={13} style={{ color: '#10b981' }} />
          ) : (
            <TrendingDown size={13} style={{ color: '#ef4444' }} />
          )}
          <span
            className="text-xs font-semibold"
            style={{ color: change >= 0 ? '#10b981' : '#ef4444' }}
          >
            {change >= 0 ? '+' : ''}{change}%
          </span>
          <span className="text-xs" style={{ color: darkMode ? 'rgba(255,255,255,0.35)' : 'rgba(0,0,0,0.35)' }}>
            {changeLabel}
          </span>
        </div>
      )}

      {/* Shine effect */}
      <motion.div
        className="absolute inset-0 opacity-0 rounded-2xl pointer-events-none"
        style={{
          background: 'linear-gradient(135deg, rgba(255,255,255,0.08) 0%, transparent 50%)',
        }}
        whileHover={{ opacity: 1 }}
        transition={{ duration: 0.3 }}
      />
    </motion.div>
  );
}
