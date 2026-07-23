import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import Button from '../components/ui/Button.jsx';

const NotFound = () => (
  <motion.section initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} className="flex min-h-[70vh] items-center justify-center px-6 py-20 text-center">
    <div className="max-w-3xl rounded-[36px] border border-white/10 bg-surface/80 p-12 shadow-soft backdrop-blur-2xl">
      <p className="text-sm uppercase tracking-[0.4em] text-accent">404 error</p>
      <h1 className="mt-6 text-5xl font-display font-semibold text-white sm:text-6xl">Page not found</h1>
      <p className="mt-6 text-base text-slate-300">The page you are looking for does not exist or has been moved. Let’s get you back to the studio.</p>
      <div className="mt-10 flex justify-center">
        <Button as={Link} to="/">Return home</Button>
      </div>
    </div>
  </motion.section>
);

export default NotFound;
