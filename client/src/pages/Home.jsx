import HeroSection from '../components/sections/HeroSection.jsx';
import SectionHeading from '../components/ui/SectionHeading.jsx';
import GlassCard from '../components/ui/GlassCard.jsx';

const Home = () => (
  <div className="mx-auto flex max-w-7xl flex-col gap-12">
    <HeroSection />
    <section className="grid gap-8 lg:grid-cols-3">
      <GlassCard className="p-8">
        <SectionHeading title="Crafting memorable brand journeys" />
        <p className="mt-4 text-slate-300">Transform product narratives into premium digital experiences with motion-forward interfaces and polished storytelling.</p>
      </GlassCard>
      <GlassCard className="p-8">
        <SectionHeading title="High-performance frontend" />
        <p className="mt-4 text-slate-300">Optimized React architecture with lazy loading, code splitting, and hardware-accelerated animation.</p>
      </GlassCard>
      <GlassCard className="p-8">
        <SectionHeading title="End-to-end backend" />
        <p className="mt-4 text-slate-300">A scalable API layer with MongoDB, Express, and secure contact integration for real production readiness.</p>
      </GlassCard>
    </section>
  </div>
);

export default Home;
