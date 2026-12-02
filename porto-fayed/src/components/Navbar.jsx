import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion, useScroll, useSpring } from 'framer-motion';
import { Send } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import logoMark from '../assets/logo-fayed.png';
import { easeOut } from '../lib/motion';
import Magnetic from './Magnetic';

const navItems = [
  { id: 'home', num: '01', label: 'Home' },
  { id: 'about', num: '02', label: 'About' },
  { id: 'services', num: '03', label: 'Services' },
  { id: 'projects', num: '04', label: 'Work' },
  { id: 'experience', num: '05', label: 'Experience' },
  { id: 'contact', num: '06', label: 'Contact' },
];

const menuContainerVariants = {
  hidden: {
    opacity: 0,
    clipPath: 'inset(0% 0% 100% 0%)',
  },
  visible: {
    opacity: 1,
    clipPath: 'inset(0% 0% 0% 0%)',
    transition: {
      clipPath: { duration: 0.48, ease: easeOut },
      opacity: { duration: 0.25, ease: 'easeOut' },
      staggerChildren: 0.055,
      delayChildren: 0.12,
    },
  },
  exit: {
    opacity: 0,
    clipPath: 'inset(0% 0% 100% 0%)',
    transition: {
      staggerChildren: 0.03,
      staggerDirection: -1,
      clipPath: { duration: 0.36, delay: 0.06, ease: easeOut },
      opacity: { duration: 0.22, delay: 0.12, ease: 'easeIn' },
    },
  },
};

const menuItemVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.45, ease: easeOut },
  },
  exit: {
    opacity: 0,
    y: -12,
    transition: { duration: 0.18, ease: easeOut },
  },
};

