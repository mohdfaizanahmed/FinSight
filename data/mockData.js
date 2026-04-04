export const CATEGORIES = {
  Food: { color: '#f97316', bg: 'rgba(249,115,22,0.15)', icon: '🍔' },
  Transport: { color: '#3b82f6', bg: 'rgba(59,130,246,0.15)', icon: '🚗' },
  Shopping: { color: '#ec4899', bg: 'rgba(236,72,153,0.15)', icon: '🛍️' },
  Entertainment: { color: '#8b5cf6', bg: 'rgba(139,92,246,0.15)', icon: '🎬' },
  Health: { color: '#10b981', bg: 'rgba(16,185,129,0.15)', icon: '💊' },
  Education: { color: '#06b6d4', bg: 'rgba(6,182,212,0.15)', icon: '📚' },
  Utilities: { color: '#f59e0b', bg: 'rgba(245,158,11,0.15)', icon: '⚡' },
  Salary: { color: '#10b981', bg: 'rgba(16,185,129,0.15)', icon: '💼' },
  Freelance: { color: '#06b6d4', bg: 'rgba(6,182,212,0.15)', icon: '💻' },
  Investment: { color: '#8b5cf6', bg: 'rgba(139,92,246,0.15)', icon: '📈' },
};

export const mockTransactions = [
  // January 2026
  { id: '1',  date: '2026-01-01', description: 'Monthly Salary',       amount: 5500,  type: 'income',  category: 'Salary' },
  { id: '2',  date: '2026-01-02', description: 'Grocery Store',        amount: 145.50, type: 'expense', category: 'Food' },
  { id: '3',  date: '2026-01-04', description: 'Netflix Subscription', amount: 15.99, type: 'expense', category: 'Entertainment' },
  { id: '4',  date: '2026-01-05', description: 'Uber Ride',            amount: 23.40, type: 'expense', category: 'Transport' },
  { id: '5',  date: '2026-01-07', description: 'Freelance Project',    amount: 1200,  type: 'income',  category: 'Freelance' },
  { id: '6',  date: '2026-01-08', description: 'Amazon Shopping',      amount: 89.99, type: 'expense', category: 'Shopping' },
  { id: '7',  date: '2026-01-10', description: 'Electric Bill',        amount: 78.50, type: 'expense', category: 'Utilities' },
  { id: '8',  date: '2026-01-12', description: 'Restaurant Dinner',    amount: 67.80, type: 'expense', category: 'Food' },
  { id: '9',  date: '2026-01-14', description: 'Gym Membership',       amount: 49.99, type: 'expense', category: 'Health' },
  { id: '10', date: '2026-01-15', description: 'Udemy Course',         amount: 29.99, type: 'expense', category: 'Education' },
  { id: '11', date: '2026-01-18', description: 'Stock Dividend',       amount: 320,   type: 'income',  category: 'Investment' },
  { id: '12', date: '2026-01-20', description: 'Coffee Shop',          amount: 34.20, type: 'expense', category: 'Food' },
  { id: '13', date: '2026-01-22', description: 'Bus Pass',             amount: 55,    type: 'expense', category: 'Transport' },
  { id: '14', date: '2026-01-25', description: 'Clothing Store',       amount: 120,   type: 'expense', category: 'Shopping' },
  { id: '15', date: '2026-01-28', description: 'Doctor Visit',         amount: 150,   type: 'expense', category: 'Health' },
  { id: '16', date: '2026-01-30', description: 'Internet Bill',        amount: 59.99, type: 'expense', category: 'Utilities' },

  // February 2026
  { id: '17', date: '2026-02-01', description: 'Monthly Salary',       amount: 5500,  type: 'income',  category: 'Salary' },
  { id: '18', date: '2026-02-03', description: 'Whole Foods',          amount: 112.30, type: 'expense', category: 'Food' },
  { id: '19', date: '2026-02-05', description: 'Spotify Premium',      amount: 9.99,  type: 'expense', category: 'Entertainment' },
  { id: '20', date: '2026-02-06', description: 'Freelance Design',     amount: 800,   type: 'income',  category: 'Freelance' },
  { id: '21', date: '2026-02-08', description: 'Gas Station',          amount: 65.40, type: 'expense', category: 'Transport' },
  { id: '22', date: '2026-02-10', description: 'Valentine\'s Gift',    amount: 189.99, type: 'expense', category: 'Shopping' },
  { id: '23', date: '2026-02-12', description: 'Water Bill',           amount: 42.00, type: 'expense', category: 'Utilities' },
  { id: '24', date: '2026-02-14', description: 'Restaurant Date',      amount: 134.50, type: 'expense', category: 'Food' },
  { id: '25', date: '2026-02-16', description: 'Pharmacy',             amount: 38.75, type: 'expense', category: 'Health' },
  { id: '26', date: '2026-02-18', description: 'Online Course',        amount: 49.99, type: 'expense', category: 'Education' },
  { id: '27', date: '2026-02-20', description: 'ETF Purchase',         amount: 500,   type: 'expense', category: 'Investment' },
  { id: '28', date: '2026-02-22', description: 'Movie Tickets',        amount: 45.00, type: 'expense', category: 'Entertainment' },
  { id: '29', date: '2026-02-25', description: 'Taxi Fare',            amount: 31.20, type: 'expense', category: 'Transport' },
  { id: '30', date: '2026-02-28', description: 'Clothing Outlet',      amount: 95.00, type: 'expense', category: 'Shopping' },

  // March 2026
  { id: '31', date: '2026-03-01', description: 'Monthly Salary',       amount: 5500,  type: 'income',  category: 'Salary' },
  { id: '32', date: '2026-03-03', description: 'Supermarket',          amount: 98.60, type: 'expense', category: 'Food' },
  { id: '33', date: '2026-03-05', description: 'Freelance Consulting',  amount: 1500, type: 'income',  category: 'Freelance' },
  { id: '34', date: '2026-03-07', description: 'Parking Fees',         amount: 28.00, type: 'expense', category: 'Transport' },
  { id: '35', date: '2026-03-09', description: 'Disney+ Annual',       amount: 109.99, type: 'expense', category: 'Entertainment' },
  { id: '36', date: '2026-03-11', description: 'Electric Bill',        amount: 82.00, type: 'expense', category: 'Utilities' },
  { id: '37', date: '2026-03-13', description: 'New Shoes',            amount: 149.99, type: 'expense', category: 'Shopping' },
  { id: '38', date: '2026-03-15', description: 'Dental Checkup',       amount: 220.00, type: 'expense', category: 'Health' },
  { id: '39', date: '2026-03-18', description: 'Stock Dividend',       amount: 420,   type: 'income',  category: 'Investment' },
  { id: '40', date: '2026-03-20', description: 'Sushi Restaurant',     amount: 76.40, type: 'expense', category: 'Food' },
  { id: '41', date: '2026-03-22', description: 'Bookstore',            amount: 55.90, type: 'expense', category: 'Education' },
  { id: '42', date: '2026-03-25', description: 'Concert Tickets',      amount: 185.00, type: 'expense', category: 'Entertainment' },
  { id: '43', date: '2026-03-28', description: 'Uber Rides',           amount: 41.80, type: 'expense', category: 'Transport' },
  { id: '44', date: '2026-03-30', description: 'Online Shopping',      amount: 203.45, type: 'expense', category: 'Shopping' },
];

