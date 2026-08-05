import { motion } from 'framer-motion';
import Icon from '../ui/Icon';
import { navLinks, site, socials } from '../../data/site';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative z-10 overflow-hidden border-t border-white/[0.07]">
      {/* soft glow along the top edge */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 left-1/2 h-80 w-[48rem] -translate-x-1/2
                   rounded-full bg-[radial-gradient(circle_closest-side,rgba(59,130,246,0.20),transparent_100%)]"
      />

      <div className="container-page relative py-14 md:py-16">
        <div className="flex flex-col gap-10 md:flex-row md:items-start md:justify-between">
          {/* brand */}
          <div className="max-w-sm">
            <a href="#home" className="group inline-flex items-center gap-3">
              <span
                className="grid h-9 w-9 place-items-center rounded-xl
                           bg-[linear-gradient(135deg,#3B82F6,#8B5CF6)] text-sm font-bold text-white
                           transition-transform duration-300 group-hover:rotate-[-8deg]"
              >
                {site.initials}
              </span>
              <span className="text-[0.95rem] font-semibold tracking-tight">
                {site.name}
              </span>
            </a>

            <p className="mt-5 text-sm leading-relaxed text-muted">
              {site.role} building fast, accessible interfaces with React and
              TypeScript. Open to freelance work worldwide.
            </p>
          </div>

          {/* sitemap */}
          <nav aria-label="Footer">
            <h2 className="text-xs font-medium tracking-[0.2em] text-muted uppercase">
              Navigate
            </h2>
            <ul className="mt-5 grid grid-cols-2 gap-x-10 gap-y-2.5">
              {navLinks.map((link) => (
                <li key={link.id}>
                  <a
                    href={`#${link.id}`}
                    className="text-sm text-muted transition-colors duration-300 hover:text-white"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* socials */}
          <div>
            <h2 className="text-xs font-medium tracking-[0.2em] text-muted uppercase">
              Elsewhere
            </h2>
            <ul className="mt-5 flex gap-3">
              {socials.map((item) => (
                <li key={item.id}>
                  <motion.a
                    href={item.href}
                    {...(item.id !== 'email'
                      ? { target: '_blank', rel: 'noopener noreferrer' }
                      : {})}
                    aria-label={item.label}
                    title={item.label}
                    whileHover={{ y: -4, scale: 1.08 }}
                    whileTap={{ scale: 0.94 }}
                    transition={{ type: 'spring', stiffness: 380, damping: 20 }}
                    className="glass grid h-11 w-11 place-items-center rounded-xl text-white/85
                               transition-colors duration-300 hover:text-white"
                  >
                    <Icon name={item.icon} className="h-[1.05rem] w-[1.05rem]" />
                  </motion.a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* bottom bar */}
        <div
          className="mt-12 flex flex-col-reverse items-center gap-4 border-t border-white/[0.07]
                     pt-8 text-xs text-muted sm:flex-row sm:justify-between"
        >
          <p>
            © {year} {site.name}. Designed &amp; built with React.
          </p>

          <a
            href="#home"
            className="group inline-flex items-center gap-2 transition-colors hover:text-white"
          >
            Back to top
            <span
              className="grid h-7 w-7 place-items-center rounded-full border border-white/10
                         transition-transform duration-300 group-hover:-translate-y-0.5"
            >
              <Icon name="arrowUpRight" className="h-3.5 w-3.5" />
            </span>
          </a>
        </div>
      </div>
    </footer>
  );
}
