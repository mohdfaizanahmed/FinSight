'use client';
import { CATEGORIES } from '../../data/mockData';

export default function Badge({ category, type, size = 'md' }) {
  if (category) {
    const cat = CATEGORIES[category] || { color: '#8b5cf6', bg: 'rgba(139,92,246,0.15)', icon: '•' };
    const sz = size === 'sm' ? 'text-xs px-2 py-0.5' : 'text-xs px-3 py-1';
    return (
      <span
        className={`inline-flex items-center gap-1 rounded-full font-medium ${sz}`}
        style={{ background: cat.bg, color: cat.color, border: `1px solid ${cat.color}40` }}
      >
        <span>{cat.icon}</span>
        {category}
      </span>
    );
  }

  if (type) {
    const isIncome = type === 'income';
    return (
      <span
        className={`inline-flex items-center gap-1 rounded-full font-medium text-xs px-2 py-0.5`}
        style={{
          background: isIncome ? 'rgba(16,185,129,0.15)' : 'rgba(239,68,68,0.15)',
          color: isIncome ? '#10b981' : '#ef4444',
          border: `1px solid ${isIncome ? '#10b981' : '#ef4444'}40`,
        }}
      >
        {isIncome ? '↑' : '↓'} {type}
      </span>
    );
  }

  return null;
}
