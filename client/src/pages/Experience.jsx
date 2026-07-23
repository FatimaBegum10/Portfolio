import SectionHeading from '../components/ui/SectionHeading.jsx';
import ExperienceTimeline from '../components/sections/ExperienceTimeline.jsx';
import { experience } from '../data/portfolioData.js';

const Experience = () => (
  <div className="mx-auto flex max-w-6xl flex-col gap-10">
    <SectionHeading
      eyebrow="Experience"
      title="A track record of building polished, functional products"
      description="Selected roles that blend design, engineering, and motion systems for digital brands."
    />
    <ExperienceTimeline items={experience} />
  </div>
);

export default Experience;
