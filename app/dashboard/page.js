'use client';
import { Wallet, TrendingUp, TrendingDown, PiggyBank } from 'lucide-react';
import Layout from '../../components/layout/Layout';
import StatsCard from '../../components/dashboard/StatsCard';
import BalanceTrendChart from '../../components/dashboard/BalanceTrendChart';
import SpendingBreakdownChart from '../../components/dashboard/SpendingBreakdownChart';
import RecentTransactions from '../../components/dashboard/RecentTransactions';
import CashFlowWidget from '../../components/dashboard/CashFlowWidget';
import WeeklySparklines from '../../components/dashboard/WeeklySparklines';
import FinancialHealthScore from '../../components/dashboard/FinancialHealthScore';
import QuickStatsRow from '../../components/dashboard/QuickStatsRow';
import useStore from '../../store/useStore';

export default function DashboardPage() {
  const { getSummary } = useStore();
  const { income, expenses, balance, savingsRate } = getSummary();

  const cards = [
    {
      title: 'Total Balance',
      value: balance,
      icon: Wallet,
      gradient: 'linear-gradient(135deg, #8b5cf6, #7c3aed)',
      glow: '0 0 30px rgba(139,92,246,0.2)',
      change: 12.5,
      changeLabel: 'vs last month',
      delay: 0,
    },
    {
      title: 'Total Income',
      value: income,
      icon: TrendingUp,
      gradient: 'linear-gradient(135deg, #10b981, #059669)',
      glow: '0 0 30px rgba(16,185,129,0.2)',
      change: 8.2,
      changeLabel: 'vs last month',
      delay: 0.1,
    },
    {
      title: 'Total Expenses',
      value: expenses,
      icon: TrendingDown,
      gradient: 'linear-gradient(135deg, #ef4444, #dc2626)',
      glow: '0 0 30px rgba(239,68,68,0.2)',
      change: -3.1,
      changeLabel: 'vs last month',
      delay: 0.2,
    },
    {
      title: 'Savings Rate',
      value: savingsRate,
      prefix: '',
      suffix: '%',
      decimals: 1,
      icon: PiggyBank,
      gradient: 'linear-gradient(135deg, #06b6d4, #0891b2)',
      glow: '0 0 30px rgba(6,182,212,0.2)',
      change: 5.4,
      changeLabel: 'vs last month',
      delay: 0.3,
    },
  ];

  return (
    <Layout>
      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 mb-6">
        {cards.map((card) => (
          <StatsCard key={card.title} {...card} />
        ))}
      </div>

      {/* Quick Stats Row */}
      <QuickStatsRow />

      {/* Charts Row */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-5 mb-5">
        <div className="xl:col-span-2">
          <BalanceTrendChart />
        </div>
        <div>
          <SpendingBreakdownChart />
        </div>
      </div>

      {/* New widgets row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 mb-5">
        <CashFlowWidget />
        <FinancialHealthScore />
        <WeeklySparklines />
      </div>

      {/* Recent Transactions */}
      <RecentTransactions />
    </Layout>
  );
}
