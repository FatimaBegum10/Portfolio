import { motion } from 'framer-motion';
import GlassCard from '../ui/GlassCard.jsx';

const TestimonialCards = ({ testimonials }) => (
  <div className="grid gap-6 xl:grid-cols-2">
    {testimonials.map((item) => (
      <GlassCard key={item.author} className="p-8">
        <motion.div whileHover={{ scale: 1.01 }} transition={{ duration: 0.2 }}>
          <p className="text-lg leading-8 text-slate-200">“{item.quote}”</p>
          <div className="mt-6 border-t border-white/10 pt-5 text-sm text-slate-400">
            <p className="font-semibold text-white">{item.author}</p>
            <p>{item.role}</p>
          </div>
        </motion.div>
      </GlassCard>
    ))}
  </div>
);

export default TestimonialCards;
