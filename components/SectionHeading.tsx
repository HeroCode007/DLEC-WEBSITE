import type { ReactNode } from 'react';
import Reveal from '../Reveal';

interface Props {
  eyebrow?: string;
  title: ReactNode;
  intro?: ReactNode;
  align?: 'center' | 'left';
  /** light text, for dark sections */
  invert?: boolean;
  className?: string;
  id?: string;
}

// Eyebrow + title + intro, used at the top of every section.
const SectionHeading = ({ eyebrow, title, intro, align = 'center', invert = false, className = '', id }: Props) => (
  <Reveal
    variant="blur"
    className={`${align === 'center' ? 'mx-auto text-center' : ''} max-w-3xl mb-12 md:mb-16 ${className}`}
  >
    {eyebrow && (
      <p className={`eyebrow mb-4 ${invert ? 'text-accent-300' : ''}`}>
        <span className={`h-px w-6 ${invert ? 'bg-accent-300' : 'bg-accent-600'}`} aria-hidden="true" />
        {eyebrow}
      </p>
    )}
    <h2 id={id} className={`h-section ${invert ? 'text-white' : ''}`}>
      {title}
    </h2>
    {intro && <p className={`lead mt-5 ${invert ? 'text-brand-100' : ''}`}>{intro}</p>}
  </Reveal>
);

export default SectionHeading;
