import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion, useScroll, useMotionValueEvent } from 'framer-motion';
import Icon from '../ui/Icon';
import MagneticButton from '../ui/MagneticButton';
import { navLinks, site } from '../../data/site';
import { useScrollSpy } from '../../hooks/useScrollSpy';
import { useLockBodyScroll } from '../../hooks/useLockBodyScroll';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { scrollY } = useScroll();

  const ids = useMemo(() => navLinks.map((l) => l.id), []);
  const active = useScrollSpy(ids);

  useLockBodyScroll(open);

  // Only re-render when the boolean actually flips, not on every scroll frame.
  useMotionValueEvent(scrollY, 'change', (latest) => {
    const next = latest > 24;
    setScrolled((prev) => (prev === next ? prev : next));
  });

  // close the drawer on Escape
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <>
      <motion.header
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.05, ease: [0.16, 1, 0.3, 1] }}
        className="fixed inset-x-0 top-0 z-50 pt-3 md:pt-5"
      >
        <nav
          aria-label="Main"
          className={[
            'container-page flex h-16 items-center justify-between rounded-2xl',
            'transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]',
            scrolled
              ? 'glass-strong !max-w-[1180px] shadow-[0_20px_60px_-30px_rgba(0,0,0,0.95)]'
              : 'border border-transparent bg-transparent',
          ].join(' ')}
        >
          {/* Logo */}
          <a
            href="#home"
            className="group flex items-center gap-3"
            aria-label={`${site.name} — home`}
          >
            <span
              className="relative grid h-9 w-9 place-items-center rounded-xl
                         bg-[linear-gradient(135deg,#3B82F6,#8B5CF6)]
                         text-sm font-bold text-white shadow-[0_8px_24px_-8px_rgba(99,102,241,0.9)]
                         transition-transform duration-300 group-hover:rotate-[-8deg] group-hover:scale-110"
            >
              {site.initials}
            </span>
            <span className="hidden text-[0.95rem] font-semibold tracking-tight sm:block">
              {site.name}
            </span>
          </a>

          {/* Desktop links */}
          <ul className="hidden items-center gap-1 lg:flex">
            {navLinks.map((link) => {
              const isActive = active === link.id;
              return (
                <li key={link.id}>
                  <a
                    href={`#${link.id}`}
                    aria-current={isActive ? 'page' : undefined}
                    className={`relative block rounded-full px-4 py-2 text-sm transition-colors duration-300 ${
                      isActive ? 'text-white' : 'text-muted hover:text-white'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="nav-pill"
                        transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                        className="absolute inset-0 -z-10 rounded-full border border-white/10 bg-white/[0.08]"
                      />
                    )}
                    {link.label}
                  </a>
                </li>
              );
            })}
          </ul>

          <div className="flex items-center gap-3">
            <MagneticButton
              href="#contact"
              size="sm"
              className="hidden sm:inline-flex"
              icon={<Icon name="arrowUpRight" className="h-4 w-4" />}
            >
              Hire Me
            </MagneticButton>

            {/* Mobile trigger */}
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? 'Close menu' : 'Open menu'}
              className="glass grid h-10 w-10 place-items-center rounded-xl text-white
                         transition-colors hover:bg-white/10 lg:hidden"
            >
              <Icon name={open ? 'close' : 'menu'} className="h-5 w-5" />
            </button>
          </div>
        </nav>
      </motion.header>

      {/* Mobile drawer */}
      <AnimatePresence>
        {open && (
          <motion.div
            key="mobile-menu"
            id="mobile-menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-40 lg:hidden"
          >
            <button
              type="button"
              aria-label="Close menu"
              onClick={() => setOpen(false)}
              className="absolute inset-0 h-full w-full cursor-default bg-ink/80 backdrop-blur-md"
            />

            <motion.ul
              initial={{ y: -16, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -12, opacity: 0 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="glass-strong relative mx-5 mt-24 flex flex-col gap-1 rounded-3xl p-4"
            >
              {navLinks.map((link, i) => (
                <motion.li
                  key={link.id}
                  initial={{ opacity: 0, x: -18 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.06 * i + 0.08, duration: 0.5 }}
                >
                  <a
                    href={`#${link.id}`}
                    onClick={() => setOpen(false)}
                    className={`flex items-center justify-between rounded-2xl px-5 py-4 text-lg
                                transition-colors ${
                                  active === link.id
                                    ? 'bg-white/[0.07] text-white'
                                    : 'text-muted hover:bg-white/5 hover:text-white'
                                }`}
                  >
                    {link.label}
                    <Icon name="arrowUpRight" className="h-4 w-4 opacity-50" />
                  </a>
                </motion.li>
              ))}
            </motion.ul>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
