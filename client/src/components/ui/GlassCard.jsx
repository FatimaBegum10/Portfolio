import { motion } from 'framer-motion';

const GlassCard = ({ children, className = '' }) => (
  <motion.div
    initial={{ opacity: 0, y: 24 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
    className={`rounded-[32px] border border-white/10 bg-white/5 backdrop-blur-2xl shadow-soft ${className}`}
  >
    {children}
  </motion.div>
);

export default GlassCard;
