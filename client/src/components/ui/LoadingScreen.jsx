import { motion } from 'framer-motion';

const LoadingScreen = ({ fullScreen }) => (
  <motion.div
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    exit={{ opacity: 0 }}
    className={`flex items-center justify-center ${fullScreen ? 'min-h-screen' : 'py-12'}`}
  >
    <div className="rounded-[30px] border border-white/10 bg-white/5 px-10 py-8 shadow-soft backdrop-blur-xl">
      <div className="h-12 w-12 animate-spin rounded-full border-2 border-white/20 border-t-accent"></div>
    </div>
  </motion.div>
);

export default LoadingScreen;
