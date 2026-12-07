import { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, Menu, X } from 'lucide-react';
import { LOGO } from '@/data/site';

const NAV_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Solutions', to: '/#solutions' },
  { label: 'Contact', to: '/contact' },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const reduce = useReducedMotion();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    document.body.classList.toggle('no-scroll', open);
    return () => document.body.classList.remove('no-scroll');
  }, [open]);

  const handleNav = (to: string) => {
    setOpen(false);
    if (to.startsWith('/#')) {
      const id = to.slice(2);
      if (location.pathname !== '/') {
        navigate('/', { state: { scrollTo: id } });
      } else {
        document.getElementById(id)?.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' });
      }
      return;
    }
    navigate(to);
  };

  const isActive = (to: string) =>
    to === '/' ? location.pathname === '/' : to !== '/#solutions' && location.pathname.startsWith(to);

  return (
    <header className="sticky top-0 z-50 bg-white">
      <div
        className={`transition-shadow duration-300 ${scrolled ? 'shadow-[0_1px_0_0_rgba(16,28,44,0.08),0_8px_24px_-12px_rgba(16,28,44,0.25)]' : ''}`}
      >
        <nav className="container-site flex h-16 items-center justify-between md:h-20" aria-label="Main navigation">
          <Link to="/" className="flex items-center" aria-label="Cre8tiveX Solutions — Home">
            <img
              src={LOGO.secondary}
              alt="Cre8tiveX Solutions logo"
              className="h-8 w-auto sm:h-9 lg:h-10"
              width="auto"
              height="40"
            />
          </Link>

          <ul className="hidden items-center gap-9 lg:flex">
            {NAV_LINKS.map((link) => (
              <li key={link.label}>
                <button
                  type="button"
                  onClick={() => handleNav(link.to)}
                  className={`group relative font-body text-sm font-medium tracking-wide transition-colors duration-200 ${
                    isActive(link.to) ? 'text-teal-brand' : 'text-navy hover:text-teal-brand'
                  } focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-teal-brand`}
                >
                  {link.label}
                  <span
                    className={`absolute -bottom-1.5 left-0 h-0.5 rounded-full bg-teal-brand transition-all duration-300 ${
                      isActive(link.to) ? 'w-full' : 'w-0 group-hover:w-full'
                    }`}
                  />
                </button>
              </li>
            ))}
          </ul>

          <div className="hidden lg:block">
            <Link
              to="/contact"
              data-cursor="Start"
              className="group inline-flex items-center gap-2 rounded-full bg-navy px-6 py-3 font-body text-sm font-semibold text-white transition-all duration-300 hover:bg-slateblue focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-teal-brand"
            >
              Start a Project
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
            </Link>
          </div>

          <div className="flex items-center lg:hidden">
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-label={open ? 'Close menu' : 'Open menu'}
              className="inline-flex h-11 w-11 items-center justify-center rounded-full text-navy transition-colors hover:bg-mist focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-brand"
            >
              {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </nav>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={reduce ? false : { opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={reduce ? undefined : { opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
            className="overflow-hidden border-t border-navy/10 bg-white lg:hidden"
          >
            <ul className="container-site flex flex-col gap-1 py-6">
              {NAV_LINKS.map((link, i) => (
                <motion.li
                  key={link.label}
                  initial={reduce ? false : { opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.05 * i, duration: 0.3 }}
                >
                  <button
                    type="button"
                    onClick={() => handleNav(link.to)}
                    className={`w-full rounded-lg px-3 py-3 text-left font-display text-lg font-semibold transition-colors ${
                      isActive(link.to) ? 'text-teal-brand' : 'text-navy hover:bg-mist'
                    }`}
                  >
                    {link.label}
                  </button>
                </motion.li>
              ))}
              <li className="mt-4">
                <Link
                  to="/contact"
                  onClick={() => setOpen(false)}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-navy px-6 py-4 font-body text-sm font-semibold text-white"
                >
                  Start a Project
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
