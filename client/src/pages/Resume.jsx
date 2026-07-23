import { Link } from 'react-router-dom';
import SectionHeading from '../components/ui/SectionHeading.jsx';
import GlassCard from '../components/ui/GlassCard.jsx';
import Button from '../components/ui/Button.jsx';
import { experience, education, certifications, achievements } from '../data/portfolioData.js';

const Resume = () => (
  <div className="mx-auto flex max-w-6xl flex-col gap-10">
    <SectionHeading
      eyebrow="Resume"
      title="A concise view of technical experience and product delivery"
      description="Explore the key achievements, roles, and credentials that back every portfolio build."
    />

    <div className="grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
      <GlassCard className="p-8">
        <h3 className="text-xl font-semibold text-white">Professional experience</h3>
        <div className="mt-6 space-y-6">
          {experience.map((item) => (
            <div key={item.title} className="space-y-2 rounded-3xl border border-white/10 bg-surface-soft p-6">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h4 className="text-lg font-semibold text-white">{item.title}</h4>
                  <p className="text-sm text-slate-400">{item.company}</p>
                </div>
                <span className="rounded-full bg-white/10 px-3 py-1 text-xs uppercase tracking-[0.25em] text-slate-300">{item.dates}</span>
              </div>
              <ul className="space-y-2 text-slate-300 list-disc pl-5">
                {item.bullets?.map((bullet) => (
                  <li key={bullet}>{bullet}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </GlassCard>

      <div className="space-y-6">
        <GlassCard className="p-8">
          <h3 className="text-xl font-semibold text-white">Education</h3>
          {education.map((item) => (
            <div key={item.title} className="mt-5 rounded-3xl border border-white/10 bg-surface-soft p-6">
              <h4 className="text-lg font-semibold text-white">{item.title}</h4>
              <p className="mt-2 text-slate-400">{item.institution}</p>
              <p className="mt-3 text-sm text-slate-300">{item.description}</p>
              <p className="mt-4 text-sm text-slate-500">{item.dates}</p>
            </div>
          ))}
        </GlassCard>

        <GlassCard className="p-8">
          <h3 className="text-xl font-semibold text-white">Credentials</h3>
          <div className="mt-6 space-y-4">
            {certifications.map((cert) => (
              <div key={cert.title} className="rounded-3xl border border-white/10 bg-surface-soft p-5">
                <p className="text-sm uppercase tracking-[0.35em] text-slate-400">{cert.issuer}</p>
                <h4 className="mt-2 text-lg font-semibold text-white">{cert.title}</h4>
                <p className="mt-2 text-sm text-slate-300">{cert.date}</p>
              </div>
            ))}
          </div>
        </GlassCard>
      </div>
    </div>

    <GlassCard className="p-8">
      <div className="grid gap-6 lg:grid-cols-[1.3fr_0.7fr]">
        <div>
          <h3 className="text-xl font-semibold text-white">Highlights</h3>
          <p className="mt-4 text-slate-300">Summary of strong delivery outcomes, team impact, and measurable results.</p>
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            {achievements.map((item) => (
              <div key={item.title} className="rounded-3xl border border-white/10 bg-surface-soft p-5">
                <p className="text-base font-semibold text-white">{item.title}</p>
                <p className="mt-2 text-sm text-slate-400">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
        <div className="rounded-3xl border border-white/10 bg-surface-soft p-8 text-center">
          <p className="text-sm uppercase tracking-[0.35em] text-slate-400">Download resume</p>
          <p className="mt-4 text-3xl font-semibold text-white">PDF ready</p>
          <p className="mt-4 text-slate-300">Use the link below to download a print-ready copy of my resume.</p>
          <div className="mt-8">
            <Button variant="primary" as={Link} to="/resume.pdf">
              Download PDF
            </Button>
          </div>
        </div>
      </div>
    </GlassCard>
  </div>
);

export default Resume;
