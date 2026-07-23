import { motion } from 'framer-motion';
import Button from '../ui/Button.jsx';

const HeroSection = () => (
  <section className="relative overflow-hidden rounded-[40px] border border-white/10 bg-white/5 p-8 shadow-glow backdrop-blur-2xl sm:p-10 lg:p-14">
    <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(102,178,255,0.28),_transparent_28%),radial-gradient(circle_at_bottom_right,_rgba(180,141,255,0.18),_transparent_24%)] opacity-80" />
    <div className="relative grid gap-8 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
      <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.65 }}>
        <p className="mb-5 text-sm uppercase tracking-[0.4em] text-accent">Design-led engineering</p>
        <h1 className="text-5xl font-display font-semibold tracking-[-0.06em] text-white sm:text-6xl">
          Build a portfolio that feels alive, premium, and fast.
        </h1>
        <p className="mt-6 max-w-2xl text-lg text-slate-300">
          Designer-first development for product teams, passionate founders, and cutting-edge experiences.
        </p>
        <div className="mt-10 flex flex-col gap-4 sm:flex-row">
          <Button>View work</Button>
          <Button variant="secondary">Download resume</Button>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, scale: 0.94 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className="group relative overflow-hidden rounded-[32px] border border-white/10 bg-surface-soft p-5 shadow-soft"
      >
        <div className="pointer-events-none absolute -left-20 top-12 h-64 w-64 rounded-full bg-accent/20 blur-3xl" />
        <div className="relative rounded-[28px] border border-white/10 bg-surface/90 p-6">
          <p className="mb-2 text-sm uppercase tracking-[0.35em] text-slate-400">Featured project</p>
          <h2 className="text-3xl font-semibold text-white">Aurora marketing platform</h2>
          <p className="mt-4 text-slate-300">A modular portfolio system built with motion, responsive performance, and polished interactions.</p>
          <div className="mt-6 flex flex-wrap gap-3 text-sm text-slate-400">
            <span className="rounded-full bg-white/5 px-3 py-2">React 19</span>
            <span className="rounded-full bg-white/5 px-3 py-2">TailwindCSS</span>
            <span className="rounded-full bg-white/5 px-3 py-2">GSAP</span>
          </div>
        </div>
      </motion.div>
    </div>
  </section>
);

export default HeroSection;
