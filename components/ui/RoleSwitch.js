'use client';
import { motion } from 'framer-motion';
import { Shield, Eye } from 'lucide-react';
import useStore from '../../store/useStore';

export default function RoleSwitch() {
  const { role, setRole, darkMode } = useStore();
  const inactiveColor = darkMode ? 'rgba(255,255,255,0.5)' : 'rgba(0,0,0,0.5)';

  return (
    <div
      className="flex items-center gap-1 rounded-xl p-1"
      style={{
        background: darkMode ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.05)',
        border: `1px solid ${darkMode ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.1)'}`,
      }}
    >
      {[
        { value: 'admin', label: 'Admin', Icon: Shield },
        { value: 'viewer', label: 'Viewer', Icon: Eye },
      ].map(({ value, label, Icon }) => (
        <motion.button
          key={value}
          whileTap={{ scale: 0.97 }}
          onClick={() => setRole(value)}
          className="relative flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-medium transition-colors duration-200 focus:outline-none"
          style={{ color: role === value ? '#fff' : inactiveColor }}
        >
          {role === value && (
            <motion.div
              layoutId="role-bg"
              className="absolute inset-0 rounded-lg"
              style={{
                background: value === 'admin'
                  ? 'linear-gradient(135deg, #8b5cf6, #7c3aed)'
                  : 'linear-gradient(135deg, #06b6d4, #0891b2)',
              }}
              transition={{ type: 'spring', stiffness: 400, damping: 30 }}
            />
          )}
          <Icon size={13} className="relative z-10" />
          <span className="relative z-10">{label}</span>
        </motion.button>
      ))}
    </div>
  );
}
