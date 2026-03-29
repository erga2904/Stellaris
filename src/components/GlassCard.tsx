import React from 'react';
import { motion } from 'motion/react';

interface GlassCardProps {
  children: React.ReactNode;
  className?: string;
  hover?: boolean;
  onClick?: () => void;
}

export const GlassCard: React.FC<GlassCardProps> = ({ children, className = '', hover = false, onClick }) => {
  return (
    <motion.div
      whileHover={hover ? { y: -5, backgroundColor: 'rgba(255, 255, 255, 0.08)' } : {}}
      className={`glass rounded-2xl p-6 ${className}`}
      onClick={onClick}
    >
      {children}
    </motion.div>
  );
};
