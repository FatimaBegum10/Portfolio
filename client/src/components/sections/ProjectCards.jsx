import { motion } from 'framer-motion';
import GlassCard from '../ui/GlassCard.jsx';

const ProjectCards = ({ projects }) => (
  <div className="grid gap-6 xl:grid-cols-2">
    {projects.map((project) => (
      <GlassCard key={project.title} className="overflow-hidden p-0">
        <motion.div whileHover={{ y: -4 }} transition={{ duration: 0.25 }} className="p-8">
          <div className="rounded-[24px] bg-white/5 p-5">
            <p className="text-sm uppercase tracking-[0.35em] text-accent">{project.category}</p>
            <h3 className="mt-4 text-2xl font-semibold text-white">{project.title}</h3>
            <p className="mt-4 text-slate-300">{project.summary}</p>
            <div className="mt-6 flex flex-wrap gap-3 text-sm text-slate-400">
              {project.tags.map((tag) => (
                <span key={tag} className="rounded-full bg-white/5 px-3 py-2">{tag}</span>
              ))}
            </div>
          </div>
        </motion.div>
      </GlassCard>
    ))}
  </div>
);

export default ProjectCards;
