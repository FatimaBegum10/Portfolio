import { Link } from 'react-router-dom';

const Footer = () => (
  <footer className="border-t border-white/10 bg-surface/80 px-6 py-6 text-sm text-slate-400 backdrop-blur-xl xl:px-10">
    <div className="mx-auto flex max-w-7xl flex-col gap-6 md:flex-row md:items-center md:justify-between">
      <p>© 2026 Midwave Studio. Crafted for digital experiences.</p>
      <div className="flex flex-wrap gap-4 text-slate-300">
        <Link to="/projects">Projects</Link>
        <Link to="/blogs">Blog</Link>
        <Link to="/contact">Contact</Link>
      </div>
    </div>
  </footer>
);

export default Footer;
