import SectionHeading from '../components/ui/SectionHeading.jsx';
import GlassCard from '../components/ui/GlassCard.jsx';
import { education } from '../data/portfolioData.js';

const Education = () => (
  <div className="mx-auto flex max-w-5xl flex-col gap-10">
    <SectionHeading
      eyebrow="Education"
      title="Formal training combined with practical delivery"
      description="Academic foundations and study achievements that support great engineering and design work."
    />
    <div className="grid gap-6">
      {education.map((item) => (
        <GlassCard key={item.title} className="p-8">
          <h3 className="text-2xl font-semibold text-white">{item.title}</h3>
          <p className="mt-2 text-sm uppercase tracking-[0.35em] text-slate-500">{item.institution}</p>
          <p className="mt-4 text-slate-300">{item.description}</p>
          <p className="mt-5 text-sm text-slate-400">{item.dates}</p>
        </GlassCard>
      ))}
    </div>
  </div>
);

export default Education;
