import React from 'react';
import { motion } from 'framer-motion';
import '../App.css';

const GlassCard = ({ 
  children, 
  className = '', 
  hover = true, 
  animate = true,
  ...props 
}) => {
  const baseClasses = `glass rounded-xl p-6 ${hover ? 'glass-hover cursor-pointer' : ''}`;
  
  if (animate) {
    return (
      <motion.div
        className={`${baseClasses} ${className}`}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        whileHover={hover ? { scale: 1.02 } : {}}
        {...props}
      >
        {children}
      </motion.div>
    );
  }

  return (
    <div className={`${baseClasses} ${className}`} {...props}>
      {children}
    </div>
  );
};

export default GlassCard;

