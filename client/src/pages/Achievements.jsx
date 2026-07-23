import SectionHeading from '../components/ui/SectionHeading.jsx';
import GlassCard from '../components/ui/GlassCard.jsx';
import { achievements } from '../data/portfolioData.js';

const Achievements = () => (
  <div className="mx-auto flex max-w-5xl flex-col gap-10">
    <SectionHeading
      eyebrow="Achievements"
      title="Milestones from product launches to impact-focused wins"
      description="Awards, featured publications, and success metrics across design systems and client deliveries."
    />
    <div className="grid gap-6 sm:grid-cols-2">
      {achievements.map((item) => (
        <GlassCard key={item.title} className="p-6">
          <h3 className="text-xl font-semibold text-white">{item.title}</h3>
          <p className="mt-3 text-slate-300">{item.description}</p>
          <p className="mt-4 text-sm text-slate-400">{item.date}</p>
        </GlassCard>
      ))}
    </div>
  </div>
);

export default Achievements;
