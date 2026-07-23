const SectionHeading = ({ eyebrow, title, description }) => (
  <div className="space-y-4">
    {eyebrow && <p className="text-sm uppercase tracking-[0.35em] text-accent/80">{eyebrow}</p>}
    <h2 className="text-4xl font-display font-semibold tracking-[-0.04em] text-white sm:text-5xl">{title}</h2>
    {description && <p className="max-w-3xl text-base text-slate-300">{description}</p>}
  </div>
);

export default SectionHeading;
