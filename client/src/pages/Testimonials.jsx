import SectionHeading from '../components/ui/SectionHeading.jsx';
import TestimonialCards from '../components/sections/TestimonialCards.jsx';
import { testimonials } from '../data/portfolioData.js';

const Testimonials = () => (
  <div className="mx-auto flex max-w-6xl flex-col gap-10">
    <SectionHeading
      eyebrow="Testimonials"
      title="Feedback from collaborators, clients, and leadership"
      description="Stories that reflect strong communication, delivery dependability, and product empathy."
    />
    <TestimonialCards testimonials={testimonials} />
  </div>
);

export default Testimonials;
