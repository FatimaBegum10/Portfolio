import { useEffect } from 'react';
import { useThemeStore } from '../stores/themeStore.js';
import Navbar from '../components/sections/Navbar.jsx';
import Footer from '../components/sections/Footer.jsx';
import AnimatedCursor from '../components/ui/AnimatedCursor.jsx';
import useLenisScroll from '../hooks/useLenisScroll.js';

const MainLayout = ({ children }) => {
  const { theme, setTheme } = useThemeStore();

  useLenisScroll();

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem('portfolio-theme', theme);
  }, [theme]);

  return (
    <div className="min-h-screen overflow-hidden bg-surface-900 text-white">
      <AnimatedCursor />
      <Navbar />
      <main className="relative isolate overflow-hidden px-6 py-6 xl:px-10">
        {children}
      </main>
      <Footer />
    </div>
  );
};

export default MainLayout;
