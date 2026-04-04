'use client';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, FileText, Layers, List, ChevronRight } from 'lucide-react';
import useStore from '../../store/useStore';
import TransactionRow from './TransactionRow';
import AddTransactionModal from './AddTransactionModal';

function getDateGroup(dateStr) {
  // Use fixed "today" as 2026-04-03 to match mock data context
  const today     = new Date('2026-04-03');
  const yesterday = new Date(today); yesterday.setDate(today.getDate() - 1);
  const weekAgo   = new Date(today); weekAgo.setDate(today.getDate() - 7);

  const d = new Date(dateStr);
  if (d.toDateString() === today.toDateString()) return 'Today';
  if (d.toDateString() === yesterday.toDateString()) return 'Yesterday';
  if (d >= weekAgo) return 'This Week';
  return 'Earlier';
}

const GROUP_ORDER = ['Today', 'Yesterday', 'This Week', 'Earlier'];

export default function TransactionList() {
  const { getFilteredTransactions, role, darkMode } = useStore();
  const [modalOpen, setModalOpen] = useState(false);
  const [editTx, setEditTx] = useState(null);
  const [grouped, setGrouped] = useState(false);

  const transactions = getFilteredTransactions();

  const handleEdit = (tx) => { setEditTx(tx); setModalOpen(true); };
  const handleClose = () => { setModalOpen(false); setEditTx(null); };

  const textPrimary = darkMode ? '#fff' : '#0f172a';
  const textMuted   = darkMode ? 'rgba(255,255,255,0.4)' : 'rgba(0,0,0,0.4)';

  // Group transactions
  const groups = {};
  transactions.forEach((tx) => {
    const g = getDateGroup(tx.date);
    if (!groups[g]) groups[g] = [];
    groups[g].push(tx);
  });

  const orderedGroups = GROUP_ORDER.filter((g) => groups[g]?.length > 0);

  return (
    <>
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.1 }}
        className="rounded-2xl overflow-hidden"
        style={{
          background: darkMode ? 'rgba(255,255,255,0.04)' : 'rgba(255,255,255,0.8)',
          backdropFilter: 'blur(20px)',
          border: `1px solid ${darkMode ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.08)'}`,
        }}
      >
        {/* Header */}
        <div className="flex items-center justify-between p-5" style={{ borderBottom: `1px solid ${darkMode ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.06)'}` }}>
          <div>
            <h3 className="font-semibold" style={{ color: textPrimary }}>
              All Transactions
              <span
                className="ml-2 text-xs font-normal px-2 py-0.5 rounded-full"
                style={{ background: 'rgba(139,92,246,0.15)', color: '#8b5cf6' }}
              >
                {transactions.length}
              </span>
            </h3>
            <p className="text-xs mt-0.5" style={{ color: textMuted }}>
              {transactions.length} result{transactions.length !== 1 ? 's' : ''} found
            </p>
          </div>

          <div className="flex items-center gap-2">
            {/* Group toggle */}
            <motion.button
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
              onClick={() => setGrouped((g) => !g)}
              className="flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-medium focus:outline-none transition-all"
              style={{
                background: grouped ? 'rgba(139,92,246,0.15)' : (darkMode ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.05)'),
                color: grouped ? '#8b5cf6' : textMuted,
                border: `1px solid ${grouped ? 'rgba(139,92,246,0.3)' : 'transparent'}`,
              }}
            >
              {grouped ? <Layers size={13} /> : <List size={13} />}
              {grouped ? 'Grouped' : 'Group by Date'}
            </motion.button>

            {role === 'admin' && (
              <motion.button
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.96 }}
                onClick={() => { setEditTx(null); setModalOpen(true); }}
                className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold text-white focus:outline-none ripple-btn"
                style={{
                  background: 'linear-gradient(135deg, #8b5cf6, #7c3aed)',
                  boxShadow: '0 4px 15px rgba(139,92,246,0.3)',
                }}
              >
                <Plus size={15} />
                Add
              </motion.button>
            )}
          </div>
        </div>

        {/* List */}
        <div className="p-3">
          {transactions.length === 0 ? (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="flex flex-col items-center justify-center py-16 gap-3"
            >
              {/* Animated empty state SVG */}
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
                className="w-20 h-20 rounded-2xl flex items-center justify-center"
                style={{ background: 'rgba(139,92,246,0.1)' }}
              >
                <FileText size={32} style={{ color: '#8b5cf6' }} />
              </motion.div>
              <p className="font-medium" style={{ color: textPrimary }}>No transactions found</p>
              <p className="text-sm" style={{ color: textMuted }}>Try adjusting your search or filters</p>
              {role === 'admin' && (
                <motion.button
                  whileHover={{ scale: 1.04 }}
                  whileTap={{ scale: 0.96 }}
                  onClick={() => { setEditTx(null); setModalOpen(true); }}
                  className="mt-2 flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold text-white focus:outline-none"
                  style={{ background: 'linear-gradient(135deg, #8b5cf6, #7c3aed)' }}
                >
                  <Plus size={14} />
                  Add Transaction
                </motion.button>
              )}
            </motion.div>
          ) : grouped ? (
            /* Grouped view */
            <AnimatePresence mode="popLayout">
              {orderedGroups.map((group) => (
                <motion.div
                  key={group}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="mb-4"
                >
                  {/* Group header */}
                  <div className="flex items-center gap-2 px-2 py-2 mb-1">
                    <ChevronRight size={12} style={{ color: '#8b5cf6' }} />
                    <span className="text-xs font-semibold uppercase tracking-wider" style={{ color: '#8b5cf6' }}>
                      {group}
                    </span>
                    <span
                      className="text-xs px-1.5 py-0.5 rounded-full"
                      style={{ background: 'rgba(139,92,246,0.1)', color: '#8b5cf6' }}
                    >
                      {groups[group].length}
                    </span>
                    <div className="flex-1 h-px" style={{ background: 'rgba(139,92,246,0.15)' }} />
                  </div>
                  {/* Rows */}
                  {groups[group].map((tx, i) => (
                    <TransactionRow key={tx.id} tx={tx} index={i} onEdit={handleEdit} />
                  ))}
                </motion.div>
              ))}
            </AnimatePresence>
          ) : (
            /* Flat view with stagger animation */
            <AnimatePresence mode="popLayout">
              {transactions.map((tx, i) => (
                <TransactionRow key={tx.id} tx={tx} index={i} onEdit={handleEdit} />
              ))}
            </AnimatePresence>
          )}
        </div>
      </motion.div>

      <AddTransactionModal open={modalOpen} onClose={handleClose} editTx={editTx} />
    </>
  );
}
