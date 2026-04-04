'use client';
import { motion } from 'framer-motion';
import {
  ShoppingBag, Target, ArrowUpRight, ArrowDownRight, BarChart3
} from 'lucide-react';
import Layout from '../../components/layout/Layout';
import InsightCard from '../../components/insights/InsightCard';
import MonthlyComparisonChart from '../../components/insights/MonthlyComparisonChart';
import SpendingTrends from '../../components/insights/SpendingTrends';
import SpendingHeatmap from '../../components/insights/SpendingHeatmap';
import CategoryTrendLines from '../../components/insights/CategoryTrendLines';
import BudgetVsActual from '../../components/insights/BudgetVsActual';
import SavingsProjection from '../../components/insights/SavingsProjection';
import useStore from '../../store/useStore';
import { getCategoryBreakdown, getMonthlyData } from '../../data/mockData';
import { formatCurrency } from '../../lib/utils';

export default function InsightsPage() {
  const { transactions, darkMode } = useStore();
  const breakdown = getCategoryBreakdown(transactions);
  const monthly   = getMonthlyData(transactions);

  const topCategory = breakdown[0];
  const totalExpense = monthly.reduce((s, m) => s + m.expenses, 0);
  const avgMonthly   = totalExpense / monthly.length;

  const febInc = monthly[1]?.income || 0;
  const marInc = monthly[2]?.income || 0;
  const incomeTrend = febInc > 0 ? ((marInc - febInc) / febInc * 100).toFixed(1) : 0;

  const cards = [
    {
      title: 'Top Spending Category',
      value: topCategory?.name || '-',
      sub: `${formatCurrency(topCategory?.value || 0)} total`,
      icon: ShoppingBag,
      color: '#f97316',
      bg: 'rgba(249,115,22,0.15)',
      delay: 0.05,
    },
    {
      title: 'Avg Monthly Expenses',
      value: formatCurrency(avgMonthly),
      sub: 'Over last 3 months',
      icon: Target,
      color: '#8b5cf6',
      bg: 'rgba(139,92,246,0.15)',
      delay: 0.1,
    },
    {
      title: 'Income Trend',
      value: `${incomeTrend > 0 ? '+' : ''}${incomeTrend}%`,
      sub: 'Feb → Mar change',
      icon: incomeTrend >= 0 ? ArrowUpRight : ArrowDownRight,
      color: incomeTrend >= 0 ? '#10b981' : '#ef4444',
      bg: incomeTrend >= 0 ? 'rgba(16,185,129,0.15)' : 'rgba(239,68,68,0.15)',
      delay: 0.15,
    },
    {
      title: 'Transactions Analyzed',
      value: String(transactions.length),
      sub: 'Across Jan–Mar 2026',
      icon: BarChart3,
      color: '#06b6d4',
      bg: 'rgba(6,182,212,0.15)',
      delay: 0.2,
    },
  ];

  return (
    <Layout>
      {/* Insight cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 mb-6">
        {cards.map((card) => (
          <InsightCard key={card.title} {...card} />
        ))}
      </div>

      {/* Monthly Comparison */}
      <div className="mb-5">
        <MonthlyComparisonChart />
      </div>

      {/* Spending Heatmap + Category Trends */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-5 mb-5">
        <SpendingHeatmap />
        <CategoryTrendLines />
      </div>

      {/* Budget vs Actual + Savings Projection */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-5 mb-5">
        <BudgetVsActual />
        <SavingsProjection />
      </div>

      {/* Spending Trends */}
      <SpendingTrends />
    </Layout>
  );
}
