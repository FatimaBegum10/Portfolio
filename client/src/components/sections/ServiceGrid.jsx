import { motion } from 'framer-motion';
import GlassCard from '../ui/GlassCard.jsx';

const ServiceGrid = ({ services }) => (
  <div className="grid gap-6 xl:grid-cols-3">
    {services.map((service) => (
      <GlassCard key={service.title} className="overflow-hidden p-0">
        <motion.div whileHover={{ y: -4 }} transition={{ duration: 0.25 }} className="p-8">
          <div className="rounded-3xl bg-white/5 p-4 text-accent">•</div>
          <h3 className="mt-6 text-2xl font-semibold text-white">{service.title}</h3>
          <p className="mt-4 text-slate-300">{service.description}</p>
        </motion.div>
      </GlassCard>
    ))}
  </div>
);

export default ServiceGrid;
