import { useState, useRef, useEffect } from 'react';
import { sizeOf } from './imageAttrs';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X, ChevronDown, Phone } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { FaWhatsapp } from 'react-icons/fa';
import { SERVICES, SERVICE_GROUPS } from './services';
import { CONTACT, DEFAULT_WHATSAPP_MESSAGE, HOURS, telHref, whatsappHref } from './siteConfig';

// Phase 3 header: shorter, with a "Get a Quote" button, a Services mega-menu
// grouped by type, and a click-to-call button on mobile. The menu opens on
// hover or click, closes with Escape, and reports its state to screen readers.

const navLink = ({ isActive }: { isActive: boolean }) =>
  `relative px-1 py-2 text-[0.95rem] font-medium transition-colors after:absolute after:inset-x-1 after:-bottom-0.5 after:h-0.5 after:origin-left after:rounded-full after:bg-accent-600 after:transition-transform after:duration-300 ${
    isActive ? 'text-brand-800 after:scale-x-100' : 'text-gray-700 hover:text-brand-700 after:scale-x-0 hover:after:scale-x-100'
  }`;

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isServicesOpen, setIsServicesOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();
  const dropdownRef = useRef<HTMLDivElement>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout>>();
  // True while the menu is open only because the pointer is over it. A click
  // then keeps it open instead of closing it straight away.
  const openedByHover = useRef(false);

  const isServicePage = location.pathname.startsWith('/services/');

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) setIsServicesOpen(false);
    };
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsServicesOpen(false);
        setIsMenuOpen(false);
      }
    };
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    handleScroll();
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKey);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKey);
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  useEffect(() => {
    setIsMenuOpen(false);
    setIsServicesOpen(false);
  }, [location.pathname, location.hash]);

  // Lock page scroll behind the open mobile menu
  useEffect(() => {
    document.body.style.overflow = isMenuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [isMenuOpen]);

  const openMenu = () => {
    clearTimeout(closeTimer.current);
    if (!isServicesOpen) openedByHover.current = true;
    setIsServicesOpen(true);
  };
  const closeMenuSoon = () => {
    closeTimer.current = setTimeout(() => setIsServicesOpen(false), 200);
  };
  const onServicesClick = () => {
    clearTimeout(closeTimer.current);
    if (isServicesOpen && openedByHover.current) {
      openedByHover.current = false;
      return;
    }
    openedByHover.current = false;
    setIsServicesOpen((p) => !p);
  };

  return (
    <>
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        isScrolled || isMenuOpen
          ? 'h-16 border-b border-gray-200/70 bg-white/90 shadow-[0_8px_30px_-12px_rgb(18_24_54/0.18)] backdrop-blur-xl'
          : 'h-[4.5rem] bg-white/70 backdrop-blur-md'
      }`}
    >
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-[60] focus:rounded-lg focus:bg-brand-700 focus:px-4 focus:py-2 focus:text-white"
      >
        Skip to content
      </a>
      <div className="container-site h-full">
        <div className="relative flex h-full items-center justify-between gap-4">
          {/* Logo + name */}
          <Link to="/" className="flex min-w-0 items-center gap-3" aria-label="Direct Line Engineering Corporation, home">
            <img
              src="/images/dlec-logo.png"
              {...sizeOf('/images/dlec-logo')}
              alt=""
              className={`w-auto object-contain transition-all duration-300 ${isScrolled ? 'h-11' : 'h-12 md:h-14'}`}
            />
            <span className="hidden min-w-0 flex-col leading-tight sm:flex">
              <span className="truncate font-display text-base font-bold text-brand-900 lg:text-lg">
                Direct Line Engineering
              </span>
              <span className="truncate text-[0.7rem] font-semibold uppercase tracking-[0.16em] text-accent-600">
                Calibration services
              </span>
            </span>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden h-full items-center gap-7 lg:flex" aria-label="Main">
            <NavLink to="/" end className={navLink}>
              Home
            </NavLink>
            <div ref={dropdownRef} className="flex h-full items-center" onMouseEnter={openMenu} onMouseLeave={closeMenuSoon}>
              <button
                type="button"
                className={navLink({ isActive: isServicePage }) + ' flex items-center gap-1'}
                aria-expanded={isServicesOpen}
                aria-controls="services-menu"
                onClick={onServicesClick}
              >
                Services
                <ChevronDown size={16} className={`transition-transform duration-300 ${isServicesOpen ? 'rotate-180' : ''}`} aria-hidden="true" />
              </button>
              <AnimatePresence>
                {isServicesOpen && (
                  <div className="absolute inset-x-0 top-full z-50 flex justify-center pt-2">
                  <motion.div
                    id="services-menu"
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 8 }}
                    transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                    className="w-full max-w-[56rem]"
                  >
                    <div className="grid grid-cols-[1fr_1fr_1fr_15rem] overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-2xl">
                      {SERVICE_GROUPS.map((g) => (
                        <div key={g.id} className="p-5">
                          <p className="mb-1 text-xs font-semibold uppercase tracking-[0.14em] text-accent-600">{g.name}</p>
                          <p className="mb-3 text-xs text-gray-500">{g.blurb}</p>
                          <ul className="space-y-1">
                            {SERVICES.filter((s) => s.group === g.id).map((s) => {
                              const Icon = s.icon;
                              const active = location.pathname === s.path;
                              return (
                                <li key={s.path}>
                                  <Link
                                    to={s.path}
                                    className={`group flex items-center gap-3 rounded-xl px-2.5 py-2 text-sm transition-colors ${
                                      active ? 'bg-brand-50 font-semibold text-brand-800' : 'text-gray-700 hover:bg-brand-50 hover:text-brand-800'
                                    }`}
                                  >
                                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-brand-50 text-brand-700 transition-all duration-300 group-hover:bg-brand-700 group-hover:text-white">
                                      <Icon size={16} aria-hidden="true" />
                                    </span>
                                    {s.short}
                                  </Link>
                                </li>
                              );
                            })}
                          </ul>
                        </div>
                      ))}
                      <div className="relative flex flex-col justify-between overflow-hidden bg-brand-900 p-6 text-white">
                        <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-accent-600/40 blur-2xl" aria-hidden="true" />
                        <div className="relative">
                          <p className="font-display text-lg font-semibold">Not sure which service?</p>
                          <p className="mt-2 text-sm text-brand-100">Send us your instrument list and we'll advise.</p>
                        </div>
                        <div className="relative mt-6 space-y-2">
                          <a
                            href={whatsappHref('Hello DLEC, which calibration service do I need for my instruments?')}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn-whatsapp w-full py-2.5 text-sm"
                          >
                            <FaWhatsapp size={16} aria-hidden="true" /> Ask on WhatsApp
                          </a>
                          <a href={telHref} className="btn-ghost-light w-full py-2.5 text-sm">
                            <Phone size={15} aria-hidden="true" /> {CONTACT.phoneDisplay}
                          </a>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                  </div>
                )}
              </AnimatePresence>
            </div>
            <NavLink to="/about" className={navLink}>
              About
            </NavLink>
            <NavLink to="/contact" className={navLink}>
              Contact
            </NavLink>
          </nav>

          {/* Desktop actions */}
          <div className="hidden items-center gap-3 lg:flex">
            <a href={telHref} className="inline-flex items-center gap-2 text-sm font-semibold text-brand-800 hover:text-accent-600">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-brand-50">
                <Phone size={16} aria-hidden="true" />
              </span>
              {CONTACT.phoneDisplay}
            </a>
            <Link to="/contact#quote" className="btn-accent btn-shine px-5 py-2.5 text-sm">
              Get a Quote
            </Link>
          </div>

          {/* Mobile: call + menu */}
          <div className="flex items-center gap-2 lg:hidden">
            <a
              href={telHref}
              className="flex h-10 w-10 items-center justify-center rounded-full bg-brand-50 text-brand-800"
              aria-label={`Call DLEC on ${CONTACT.phoneDisplay}`}
            >
              <Phone size={18} aria-hidden="true" />
            </a>
            <button
              type="button"
              className="flex h-10 w-10 items-center justify-center rounded-full bg-brand-700 text-white"
              onClick={() => setIsMenuOpen((p) => !p)}
              aria-expanded={isMenuOpen}
              aria-controls="mobile-menu"
              aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
            >
              {isMenuOpen ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
            </button>
          </div>
        </div>
      </div>

    </header>
      {/* Mobile menu: full height, scrollable */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.nav
            id="mobile-menu"
            aria-label="Main"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-x-0 bottom-0 top-16 z-40 overflow-y-auto bg-white px-4 pb-28 pt-4 lg:hidden"
          >
            <ul className="space-y-1 text-lg font-medium">
              {[
                ['/', 'Home'],
                ['/about', 'About'],
                ['/contact', 'Contact'],
              ].map(([to, label]) => (
                <li key={to}>
                  <NavLink
                    to={to}
                    end
                    className={({ isActive }) =>
                      `block rounded-xl px-3 py-3 ${isActive ? 'bg-brand-50 text-brand-800' : 'text-gray-800 hover:bg-gray-50'}`
                    }
                  >
                    {label}
                  </NavLink>
                </li>
              ))}
            </ul>
            {SERVICE_GROUPS.map((g) => (
              <div key={g.id} className="mt-6">
                <p className="mb-2 px-3 text-xs font-semibold uppercase tracking-[0.14em] text-accent-600">{g.name}</p>
                <ul className="grid grid-cols-1 gap-1 sm:grid-cols-2">
                  {SERVICES.filter((s) => s.group === g.id).map((s) => {
                    const Icon = s.icon;
                    const active = location.pathname === s.path;
                    return (
                      <li key={s.path}>
                        <Link
                          to={s.path}
                          className={`flex items-center gap-3 rounded-xl px-3 py-2.5 ${
                            active ? 'bg-brand-50 font-semibold text-brand-800' : 'text-gray-700 hover:bg-gray-50'
                          }`}
                        >
                          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-brand-50 text-brand-700">
                            <Icon size={18} aria-hidden="true" />
                          </span>
                          {s.name}
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))}
            <div className="mt-8 grid gap-3 sm:grid-cols-2">
              <a href={telHref} className="btn-primary">
                <Phone size={18} aria-hidden="true" /> {CONTACT.phoneDisplay}
              </a>
              <a href={whatsappHref(DEFAULT_WHATSAPP_MESSAGE)} target="_blank" rel="noopener noreferrer" className="btn-whatsapp">
                <FaWhatsapp size={18} aria-hidden="true" /> WhatsApp
              </a>
            </div>
            <p className="mt-6 text-center text-sm text-gray-500">{HOURS.summary}</p>
          </motion.nav>
        )}
      </AnimatePresence>
    </>
  );
};

export default Header;