export const getMonthlyData = (transactions) => {
  const months = ['Jan 2026', 'Feb 2026', 'Mar 2026'];
  const monthKeys = ['2026-01', '2026-02', '2026-03'];

  return months.map((month, i) => {
    const key = monthKeys[i];
    const monthTx = transactions.filter(t => t.date.startsWith(key));
    const income = monthTx.filter(t => t.type === 'income').reduce((s, t) => s + t.amount, 0);
    const expenses = monthTx.filter(t => t.type === 'expense').reduce((s, t) => s + t.amount, 0);
    return { month, income, expenses, balance: income - expenses };
  });
};

export const getBalanceTrend = (transactions) => {
  const sorted = [...transactions].sort((a, b) => new Date(a.date) - new Date(b.date));
  let running = 0;
  return sorted.map(t => {
    running += t.type === 'income' ? t.amount : -t.amount;
    return {
      date: t.date.slice(5),
      balance: Math.round(running * 100) / 100,
      label: t.date,
    };
  });
};

export const getCategoryBreakdown = (transactions) => {
  const expenses = transactions.filter(t => t.type === 'expense');
  const totals = {};
  expenses.forEach(t => {
    totals[t.category] = (totals[t.category] || 0) + t.amount;
  });
  return Object.entries(totals)
    .map(([name, value]) => ({ name, value: Math.round(value * 100) / 100, color: CATEGORIES[name]?.color || '#8b5cf6' }))
    .sort((a, b) => b.value - a.value);
};
