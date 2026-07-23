import { Link, NavLink } from 'react-router-dom';
import { useThemeStore } from '../../stores/themeStore.js';
import ThemeToggle from '../ui/ThemeToggle.jsx';
import { motion } from 'framer-motion';

const links = [
  { path: '/', label: 'Home' },
  { path: '/about', label: 'About' },
  { path: '/experience', label: 'Experience' },
  { path: '/skills', label: 'Skills' },
  { path: '/projects', label: 'Projects' },
  { path: '/contact', label: 'Contact' }
];

const Navbar = () => {
  const { setTheme, theme } = useThemeStore();

  return (
    <motion.header className="sticky top-0 z-50 mb-8 border-b border-white/10 bg-surface/80 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-6 py-4 xl:px-10">
        <Link to="/" className="text-lg font-semibold tracking-[-0.03em] text-white">
          Midwave Studio
        </Link>

        <nav className="hidden items-center gap-6 md:flex">
          {links.map((item) => (
            <NavLink key={item.path} to={item.path} className={({ isActive }) => `text-sm font-medium transition ${isActive ? 'text-white' : 'text-slate-300 hover:text-white'}`}>
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <ThemeToggle theme={theme} setTheme={setTheme} />
          <Link to="/resume" className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-white transition hover:bg-white/10">
            Resume
          </Link>
        </div>
      </div>
    </motion.header>
  );
};

export default Navbar;
