'use client';
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Plus, Save } from 'lucide-react';
import useStore from '../../store/useStore';
import { CATEGORIES } from '../../data/mockData';

const defaultForm = {
  description: '',
  amount: '',
  type: 'expense',
  category: 'Food',
  date: new Date().toISOString().split('T')[0],
};

export default function AddTransactionModal({ open, onClose, editTx }) {
  const { addTransaction, updateTransaction, darkMode } = useStore();
  const [form, setForm] = useState(defaultForm);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (editTx) {
      setForm({
        description: editTx.description,
        amount: String(editTx.amount),
        type: editTx.type,
        category: editTx.category,
        date: editTx.date,
      });
    } else {
      setForm(defaultForm);
    }
    setErrors({});
  }, [editTx, open]);

  const validate = () => {
    const e = {};
    if (!form.description.trim()) e.description = 'Required';
    if (!form.amount || isNaN(Number(form.amount)) || Number(form.amount) <= 0) e.amount = 'Valid amount required';
    if (!form.date) e.date = 'Required';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = () => {
    if (!validate()) return;
    const tx = { ...form, amount: Number(form.amount) };
    if (editTx) {
      updateTransaction(editTx.id, tx);
    } else {
      addTransaction(tx);
    }
    onClose();
  };

  const overlayBg = 'rgba(0,0,0,0.7)';
  const modalBg   = darkMode ? 'rgba(15,15,40,0.98)' : 'rgba(255,255,255,0.98)';
  const textPrimary = darkMode ? '#fff' : '#0f172a';
  const textMuted   = darkMode ? 'rgba(255,255,255,0.45)' : 'rgba(0,0,0,0.45)';
  const inputStyle  = {
    background: darkMode ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.04)',
    border: `1px solid ${darkMode ? 'rgba(255,255,255,0.12)' : 'rgba(0,0,0,0.12)'}`,
    color: textPrimary,
    borderRadius: '0.75rem',
    padding: '0.625rem 0.875rem',
    fontSize: '0.875rem',
    outline: 'none',
    width: '100%',
  };

  return (
    <AnimatePresence>
      {open && (
        <>
          {/* Overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-50"
            style={{ background: overlayBg, backdropFilter: 'blur(8px)' }}
          />

          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            transition={{ type: 'spring', stiffness: 400, damping: 30 }}
            className="fixed z-50 inset-0 flex items-center justify-center p-4"
            style={{ pointerEvents: 'none' }}
          >
            <div
              className="w-full max-w-md rounded-2xl p-6"
              style={{
                background: modalBg,
                backdropFilter: 'blur(32px)',
                border: '1px solid rgba(139,92,246,0.25)',
                boxShadow: '0 25px 80px rgba(0,0,0,0.5)',
                pointerEvents: 'all',
              }}
            >
              {/* Header */}
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h2 className="text-lg font-bold" style={{ color: textPrimary }}>
                    {editTx ? 'Edit Transaction' : 'Add Transaction'}
                  </h2>
                  <p className="text-xs mt-0.5" style={{ color: textMuted }}>
                    {editTx ? 'Update the transaction details' : 'Record a new financial entry'}
                  </p>
                </div>
                <motion.button
                  whileHover={{ scale: 1.1, rotate: 90 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={onClose}
                  className="p-2 rounded-lg focus:outline-none"
                  style={{ background: 'rgba(255,255,255,0.08)', color: textMuted }}
                >
                  <X size={16} />
                </motion.button>
              </div>

              {/* Form */}
              <div className="space-y-4">
                {/* Type toggle */}
                <div>
                  <label className="text-xs font-medium mb-2 block" style={{ color: textMuted }}>Type</label>
                  <div className="flex rounded-xl overflow-hidden" style={{ border: '1px solid rgba(255,255,255,0.1)' }}>
                    {['expense', 'income'].map((t) => (
                      <button
                        key={t}
                        onClick={() => setForm((f) => ({ ...f, type: t }))}
                        className="flex-1 py-2.5 text-sm capitalize font-medium transition-all focus:outline-none"
                        style={{
                          background: form.type === t
                            ? t === 'income'
                              ? 'linear-gradient(135deg, #10b981, #059669)'
                              : 'linear-gradient(135deg, #ef4444, #dc2626)'
                            : 'transparent',
                          color: form.type === t ? '#fff' : textMuted,
                        }}
                      >
                        {t}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Description */}
                <div>
                  <label className="text-xs font-medium mb-2 block" style={{ color: textMuted }}>Description</label>
                  <input
                    type="text"
                    placeholder="e.g. Grocery Store"
                    value={form.description}
                    onChange={(e) => setForm((f) => ({ ...f, description: e.target.value }))}
                    style={inputStyle}
                  />
                  {errors.description && <p className="text-xs mt-1" style={{ color: '#ef4444' }}>{errors.description}</p>}
                </div>

                {/* Amount + Date */}
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="text-xs font-medium mb-2 block" style={{ color: textMuted }}>Amount ($)</label>
                    <input
                      type="number"
                      placeholder="0.00"
                      min="0"
                      step="0.01"
                      value={form.amount}
                      onChange={(e) => setForm((f) => ({ ...f, amount: e.target.value }))}
                      style={inputStyle}
                    />
                    {errors.amount && <p className="text-xs mt-1" style={{ color: '#ef4444' }}>{errors.amount}</p>}
                  </div>
                  <div>
                    <label className="text-xs font-medium mb-2 block" style={{ color: textMuted }}>Date</label>
                    <input
                      type="date"
                      value={form.date}
                      onChange={(e) => setForm((f) => ({ ...f, date: e.target.value }))}
                      style={{ ...inputStyle, colorScheme: darkMode ? 'dark' : 'light' }}
                    />
                    {errors.date && <p className="text-xs mt-1" style={{ color: '#ef4444' }}>{errors.date}</p>}
                  </div>
                </div>

                {/* Category */}
                <div>
                  <label className="text-xs font-medium mb-2 block" style={{ color: textMuted }}>Category</label>
                  <div className="grid grid-cols-5 gap-2">
                    {Object.entries(CATEGORIES).map(([name, data]) => (
                      <motion.button
                        key={name}
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => setForm((f) => ({ ...f, category: name }))}
                        className="flex flex-col items-center gap-1 p-2 rounded-xl text-center focus:outline-none transition-all"
                        style={{
                          background: form.category === name ? data.bg : 'rgba(255,255,255,0.03)',
                          border: `1px solid ${form.category === name ? data.color + '60' : 'rgba(255,255,255,0.06)'}`,
                        }}
                        title={name}
                      >
                        <span className="text-lg">{data.icon}</span>
                        <span className="text-xs leading-tight" style={{ color: form.category === name ? data.color : textMuted, fontSize: '9px' }}>
                          {name.slice(0, 5)}
                        </span>
                      </motion.button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Footer */}
              <div className="flex gap-3 mt-6">
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={onClose}
                  className="flex-1 py-2.5 rounded-xl text-sm font-medium focus:outline-none"
                  style={{ background: 'rgba(255,255,255,0.07)', color: textMuted }}
                >
                  Cancel
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={handleSubmit}
                  className="flex-1 py-2.5 rounded-xl text-sm font-bold text-white focus:outline-none flex items-center justify-center gap-2"
                  style={{ background: 'linear-gradient(135deg, #8b5cf6, #7c3aed)' }}
                >
                  {editTx ? <Save size={15} /> : <Plus size={15} />}
                  {editTx ? 'Save Changes' : 'Add Transaction'}
                </motion.button>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
