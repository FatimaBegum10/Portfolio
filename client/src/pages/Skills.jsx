import SectionHeading from '../components/ui/SectionHeading.jsx';
import SkillGrid from '../components/sections/SkillGrid.jsx';
import { skills } from '../data/portfolioData.js';

const Skills = () => (
  <div className="mx-auto flex max-w-6xl flex-col gap-10">
    <SectionHeading
      eyebrow="Skills"
      title="Capabilities across frontend, motion, and backend systems"
      description="A curated set of technologies and design disciplines used to build modern digital experiences."
    />
    <SkillGrid skills={skills} />
  </div>
);

export default Skills;
