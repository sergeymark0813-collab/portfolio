import {
  SiBootstrap,
  SiCss,
  SiFigma,
  SiGit,
  SiHtml5,
  SiJavascript,
  SiReact,
  SiRedux,
  SiTailwindcss,
  SiTelegram,
  SiTypescript,
} from 'react-icons/si';
import {
  FiArrowRight,
  FiArrowUpRight,
  FiAward,
  FiBriefcase,
  FiCheck,
  FiCode,
  FiCpu,
  FiExternalLink,
  FiGithub,
  FiLayers,
  FiLinkedin,
  FiMail,
  FiMapPin,
  FiMenu,
  FiMonitor,
  FiSend,
  FiSmartphone,
  FiStar,
  FiTrendingUp,
  FiUsers,
  FiX,
  FiZap,
} from 'react-icons/fi';

/**
 * One registry for every icon in the app, so data files can reference
 * icons by string and components stay free of import noise.
 */
const registry = {
  // tech
  html: SiHtml5,
  css: SiCss,
  javascript: SiJavascript,
  react: SiReact,
  redux: SiRedux,
  typescript: SiTypescript,
  git: SiGit,
  bootstrap: SiBootstrap,
  tailwind: SiTailwindcss,
  responsive: FiSmartphone,
  figma: SiFigma,

  // social
  github: FiGithub,
  linkedin: FiLinkedin,
  telegram: SiTelegram,
  mail: FiMail,

  // ui
  arrowRight: FiArrowRight,
  arrowUpRight: FiArrowUpRight,
  external: FiExternalLink,
  send: FiSend,
  menu: FiMenu,
  close: FiX,
  check: FiCheck,
  star: FiStar,
  pin: FiMapPin,
  code: FiCode,
  devices: FiMonitor,
  layers: FiLayers,
  zap: FiZap,
  cpu: FiCpu,
  award: FiAward,
  briefcase: FiBriefcase,
  users: FiUsers,
  trending: FiTrendingUp,
};

/**
 * @param {{ name: keyof typeof registry, className?: string, size?: number }} props
 */
export default function Icon({ name, className = '', size, ...rest }) {
  const Glyph = registry[name];
  if (!Glyph) return null;
  return (
    <Glyph
      className={className}
      size={size}
      aria-hidden="true"
      focusable="false"
      {...rest}
    />
  );
}

export { registry as iconRegistry };
