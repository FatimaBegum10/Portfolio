import { motion } from 'framer-motion';

const ExperienceTimeline = ({ items }) => (
  <div className="space-y-8">
    {items.map((item) => (
      <motion.article key={item.title} initial={{ opacity: 0, x: -16 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.55 }} className="rounded-[28px] border border-white/10 bg-surface-soft p-6 shadow-soft">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h3 className="text-xl font-semibold text-white">{item.title}</h3>
            <p className="text-sm text-slate-400">{item.company}</p>
          </div>
          <span className="rounded-full bg-white/10 px-3 py-1 text-xs uppercase tracking-[0.25em] text-slate-300">{item.dates}</span>
        </div>
        <p className="mt-4 text-slate-300">{item.summary || item.description}</p>
        {item.bullets && (
          <ul className="mt-4 space-y-2 text-slate-400">
            {item.bullets.map((bullet) => (
              <li key={bullet}>• {bullet}</li>
            ))}
          </ul>
        )}
      </motion.article>
    ))}
  </div>
);

export default ExperienceTimeline;
