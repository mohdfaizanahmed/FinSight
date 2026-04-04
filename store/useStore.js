'use client';
import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { mockTransactions } from '../data/mockData';

let idCounter = mockTransactions.length + 1;

const DEFAULT_BUDGETS = {
  Food: 400,
  Transport: 150,
  Shopping: 300,
  Entertainment: 200,
  Health: 200,
  Education: 100,
  Utilities: 150,
  Salary: 0,
  Freelance: 0,
  Investment: 500,
};

const useStore = create(
  persist(
    (set, get) => ({
      // Data
      transactions: mockTransactions,

      // UI state
      role: 'admin', // 'admin' | 'viewer'
      darkMode: true,
      sidebarOpen: true,

      // Filters
      searchQuery: '',
      filterCategory: 'all',
      filterType: 'all',
      sortBy: 'date_desc',

      // Budget (per category, monthly)
      budgets: DEFAULT_BUDGETS,

      // Actions
      setRole: (role) => set({ role }),
      toggleDarkMode: () => set((s) => ({ darkMode: !s.darkMode })),
      setSidebarOpen: (v) => set({ sidebarOpen: v }),
      toggleSidebar: () => set((s) => ({ sidebarOpen: !s.sidebarOpen })),

      setSearchQuery: (q) => set({ searchQuery: q }),
      setFilterCategory: (c) => set({ filterCategory: c }),
      setFilterType: (t) => set({ filterType: t }),
      setSortBy: (s) => set({ sortBy: s }),

      setBudget: (category, amount) =>
        set((s) => ({ budgets: { ...s.budgets, [category]: amount } })),

      addTransaction: (tx) => {
        const newTx = { ...tx, id: String(++idCounter) };
        set((s) => ({ transactions: [newTx, ...s.transactions] }));
      },

      updateTransaction: (id, updates) => {
        set((s) => ({
          transactions: s.transactions.map((t) => (t.id === id ? { ...t, ...updates } : t)),
        }));
      },

      deleteTransaction: (id) => {
        set((s) => ({ transactions: s.transactions.filter((t) => t.id !== id) }));
      },

      // Computed
      getFilteredTransactions: () => {
        const { transactions, searchQuery, filterCategory, filterType, sortBy } = get();
        let result = [...transactions];

        if (searchQuery) {
          const q = searchQuery.toLowerCase();
          result = result.filter(
            (t) => t.description.toLowerCase().includes(q)
          );
        }
        if (filterCategory !== 'all') {
          result = result.filter((t) => t.category === filterCategory);
        }
        if (filterType !== 'all') {
          result = result.filter((t) => t.type === filterType);
        }

        result.sort((a, b) => {
          switch (sortBy) {
            case 'date_desc': return new Date(b.date) - new Date(a.date);
            case 'date_asc':  return new Date(a.date) - new Date(b.date);
            case 'amount_desc': return b.amount - a.amount;
            case 'amount_asc':  return a.amount - b.amount;
            default: return 0;
          }
        });
        return result;
      },

      getSummary: () => {
        const { transactions } = get();
        const income   = transactions.filter(t => t.type === 'income').reduce((s, t) => s + t.amount, 0);
        const expenses = transactions.filter(t => t.type === 'expense').reduce((s, t) => s + t.amount, 0);
        const balance  = income - expenses;
        const savingsRate = income > 0 ? ((income - expenses) / income * 100) : 0;
        return { income, expenses, balance, savingsRate };
      },
    }),
    {
      name: 'fintech-storage',
      partialize: (state) => ({
        transactions: state.transactions,
        role: state.role,
        darkMode: state.darkMode,
        budgets: state.budgets,
      }),
    }
  )
);

export default useStore;
