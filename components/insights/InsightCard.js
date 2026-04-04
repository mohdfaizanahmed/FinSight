'use client';
import { motion } from 'framer-motion';
import useStore from '../../store/useStore';

export default function InsightCard({ title, value, sub, icon: Icon, color, bg, delay = 0, wide = false }) {
  const { darkMode } = useStore();
  const textPrimary = darkMode ? '#fff' : '#0f172a';
  const textMuted   = darkMode ? 'rgba(255,255,255,0.4)' : 'rgba(0,0,0,0.4)';

  return (
    <motion.div
      initial={{ opacity: 0, y: 20, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.5, delay }}
      whileHover={{ y: -3 }}
      className={`rounded-2xl p-5 ${wide ? 'col-span-2' : ''}`}
      style={{
        background: darkMode ? 'rgba(255,255,255,0.04)' : 'rgba(255,255,255,0.8)',
        backdropFilter: 'blur(20px)',
        border: `1px solid ${color}25`,
        boxShadow: `0 0 20px ${color}15`,
      }}
    >
      <div className="flex items-start gap-4">
        <div
          className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0"
          style={{ background: bg }}
        >
          <Icon size={22} style={{ color }} />
        </div>
        <div>
          <p className="text-xs font-medium mb-1" style={{ color: textMuted }}>{title}</p>
          <p className="text-xl font-bold" style={{ color: textPrimary }}>{value}</p>
          {sub && <p className="text-xs mt-1" style={{ color: textMuted }}>{sub}</p>}
        </div>
      </div>
    </motion.div>
  );
}
