import { motion } from 'framer-motion';

const SkillGrid = ({ skills }) => (
  <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
    {skills.map((skill) => (
      <motion.div key={skill.title} whileHover={{ y: -6 }} transition={{ duration: 0.25 }} className="rounded-[28px] border border-white/10 bg-surface-soft p-6 shadow-soft">
        <div className="flex items-center justify-between gap-4">
          <h3 className="text-lg font-semibold text-white">{skill.title}</h3>
          <span className="rounded-full bg-white/5 px-3 py-1 text-xs uppercase tracking-[0.28em] text-slate-300">{skill.level}</span>
        </div>
        <p className="mt-4 text-slate-400">{skill.category}</p>
      </motion.div>
    ))}
  </div>
);

export default SkillGrid;
