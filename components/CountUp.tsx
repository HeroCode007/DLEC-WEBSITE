import { useEffect, useRef } from 'react';
import { animate, useInView, useReducedMotion } from 'framer-motion';

// A number that counts up when it scrolls into view.
// The real number is in the prerendered HTML (good for search engines and for
// visitors without JavaScript); after the page loads it resets to 0 and counts
// up once it is on screen. With "reduce motion" on it just shows the number.
const CountUp = ({ to, suffix = '', duration = 1.8, className }: { to: number; suffix?: string; duration?: number; className?: string }) => {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: '0px 0px -40px 0px' });
  const reduce = useReducedMotion();
  const fmt = (v: number) => `${Math.round(v).toLocaleString('en-US')}${suffix}`;

  useEffect(() => {
    if (reduce || !ref.current) return;
    if (!inView) {
      ref.current.textContent = fmt(0);
      return;
    }
    const controls = animate(0, to, {
      duration,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (v) => {
        if (ref.current) ref.current.textContent = fmt(v);
      },
    });
    return () => controls.stop();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [inView, reduce, to]);

  return (
    <span ref={ref} className={className}>
      {fmt(to)}
    </span>
  );
};

export default CountUp;
