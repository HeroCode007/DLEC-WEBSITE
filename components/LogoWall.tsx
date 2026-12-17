import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { CLIENT_PARTNERS } from '../EminentCustomersSection';
import { sizeOf, LAZY_IMG } from '../imageAttrs';
import SectionHeading from './SectionHeading';

const withLogos = CLIENT_PARTNERS.filter((c) => c.logoUrl);
const half = Math.ceil(withLogos.length / 2);
const rows = [withLogos.slice(0, half), withLogos.slice(half)];

const Logo = ({ name, src, hidden }: { name: string; src: string; hidden?: boolean }) => (
  <li className={`group/logo shrink-0 ${hidden ? 'motion-reduce:hidden' : ''}`} aria-hidden={hidden || undefined}>
    <div className="flex h-20 w-44 items-center justify-center rounded-2xl border border-gray-200 bg-white px-5 shadow-sm transition-all duration-500 hover:-translate-y-1 hover:border-brand-200 hover:shadow-lift">
      <img
        src={src}
        alt={hidden ? '' : name}
        {...sizeOf(src.replace(/\.webp$/, ''))}
        {...LAZY_IMG}
        className="max-h-11 w-auto max-w-full object-contain opacity-60 grayscale transition-all duration-500 group-hover/logo:scale-105 group-hover/logo:opacity-100 group-hover/logo:grayscale-0"
      />
    </div>
  </li>
);

// Client logo wall: two rows drifting in opposite directions, paused while
// the pointer is over them. Logos are grey until hovered. With "reduce
// motion" on, the logos sit still and wrap (CSS only, so the prerendered
// HTML and the browser always agree).
const LogoWall = () => {
  return (
    <section className="section overflow-hidden bg-gray-50" aria-labelledby="clients-title">
      <div className="container-site">
        <SectionHeading
          id="clients-title"
          eyebrow="Trusted by industry"
          title="A selection of the 100+ companies we calibrate for"
          intro="From food and pharma to steel, energy and textiles, DLEC keeps the instruments of Pakistan's leading manufacturers accurate."
        />
      </div>

      <div className="group/wall space-y-5 mask-edges motion-reduce:[mask-image:none] motion-reduce:[-webkit-mask-image:none]">
        {rows.map((row, r) => (
          <div key={r} className="flex overflow-hidden motion-reduce:container-site">
            {/* Each row is doubled so the loop is seamless; the copy is hidden
                from screen readers. With "reduce motion" on, the row stands
                still and wraps, and the copy is hidden. */}
            <ul
              className={`flex w-max gap-5 pr-5 group-hover/wall:[animation-play-state:paused] motion-reduce:w-full motion-reduce:flex-wrap motion-reduce:justify-center motion-reduce:pr-0 ${
                r === 0 ? 'animate-marquee' : 'animate-marquee-reverse'
              }`}
            >
              {row.map((c) => (
                <Logo key={c.name} name={c.name} src={c.logoUrl!} />
              ))}
              {row.map((c) => (
                <Logo key={`${c.name}-copy`} name={c.name} src={c.logoUrl!} hidden />
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="container-site mt-12 text-center">
        <Link to="/about" className="inline-flex items-center gap-2 font-semibold text-brand-700 hover:text-accent-600 transition-colors">
          See our clients by industry <ArrowRight size={18} aria-hidden="true" />
        </Link>
      </div>
    </section>
  );
};

export default LogoWall;
