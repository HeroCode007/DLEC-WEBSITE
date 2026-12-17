import type { ReactNode, MouseEvent } from 'react';

// A card with a soft light that follows the pointer. Pure CSS (see .spotlight
// in index.css), so it costs nothing when the pointer is elsewhere.
const SpotlightCard = ({ children, className = '' }: { children: ReactNode; className?: string }) => {
  const onMove = (e: MouseEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--x', `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty('--y', `${e.clientY - r.top}px`);
  };
  return (
    <div onMouseMove={onMove} className={`spotlight ${className}`}>
      {children}
    </div>
  );
};

export default SpotlightCard;
