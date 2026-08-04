import { motion, useReducedMotion } from 'framer-motion';
import Icon from '../ui/Icon';

/** Tech icons that ride the outer orbit */
const orbit = [
  { icon: 'react', angle: 0, color: '#61DAFB' },
  { icon: 'typescript', angle: 72, color: '#3178C6' },
  { icon: 'tailwind', angle: 144, color: '#38BDF8' },
  { icon: 'redux', angle: 216, color: '#A78BFA' },
  { icon: 'javascript', angle: 288, color: '#F7DF1E' },
];

/**
 * Animated profile illustration: a glowing glass orb with an abstract
 * developer avatar, wrapped in counter-rotating orbits of tech icons.
 */
export default function ProfileOrb() {
  const reduced = useReducedMotion();
  const radius = 47; // % of the container — keeps the orbit responsive

  return (
    <div className="relative aspect-square w-full">
      {/* ambient glow */}
      <div
        aria-hidden="true"
        className="absolute inset-[6%] rounded-full bg-[radial-gradient(circle_closest-side,rgba(99,102,241,0.5),transparent_100%)]"
      />

      {/* conic sweep ring */}
      <motion.div
        aria-hidden="true"
        animate={reduced ? {} : { rotate: 360 }}
        transition={{ duration: 22, repeat: Infinity, ease: 'linear' }}
        className="absolute inset-[6%] rounded-full opacity-70
                   [mask-image:radial-gradient(circle,transparent_68%,#000_69%)]
                   bg-[conic-gradient(from_0deg,transparent_0deg,#3B82F6_90deg,#8B5CF6_180deg,transparent_280deg)]"
      />

      {/* dashed static ring */}
      <div
        aria-hidden="true"
        className="absolute inset-[6%] rounded-full border border-dashed border-white/10"
      />

      {/* orbit track with icons */}
      <motion.div
        animate={reduced ? {} : { rotate: 360 }}
        transition={{ duration: 34, repeat: Infinity, ease: 'linear' }}
        className="absolute inset-0"
      >
        {orbit.map((item) => {
          const rad = (item.angle * Math.PI) / 180;
          const left = 50 + radius * Math.cos(rad);
          const top = 50 + radius * Math.sin(rad);

          return (
            <motion.span
              key={item.icon}
              // counter-rotate so the glyphs stay upright
              animate={reduced ? {} : { rotate: -360 }}
              transition={{ duration: 34, repeat: Infinity, ease: 'linear' }}
              style={{
                left: `${left}%`,
                top: `${top}%`,
                color: item.color,
                boxShadow: `0 8px 30px -10px ${item.color}90`,
              }}
              className="glass absolute grid h-11 w-11 -translate-x-1/2 -translate-y-1/2
                         place-items-center rounded-2xl md:h-12 md:w-12"
            >
              <Icon name={item.icon} className="h-5 w-5 md:h-[1.4rem] md:w-[1.4rem]" />
            </motion.span>
          );
        })}
      </motion.div>

      {/* inner orb */}
      <motion.div
        animate={reduced ? {} : { y: [0, -12, 0] }}
        transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
        className="glass absolute inset-[19%] grid place-items-center overflow-hidden rounded-full
                   shadow-[inset_0_1px_0_rgba(255,255,255,0.25),0_40px_90px_-30px_rgba(59,130,246,0.7)]"
      >
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(59,130,246,0.35),transparent_60%),radial-gradient(circle_at_75%_80%,rgba(139,92,246,0.35),transparent_60%)]" />

        {/* abstract avatar */}
        <svg
          viewBox="0 0 200 200"
          role="img"
          aria-label="Illustration of the developer"
          className="relative h-[72%] w-[72%] drop-shadow-[0_10px_30px_rgba(0,0,0,0.5)]"
        >
          <defs>
            <linearGradient id="orb-a" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#60A5FA" />
              <stop offset="100%" stopColor="#A78BFA" />
            </linearGradient>
            <linearGradient id="orb-b" x1="0" y1="1" x2="1" y2="0">
              <stop offset="0%" stopColor="#8B5CF6" />
              <stop offset="100%" stopColor="#38BDF8" />
            </linearGradient>
          </defs>

          {/* shoulders */}
          <path
            d="M32 178c0-34 30-56 68-56s68 22 68 56z"
            fill="url(#orb-b)"
            opacity="0.9"
          />
          {/* head */}
          <circle cx="100" cy="76" r="38" fill="url(#orb-a)" />
          {/* headset / visor accent */}
          <path
            d="M60 74a40 40 0 0 1 80 0"
            fill="none"
            stroke="#0B1120"
            strokeOpacity="0.45"
            strokeWidth="7"
            strokeLinecap="round"
          />
          {/* code glyph on the chest */}
          <g
            stroke="#09090B"
            strokeOpacity="0.55"
            strokeWidth="6"
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
          >
            <path d="M86 148l-12 12 12 12" />
            <path d="M114 148l12 12-12 12" />
          </g>
        </svg>
      </motion.div>

      {/* floating info chips */}
      <FloatingChip
        className="-top-1 left-0 md:-left-4"
        delay={0}
        label="6+ yrs"
        sub="experience"
        icon="award"
      />
      <FloatingChip
        className="right-0 bottom-10 md:-right-6"
        delay={1.2}
        label="68+"
        sub="projects shipped"
        icon="trending"
      />
      <FloatingChip
        className="bottom-0 left-2 md:left-0"
        delay={2.1}
        label="98"
        sub="avg. Lighthouse"
        icon="zap"
      />
    </div>
  );
}

function FloatingChip({ className = '', delay = 0, label, sub, icon }) {
  const reduced = useReducedMotion();

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.8, delay: 0.9 + delay * 0.25, ease: [0.16, 1, 0.3, 1] }}
      className={`absolute z-10 ${className}`}
    >
      <motion.div
        animate={reduced ? {} : { y: [0, -10, 0] }}
        transition={{
          duration: 5.5 + delay,
          repeat: Infinity,
          ease: 'easeInOut',
          delay,
        }}
        className="glass flex items-center gap-3 rounded-2xl px-3.5 py-2.5 shadow-[0_18px_40px_-24px_rgba(0,0,0,0.95)]"
      >
        <span className="grid h-8 w-8 place-items-center rounded-xl bg-gradient-to-br from-accent/25 to-accent-2/25 text-accent">
          <Icon name={icon} className="h-4 w-4" />
        </span>
        <span className="leading-tight">
          <span className="block text-sm font-semibold">{label}</span>
          <span className="block text-[0.7rem] text-muted">{sub}</span>
        </span>
      </motion.div>
    </motion.div>
  );
}
