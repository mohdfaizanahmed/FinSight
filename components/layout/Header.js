'use client';
import { motion } from 'framer-motion';
import { Menu, Bell, Search } from 'lucide-react';
import useStore from '../../store/useStore';
import DarkModeToggle from '../ui/DarkModeToggle';
import RoleSwitch from '../ui/RoleSwitch';
import { usePathname } from 'next/navigation';

const pageTitles = {
  '/dashboard':    { title: 'Dashboard',    sub: 'Welcome back, Alex 👋' },
  '/transactions': { title: 'Transactions', sub: 'Manage your financial activity' },
  '/insights':     { title: 'Insights',     sub: 'Understand your spending patterns' },
  '/budget':       { title: 'Budget',       sub: 'Track spending against your goals' },
};

export default function Header() {
  const { toggleSidebar, darkMode } = useStore();
  const pathname = usePathname();
  const page = pageTitles[pathname] || pageTitles['/dashboard'];

  const headerBg = darkMode
    ? 'rgba(10,10,26,0.8)'
    : 'rgba(241,245,249,0.8)';
  const textPrimary = darkMode ? '#fff' : '#0f172a';
  const textMuted   = darkMode ? 'rgba(255,255,255,0.5)' : 'rgba(0,0,0,0.5)';

  return (
    <motion.header
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.4 }}
      className="sticky top-0 z-10 flex items-center justify-between h-16 px-6 gap-4"
      style={{
        background: headerBg,
        backdropFilter: 'blur(20px)',
        borderBottom: darkMode ? '1px solid rgba(255,255,255,0.06)' : '1px solid rgba(0,0,0,0.06)',
      }}
    >
      {/* Left */}
      <div className="flex items-center gap-4">
        <motion.button
          whileTap={{ scale: 0.9 }}
          onClick={toggleSidebar}
          className="p-2 rounded-lg transition-colors focus:outline-none"
          style={{ color: textMuted }}
        >
          <Menu size={20} />
        </motion.button>
        <div>
          <h1 className="text-base font-bold" style={{ color: textPrimary }}>{page.title}</h1>
          <p className="text-xs" style={{ color: textMuted }}>{page.sub}</p>
        </div>
      </div>

      {/* Right */}
      <div className="flex items-center gap-3">
        <RoleSwitch />
        <DarkModeToggle />

        {/* Notification bell */}
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="relative p-2 rounded-xl glass focus:outline-none"
          style={{ color: textMuted }}
        >
          <Bell size={18} />
          <span
            className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full pulse-glow"
            style={{ background: '#ef4444' }}
          />
        </motion.button>

        {/* Avatar */}
        <motion.div
          whileHover={{ scale: 1.05 }}
          className="w-9 h-9 rounded-xl overflow-hidden cursor-pointer flex items-center justify-center text-sm font-bold text-white"
          style={{ background: 'linear-gradient(135deg, #8b5cf6, #06b6d4)' }}
        >
          A
        </motion.div>
      </div>
    </motion.header>
  );
}
