import SectionHeading from '../components/ui/SectionHeading.jsx';
import BlogCards from '../components/sections/BlogCards.jsx';
import { blogs } from '../data/portfolioData.js';

const Blogs = () => (
  <div className="mx-auto flex max-w-6xl flex-col gap-10">
    <SectionHeading
      eyebrow="Blogs"
      title="Thoughtful writing on motion, design, and frontend architecture"
      description="Technical insights and design ideas for building polished developer experiences."
    />
    <BlogCards posts={blogs} />
  </div>
);

export default Blogs;
