import type { ReactNode } from 'react';
import { motion } from 'framer-motion';

// Fade-and-rise on scroll, done with Framer Motion (replaces AOS from 2.0).
// Plays once. Visitors with "reduce motion" switched on get no movement
// (see MotionConfig in App.tsx).
interface RevealProps {
  children: ReactNode;
  className?: string;
  /** seconds */
  delay?: number;
  /** 'zoom' scales in slightly instead of rising */
  variant?: 'rise' | 'zoom';
}

const Reveal = ({ children, className, delay = 0, variant = 'rise' }: RevealProps) => (
  <motion.div
    className={className}
    initial={variant === 'zoom' ? { opacity: 0, scale: 0.95 } : { opacity: 0, y: 24 }}
    whileInView={variant === 'zoom' ? { opacity: 1, scale: 1 } : { opacity: 1, y: 0 }}
    viewport={{ once: true, margin: '0px 0px -60px 0px' }}
    transition={{ duration: 0.6, delay, ease: 'easeOut' }}
  >
    {children}
  </motion.div>
);

export default Reveal;
