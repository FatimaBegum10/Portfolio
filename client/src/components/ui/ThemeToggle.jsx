const ThemeToggle = ({ theme, setTheme }) => {
  const next = theme === 'dark' ? 'light' : 'dark';

  return (
    <button
      type="button"
      onClick={() => setTheme(next)}
      className="group inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white transition hover:border-accent"
      aria-label="Toggle theme"
    >
      <span className="sr-only">Toggle theme</span>
      <span className="block h-5 w-5 rounded-full bg-white transition duration-200 group-hover:scale-110" />
    </button>
  );
};

export default ThemeToggle;
