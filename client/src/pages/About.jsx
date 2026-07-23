import SectionHeading from '../components/ui/SectionHeading.jsx';
import GlassCard from '../components/ui/GlassCard.jsx';

const About = () => (
  <div className="mx-auto flex max-w-6xl flex-col gap-10">
    <section className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
      <div className="space-y-6">
        <SectionHeading
          eyebrow="About"
          title="Design systems, digital products, and motion interfaces that feel premium."
          description="I build portfolios and digital experiences for modern product teams with a focus on speed, scalability, and visual hierarchy."
        />
        <p className="text-base leading-8 text-slate-300">
          With a foundation in clean architecture and motion design, I help deliver websites that feel refined and speak with confidence.
        </p>
      </div>
      <GlassCard className="p-8">
        <div className="space-y-5">
          <p className="text-slate-300">I combine React, Tailwind, GSAP, Framer Motion, and modern backend APIs to craft portfolio experiences that stand out without being loud.</p>
          <ul className="space-y-3 text-sm text-slate-400">
            <li>• Design-led frontend with responsive performance</li>
            <li>• Clean backend API with MongoDB and secure mail delivery</li>
            <li>• Meaningful motion, accessible interactions, clear hierarchy</li>
          </ul>
        </div>
      </GlassCard>
    </section>
  </div>
);

export default About;
