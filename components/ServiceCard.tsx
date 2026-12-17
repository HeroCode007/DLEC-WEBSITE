import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import type { ServiceLink } from '../services';
import SpotlightCard from './SpotlightCard';

// One service in the homepage grid. On hover the card lifts, the pointer
// lights it up, the icon tile fills with the brand colour and turns, and a
// line draws along the bottom.
const ServiceCard = ({ service, index }: { service: ServiceLink; index?: number }) => {
  const Icon = service.icon;
  return (
    <Link to={service.path} className="group block h-full rounded-2xl focus-visible:ring-offset-4">
      <SpotlightCard className="card relative h-full overflow-hidden p-7 transition-all duration-500 ease-out group-hover:-translate-y-1.5 group-hover:border-brand-200 group-hover:shadow-lift">
        {index !== undefined && (
          <span
            className="pointer-events-none absolute right-5 top-4 font-display text-5xl font-bold text-gray-100 transition-colors duration-500 group-hover:text-brand-50"
            aria-hidden="true"
          >
            {String(index + 1).padStart(2, '0')}
          </span>
        )}
        <div className="relative mb-6 inline-flex h-14 w-14 items-center justify-center rounded-xl bg-brand-50 text-brand-700 ring-1 ring-brand-100 transition-all duration-500 group-hover:rotate-[-8deg] group-hover:scale-110 group-hover:bg-brand-700 group-hover:text-white group-hover:ring-brand-700">
          <Icon size={26} strokeWidth={1.75} aria-hidden="true" />
        </div>
        <h3 className="relative mb-2 text-xl font-semibold transition-colors duration-300 group-hover:text-brand-700">
          {service.name}
        </h3>
        <p className="relative mb-6 text-gray-600 leading-relaxed">{service.summary}</p>
        <span className="relative inline-flex items-center gap-1.5 text-sm font-semibold text-brand-700">
          Learn more
          <ArrowUpRight
            size={16}
            className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            aria-hidden="true"
          />
        </span>
        <span
          className="absolute inset-x-0 bottom-0 h-1 origin-left scale-x-0 bg-gradient-to-r from-brand-700 via-brand-500 to-accent-600 transition-transform duration-500 ease-out group-hover:scale-x-100"
          aria-hidden="true"
        />
      </SpotlightCard>
    </Link>
  );
};

export default ServiceCard;
