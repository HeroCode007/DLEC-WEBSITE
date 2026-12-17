import type { ReactNode } from 'react';
import { motion, type Variants } from 'framer-motion';

// Scroll-triggered entrances, done with Framer Motion (replaced AOS in Phase 2).
// Each plays once when it comes into view. Visitors with "reduce motion"
// switched on get no movement (MotionConfig in App.tsx turns transforms off,
// and the CSS in index.css stops the rest).

export const EASE_OUT = [0.22, 1, 0.36, 1] as const;

type Variant = 'rise' | 'zoom' | 'left' | 'right' | 'blur';

const from: Record<Variant, Record<string, number | string>> = {
  rise: { opacity: 0, y: 32 },
  zoom: { opacity: 0, scale: 0.92 },
  left: { opacity: 0, x: -48 },
  right: { opacity: 0, x: 48 },
  blur: { opacity: 0, y: 16, filter: 'blur(8px)' },
};
const to = { opacity: 1, x: 0, y: 0, scale: 1, filter: 'blur(0px)' };

interface RevealProps {
  children: ReactNode;
  className?: string;
  /** seconds */
  delay?: number;
  variant?: Variant;
  as?: 'div' | 'li' | 'section' | 'article';
}

const Reveal = ({ children, className, delay = 0, variant = 'rise', as = 'div' }: RevealProps) => {
  const Tag = motion[as];
  return (
    <Tag
      className={className}
      initial={from[variant]}
      whileInView={to}
      viewport={{ once: true, margin: '0px 0px -80px 0px' }}
      transition={{ duration: 0.8, delay, ease: EASE_OUT }}
    >
      {children}
    </Tag>
  );
};

// A group whose children (RevealItem) come in one after another.
const groupVariants: Variants = {
  hidden: {},
  show: (stagger: number = 0.08) => ({ transition: { staggerChildren: stagger, delayChildren: 0.05 } }),
};
const itemVariants: Record<Variant, Variants> = Object.fromEntries(
  (Object.keys(from) as Variant[]).map((v) => [
    v,
    { hidden: from[v], show: { ...to, transition: { duration: 0.75, ease: EASE_OUT } } },
  ]),
) as unknown as Record<Variant, Variants>;

export const RevealGroup = ({
  children,
  className,
  stagger = 0.08,
  as = 'div',
}: {
  children: ReactNode;
  className?: string;
  stagger?: number;
  as?: 'div' | 'ul' | 'ol' | 'dl';
}) => {
  const Tag = motion[as];
  return (
    <Tag
      className={className}
      variants={groupVariants}
      custom={stagger}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: '0px 0px -80px 0px' }}
    >
      {children}
    </Tag>
  );
};

export const RevealItem = ({
  children,
  className,
  variant = 'rise',
  as = 'div',
}: {
  children: ReactNode;
  className?: string;
  variant?: Variant;
  as?: 'div' | 'li' | 'article';
}) => {
  const Tag = motion[as];
  return (
    <Tag className={className} variants={itemVariants[variant]}>
      {children}
    </Tag>
  );
};

export default Reveal;
