import { motion } from 'framer-motion';
import GlassCard from '../ui/GlassCard.jsx';

const BlogCards = ({ posts }) => (
  <div className="grid gap-6 xl:grid-cols-2">
    {posts.map((post) => (
      <GlassCard key={post.title} className="p-8">
        <motion.div whileHover={{ y: -3 }} transition={{ duration: 0.2 }}>
          <p className="text-sm uppercase tracking-[0.35em] text-accent">Article</p>
          <h3 className="mt-4 text-2xl font-semibold text-white">{post.title}</h3>
          <p className="mt-4 text-slate-300">{post.excerpt}</p>
        </motion.div>
      </GlassCard>
    ))}
  </div>
);

export default BlogCards;
