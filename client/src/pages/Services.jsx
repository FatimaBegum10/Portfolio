import SectionHeading from '../components/ui/SectionHeading.jsx';
import ServiceGrid from '../components/sections/ServiceGrid.jsx';
import { services } from '../data/portfolioData.js';

const Services = () => (
  <div className="mx-auto flex max-w-6xl flex-col gap-10">
    <SectionHeading
      eyebrow="Services"
      title="End-to-end portfolio, product, and design systems support"
      description="What I bring to teams: interface refinement, motion-first interactions, backend reliability, and launch-ready engineering."
    />
    <ServiceGrid services={services} />
  </div>
);

export default Services;
