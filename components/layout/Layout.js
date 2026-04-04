'use client';
import { useEffect } from 'react';
import { motion } from 'framer-motion';
import useStore from '../../store/useStore';
import Sidebar from './Sidebar';
import Header from './Header';
import MobileBottomNav from './MobileBottomNav';

export default function Layout({ children }) {
  const { sidebarOpen, darkMode } = useStore();

  useEffect(() => {
    if (darkMode) {
      document.body.classList.remove('light');
    } else {
      document.body.classList.add('light');
    }
  }, [darkMode]);

  return (
    <div className="min-h-screen" style={{ background: darkMode ? '#0a0a1a' : '#f1f5f9' }}>
      {/* Particle background */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden" style={{ zIndex: 0 }}>
        {Array.from({ length: 12 }).map((_, i) => (
          <div key={i} className="particle" style={{ bottom: '-10px' }} />
        ))}
      </div>

      {/* Background gradient orbs */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden" style={{ zIndex: 0 }}>
        <div
          className="absolute -top-32 -left-32 w-96 h-96 rounded-full opacity-20 blur-3xl"
          style={{ background: 'radial-gradient(circle, #8b5cf6, transparent)' }}
        />
        <div
          className="absolute top-1/2 -right-32 w-80 h-80 rounded-full opacity-15 blur-3xl"
          style={{ background: 'radial-gradient(circle, #06b6d4, transparent)' }}
        />
        <div
          className="absolute bottom-0 left-1/3 w-72 h-72 rounded-full opacity-10 blur-3xl"
          style={{ background: 'radial-gradient(circle, #ec4899, transparent)' }}
        />
      </div>

      <Sidebar />

      {/* Main area - hidden sidebar on mobile */}
      <motion.div
        animate={{ marginLeft: sidebarOpen ? 240 : 72 }}
        transition={{ type: 'spring', stiffness: 300, damping: 30 }}
        className="relative flex flex-col min-h-screen"
        style={{ zIndex: 1 }}
      >
        {/* On mobile, no sidebar offset */}
        <style>{`
          @media (max-width: 1023px) {
            .main-area { margin-left: 0 !important; }
          }
        `}</style>
        <Header />
        <main className="flex-1 p-4 md:p-6 pb-24 lg:pb-6">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: 'easeOut' }}
          >
            {children}
          </motion.div>
        </main>

        {/* Footer */}
        <footer
          className="hidden lg:flex items-center justify-between px-8 py-3 text-xs"
          style={{
            borderTop: `1px solid ${darkMode ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.06)'}`,
            color: darkMode ? 'rgba(255,255,255,0.25)' : 'rgba(0,0,0,0.35)',
          }}
        >
          <span>
            Built by{' '}
            <span style={{ color: '#8b5cf6', fontWeight: 600 }}>Faizan - Frontend developer</span>
            {' '}
          </span>
          <span className="flex items-center gap-3">
            <span>FinSight v1.0</span>
            <span style={{ color: darkMode ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.15)' }}>·</span>
            <span>Next.js · Tailwind · Framer Motion · Recharts</span>
          </span>
        </footer>
      </motion.div>

      {/* Mobile bottom navigation */}
      <MobileBottomNav />
    </div>
  );
}
