'use client';
import { motion } from 'framer-motion';
import { Sun, Moon } from 'lucide-react';
import useStore from '../../store/useStore';

export default function DarkModeToggle() {
  const { darkMode, toggleDarkMode } = useStore();

  return (
    <motion.button
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      onClick={toggleDarkMode}
      className="relative w-14 h-7 rounded-full p-1 transition-all duration-300 focus:outline-none"
      style={{
        background: darkMode
          ? 'linear-gradient(135deg, #8b5cf6, #06b6d4)'
          : 'linear-gradient(135deg, #f59e0b, #ef4444)',
      }}
      aria-label="Toggle dark mode"
    >
      <motion.div
        className="w-5 h-5 rounded-full bg-white flex items-center justify-center shadow-md"
        animate={{ x: darkMode ? 28 : 0 }}
        transition={{ type: 'spring', stiffness: 400, damping: 25 }}
      >
        {darkMode ? (
          <Moon size={11} className="text-purple-600" />
        ) : (
          <Sun size={11} className="text-amber-500" />
        )}
      </motion.div>
    </motion.button>
  );
}
