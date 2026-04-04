'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { LayoutDashboard, CreditCard, TrendingUp, PiggyBank } from 'lucide-react';
import { motion } from 'framer-motion';
import useStore from '../../store/useStore';

const navItems = [
  { href: '/dashboard',    label: 'Dashboard',    Icon: LayoutDashboard },
  { href: '/transactions', label: 'Transactions', Icon: CreditCard },
  { href: '/insights',     label: 'Insights',     Icon: TrendingUp },
  { href: '/budget',       label: 'Budget',       Icon: PiggyBank },
];

export default function MobileBottomNav() {
  const pathname = usePathname();
  const { darkMode } = useStore();

  return (
    <nav
      className="mobile-bottom-nav lg:hidden"
      style={{
        background: darkMode ? 'rgba(10,10,26,0.95)' : 'rgba(255,255,255,0.95)',
        backdropFilter: 'blur(20px)',
        borderTop: darkMode ? '1px solid rgba(255,255,255,0.08)' : '1px solid rgba(0,0,0,0.08)',
      }}
    >
      <div className="flex items-center justify-around h-16">
        {navItems.map(({ href, label, Icon }) => {
          const active = pathname === href || pathname.startsWith(href + '/');
          return (
            <Link key={href} href={href} className="flex-1">
              <motion.div
                whileTap={{ scale: 0.9 }}
                className="flex flex-col items-center justify-center gap-1 py-2"
              >
                <div
                  className="p-1.5 rounded-xl transition-all"
                  style={{
                    background: active ? 'linear-gradient(135deg, rgba(139,92,246,0.2), rgba(6,182,212,0.1))' : 'transparent',
                  }}
                >
                  <Icon
                    size={20}
                    style={{ color: active ? '#8b5cf6' : (darkMode ? 'rgba(255,255,255,0.4)' : 'rgba(0,0,0,0.4)') }}
                  />
                </div>
                <span
                  className="text-xs font-medium"
                  style={{ color: active ? '#8b5cf6' : (darkMode ? 'rgba(255,255,255,0.4)' : 'rgba(0,0,0,0.4)') }}
                >
                  {label}
                </span>
              </motion.div>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
