import SectionHeading from '../components/ui/SectionHeading.jsx';
import ProjectCards from '../components/sections/ProjectCards.jsx';
import { projects } from '../data/portfolioData.js';

const Projects = () => (
  <div className="mx-auto flex max-w-6xl flex-col gap-10">
    <SectionHeading
      eyebrow="Projects"
      title="Selected work with premium motion and interface polish"
      description="Case studies and experiences built for product launch, portfolio storytelling, and interaction clarity."
    />
    <ProjectCards projects={projects} />
  </div>
);

export default Projects;
