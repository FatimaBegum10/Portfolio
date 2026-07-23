import SectionHeading from '../components/ui/SectionHeading.jsx';
import GlassCard from '../components/ui/GlassCard.jsx';
import { certifications } from '../data/portfolioData.js';

const Certifications = () => (
  <div className="mx-auto flex max-w-5xl flex-col gap-10">
    <SectionHeading
      eyebrow="Certifications"
      title="Verified skills in modern web tooling and full-stack delivery"
      description="Professional credentials that reinforce reliability across frontend, backend, and product ecosystems."
    />
    <div className="grid gap-6 sm:grid-cols-2">
      {certifications.map((item) => (
        <GlassCard key={item.title} className="p-6">
          <h3 className="text-xl font-semibold text-white">{item.title}</h3>
          <p className="mt-3 text-slate-300">{item.issuer}</p>
          <p className="mt-4 text-sm text-slate-400">{item.date}</p>
        </GlassCard>
      ))}
    </div>
  </div>
);

export default Certifications;