export default function Navbar({ activeSection, onNavigate, scrolled, onMenuOpenChange }) {
  const { profile } = portfolioData;
  const [menuOpen, setMenuOpen] = useState(false);
  const triggerRef = useRef(null);
  const menuRef = useRef(null);
  const reduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 160,
    damping: 28,
    restDelta: 0.001,
  });

  useEffect(() => {
    if (!menuOpen) return undefined;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    onMenuOpenChange?.(true);
    menuRef.current?.querySelector('a, button')?.focus();
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
        triggerRef.current?.focus();
        return;
      }

      if (event.key !== 'Tab') return;

      const focusable = [
        triggerRef.current,
        ...(menuRef.current?.querySelectorAll(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
        ) ?? []),
      ].filter(Boolean);
      if (!focusable.length) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = previousOverflow;
      onMenuOpenChange?.(false);
    };
  }, [menuOpen, onMenuOpenChange]);

  const go = (id) => {
    onNavigate(id);
    setMenuOpen(false);
  };

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 border-b transition-all duration-300 ease-out ${
          scrolled || menuOpen
            ? 'border-line bg-canvas/92 backdrop-blur-md shadow-[0_8px_28px_-16px_rgba(24,27,34,0.14)]'
            : 'border-transparent bg-canvas/80 backdrop-blur-sm'
        }`}
      >
        <div className="page-container flex h-[74px] items-center justify-between gap-4">
          <motion.a
            href="#home"
            onClick={(event) => {
              event.preventDefault();
              go('home');
            }}
            whileHover={reduceMotion ? undefined : { scale: 1.03 }}
            whileTap={reduceMotion ? undefined : { scale: 0.97 }}
            transition={{ duration: 0.2, ease: easeOut }}
            className="flex min-w-0 items-center gap-2.5"
            aria-label={`${profile.name}, kembali ke atas`}
          >
            <img
              src={logoMark}
              alt=""
              width="36"
              height="36"
              className="h-9 w-9 object-contain"
            />
            <span className="display-heading text-xl tracking-tight text-ink">
              Fayed<span className="text-tan">.</span>
            </span>
          </motion.a>

          <nav aria-label="Navigasi utama" className="hidden items-center gap-1 lg:flex">
            {navItems.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(event) => {
                    event.preventDefault();
                    go(item.id);
                  }}
                  aria-current={isActive ? 'page' : undefined}
                  className={`relative rounded-full px-4 py-2 text-sm font-medium transition-colors duration-200 ${
                    isActive
                      ? 'font-semibold text-ink'
                      : 'text-muted hover:bg-surface-2 hover:text-ink'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId={reduceMotion ? undefined : 'nav-active-pill'}
                      transition={{ type: 'spring', stiffness: 420, damping: 34, mass: 0.7 }}
                      className="absolute inset-0 rounded-full bg-peach"
                      aria-hidden="true"
                    />
                  )}
                  <span className="relative z-10">{item.label}</span>
                </a>
              );
            })}
          </nav>

          <div className="flex items-center gap-2.5">
            <Magnetic strength={0.2} max={8} className="hidden sm:inline-flex">
              <button
                type="button"
                onClick={() => go('contact')}
                className="spotlight btn-dark-pill group/cta"
              >
                <Send size={14} aria-hidden="true" />
                <span>Let&apos;s Talk</span>
              </button>
            </Magnetic>

            <motion.button
              ref={triggerRef}
              type="button"
              onClick={() => setMenuOpen((open) => !open)}
              whileTap={reduceMotion ? undefined : { scale: 0.94 }}
              className={`flex min-h-11 min-w-11 items-center justify-center rounded-full border px-3 transition-colors duration-200 lg:hidden ${
                menuOpen
                  ? 'border-ink bg-ink text-white'
                  : 'border-line-strong bg-surface text-ink hover:border-ink'
              }`}
              aria-label={menuOpen ? 'Tutup menu' : 'Buka menu'}
              aria-expanded={menuOpen}
              aria-controls="mobile-navigation"
            >
              <span className="relative flex h-4 w-5 flex-col justify-center" aria-hidden="true">
                <motion.span
                  animate={menuOpen ? { y: 0, rotate: 45 } : { y: -5.5, rotate: 0 }}
                  transition={{ duration: reduceMotion ? 0 : 0.32, ease: easeOut }}
                  className="absolute inset-x-0 h-[1.75px] rounded-full bg-current"
                />
                <motion.span
                  animate={menuOpen ? { opacity: 0, scaleX: 0 } : { opacity: 1, scaleX: 1 }}
                  transition={{ duration: reduceMotion ? 0 : 0.2, ease: easeOut }}
                  className="absolute inset-x-0 h-[1.75px] rounded-full bg-current"
                />
                <motion.span
                  animate={menuOpen ? { y: 0, rotate: -45 } : { y: 5.5, rotate: 0 }}
                  transition={{ duration: reduceMotion ? 0 : 0.32, ease: easeOut }}
                  className="absolute inset-x-0 h-[1.75px] rounded-full bg-current"
                />
              </span>
            </motion.button>
          </div>
        </div>

        {!reduceMotion && (
          <motion.span
            aria-hidden="true"
            style={{ scaleX }}
            className="pointer-events-none absolute inset-x-0 bottom-0 h-[2px] origin-left bg-tan"
          />
        )}
      </header>

      <AnimatePresence>
        {menuOpen && (
          <motion.nav
            ref={menuRef}
            id="mobile-navigation"
            aria-label="Navigasi seluler"
            variants={reduceMotion ? undefined : menuContainerVariants}
            initial={reduceMotion ? { opacity: 0 } : 'hidden'}
            animate={reduceMotion ? { opacity: 1 } : 'visible'}
            exit={reduceMotion ? { opacity: 0 } : 'exit'}
            className="fixed inset-0 z-40 overflow-y-auto bg-canvas/97 pt-24 pb-10 backdrop-blur-md lg:hidden"
          >
            <div className="page-container flex min-h-full flex-col justify-center gap-3">
              <motion.p variants={reduceMotion ? undefined : menuItemVariants} className="eyebrow mb-2">
                Menu Navigasi
              </motion.p>
              {navItems.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <motion.a
                    key={item.id}
                    href={`#${item.id}`}
                    variants={reduceMotion ? undefined : menuItemVariants}
                    onClick={(event) => {
                      event.preventDefault();
                      go(item.id);
                    }}
                    className={`flex items-baseline gap-4 rounded-2xl px-4 py-2.5 transition-colors ${
                      isActive ? 'bg-peach text-ink' : 'text-ink hover:bg-surface-2'
                    }`}
                  >
                    <span className="font-mono text-xs font-semibold text-tan">{item.num}</span>
                    <span className="display-heading text-3xl sm:text-4xl">{item.label}</span>
                  </motion.a>
                );
              })}

              <motion.div
                variants={reduceMotion ? undefined : menuItemVariants}
                className="mt-6 flex flex-wrap gap-3 border-t border-line pt-6"
              >
                <Magnetic strength={0.18} max={8}>
                  <button type="button" onClick={() => go('contact')} className="spotlight btn-dark-pill">
                    <Send size={14} aria-hidden="true" />
                    <span>Let&apos;s Talk</span>
                  </button>
                </Magnetic>
                <a
                  href={profile.resumes[0].href}
                  download={profile.resumes[0].download}
                  className="btn-light-pill"
                >
                  Download Resume
                </a>
              </motion.div>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </>
  );
}
