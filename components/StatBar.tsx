import type { LucideIcon } from 'lucide-react';
import CountUp from './CountUp';
import { RevealGroup, RevealItem } from '../Reveal';

export interface StatItem {
  icon: LucideIcon;
  /** a number counts up; text is shown as is (e.g. "ISO 9001:2015") */
  value: number | string;
  suffix?: string;
  label: string;
}

// The trust bar under the hero. Numbers count up when they scroll into view.
const StatBar = ({ items }: { items: StatItem[] }) => (
  <RevealGroup
    stagger={0.1}
    className="grid grid-cols-2 divide-gray-200 overflow-hidden rounded-3xl border border-gray-200 bg-white/90 shadow-lift backdrop-blur lg:grid-cols-4 lg:divide-x"
  >
    {items.map((item, i) => {
      const Icon = item.icon;
      return (
        <RevealItem
          key={item.label}
          className={`group flex items-center gap-4 p-6 md:p-8 ${i % 2 === 0 ? 'border-r border-gray-200 lg:border-r-0' : ''} ${i < 2 ? 'border-b border-gray-200 lg:border-b-0' : ''}`}
        >
          <span className="hidden h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-brand-700 transition-all duration-500 group-hover:scale-110 group-hover:bg-accent-600 group-hover:text-white sm:flex">
            <Icon size={24} strokeWidth={1.75} aria-hidden="true" />
          </span>
          <div className="min-w-0">
            <div className="font-display text-2xl font-bold leading-none text-brand-900 md:text-4xl">
              {typeof item.value === 'number' ? <CountUp to={item.value} suffix={item.suffix} /> : item.value}
            </div>
            <div className="mt-2 text-sm font-medium text-gray-600">{item.label}</div>
          </div>
        </RevealItem>
      );
    })}
  </RevealGroup>
);

export default StatBar;
