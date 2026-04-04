'use client';
import { motion } from 'framer-motion';
import { Search, SlidersHorizontal } from 'lucide-react';
import useStore from '../../store/useStore';
import { CATEGORIES } from '../../data/mockData';

const categories = ['all', ...Object.keys(CATEGORIES)];
const types = ['all', 'income', 'expense'];
const sortOptions = [
  { value: 'date_desc',   label: 'Newest first' },
  { value: 'date_asc',    label: 'Oldest first' },
  { value: 'amount_desc', label: 'Highest amount' },
  { value: 'amount_asc',  label: 'Lowest amount' },
];

export default function TransactionFilters() {
  const {
    searchQuery, setSearchQuery,
    filterCategory, setFilterCategory,
    filterType, setFilterType,
    sortBy, setSortBy,
    darkMode,
  } = useStore();

  const inputStyle = {
    background: darkMode ? 'rgba(255,255,255,0.05)' : '#ffffff',
    border: `1px solid ${darkMode ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.1)'}`,
    color: darkMode ? '#fff' : '#0f172a',
    borderRadius: '0.75rem',
    outline: 'none',
    colorScheme: darkMode ? 'dark' : 'light',
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="rounded-2xl p-4 mb-5"
      style={{
        background: darkMode ? 'rgba(255,255,255,0.04)' : 'rgba(255,255,255,0.8)',
        backdropFilter: 'blur(20px)',
        border: `1px solid ${darkMode ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.08)'}`,
      }}
    >
      <div className="flex flex-wrap gap-3 items-center">
        {/* Search */}
        <div className="relative flex-1 min-w-48">
          <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2" style={{ color: darkMode ? 'rgba(255,255,255,0.3)' : 'rgba(0,0,0,0.3)' }} />
          <input
            type="text"
            placeholder="Search transactions..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-4 py-2.5 text-sm"
            style={inputStyle}
          />
        </div>

        {/* Category filter */}
        <select
          value={filterCategory}
          onChange={(e) => setFilterCategory(e.target.value)}
          className="px-3 py-2.5 text-sm"
          style={inputStyle}
        >
          {categories.map((c) => (
            <option key={c} value={c} style={{ background: darkMode ? '#1a1a2e' : '#ffffff', color: darkMode ? '#fff' : '#0f172a' }}>
              {c === 'all' ? 'All Categories' : c}
            </option>
          ))}
        </select>

        {/* Type filter */}
        <div className="flex rounded-xl overflow-hidden" style={{ border: `1px solid ${darkMode ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.1)'}` }}>
          {types.map((t) => (
            <button
              key={t}
              onClick={() => setFilterType(t)}
              className="px-3 py-2.5 text-sm capitalize font-medium transition-all duration-200 focus:outline-none"
              style={{
                background: filterType === t
                  ? 'linear-gradient(135deg, #8b5cf6, #7c3aed)'
                  : (darkMode ? 'rgba(255,255,255,0.03)' : 'rgba(0,0,0,0.03)'),
                color: filterType === t ? '#fff' : (darkMode ? 'rgba(255,255,255,0.5)' : 'rgba(0,0,0,0.5)'),
              }}
            >
              {t}
            </button>
          ))}
        </div>

        {/* Sort */}
        <div className="flex items-center gap-2">
          <SlidersHorizontal size={14} style={{ color: darkMode ? 'rgba(255,255,255,0.4)' : 'rgba(0,0,0,0.4)' }} />
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="px-3 py-2.5 text-sm"
            style={inputStyle}
          >
            {sortOptions.map((o) => (
              <option key={o.value} value={o.value} style={{ background: darkMode ? '#1a1a2e' : '#ffffff', color: darkMode ? '#fff' : '#0f172a' }}>
                {o.label}
              </option>
            ))}
          </select>
        </div>
      </div>
    </motion.div>
  );
}
