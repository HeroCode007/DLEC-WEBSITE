import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from 'framer-motion';
import type { LucideIcon } from 'lucide-react';
import { EASE_OUT } from '../Reveal';

export interface Step {
  icon: LucideIcon;
  title: string;
  text: string;
}

// "How it works". A line runs through the steps and fills as the visitor
// scrolls; each step pops in as the line reaches it.
const ProcessSteps = ({ steps }: { steps: Step[] }) => {
  const ref = useRef<HTMLOListElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 80%', 'end 55%'] });
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.4 });
  const fill = useTransform(progress, (v) => (reduce ? 1 : v));

  return (
    <ol ref={ref} className="relative grid gap-10 md:grid-cols-4 md:gap-6">
      {/* track + fill: across on desktop, down on mobile */}
      <div className="absolute left-7 top-0 h-full w-0.5 bg-brand-100 md:left-0 md:top-7 md:h-0.5 md:w-full" aria-hidden="true">
        <motion.div
          style={{ scaleY: fill }}
          className="h-full w-full origin-top bg-gradient-to-b from-brand-600 to-accent-600 md:hidden"
        />
        <motion.div
          style={{ scaleX: fill }}
          className="hidden h-full w-full origin-left bg-gradient-to-r from-brand-600 via-brand-500 to-accent-600 md:block"
        />
      </div>

      {steps.map((step, i) => {
        const Icon = step.icon;
        return (
          <motion.li
            key={step.title}
            className="relative flex gap-6 md:block"
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '0px 0px -100px 0px' }}
            transition={{ duration: 0.7, delay: i * 0.15, ease: EASE_OUT }}
          >
            <div className="relative z-10 shrink-0">
              <motion.div
                className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white text-brand-700 shadow-card ring-1 ring-brand-100"
                initial={{ scale: 0.6, rotate: -20 }}
                whileInView={{ scale: 1, rotate: 0 }}
                viewport={{ once: true, margin: '0px 0px -100px 0px' }}
                transition={{ type: 'spring', stiffness: 260, damping: 16, delay: 0.15 + i * 0.15 }}
                whileHover={{ scale: 1.08, rotate: 6 }}
              >
                <Icon size={26} strokeWidth={1.75} aria-hidden="true" />
              </motion.div>
              <span className="absolute -right-2 -top-2 flex h-6 w-6 items-center justify-center rounded-full bg-accent-600 text-xs font-bold text-white ring-4 ring-white">
                {i + 1}
              </span>
            </div>
            <div className="md:mt-6">
              <h3 className="mb-2 text-xl font-semibold">{step.title}</h3>
              <p className="text-gray-600 leading-relaxed">{step.text}</p>
            </div>
          </motion.li>
        );
      })}
    </ol>
  );
};

export default ProcessSteps;
