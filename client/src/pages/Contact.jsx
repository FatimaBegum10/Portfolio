import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { toast } from 'react-hot-toast';
import SectionHeading from '../components/ui/SectionHeading.jsx';
import Button from '../components/ui/Button.jsx';

const Contact = () => {
  const [submitting, setSubmitting] = useState(false);
  const { register, handleSubmit, reset } = useForm();

  const onSubmit = async (values) => {
    setSubmitting(true);

    try {
      const response = await fetch('/api/v1/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(values),
      });

      if (!response.ok) throw new Error('Submission failed');
      toast.success('Message delivered successfully');
      reset();
    } catch (error) {
      toast.error('Unable to send your message. Please try again later.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="mx-auto flex max-w-5xl flex-col gap-10">
      <SectionHeading
        eyebrow="Contact"
        title="Start a new product conversation or collaborate on a refined build"
        description="Use the form below to connect about projects, roles, or collaboration opportunities."
      />
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="grid gap-6 rounded-3xl border border-slate-800/60 bg-slate-950/80 p-8 shadow-glow"
      >
        <div className="grid gap-4 sm:grid-cols-2">
          <label className="space-y-2 text-sm text-slate-300">
            <span>Name</span>
            <input
              type="text"
              {...register('name', { required: true })}
              className="w-full rounded-2xl border border-slate-800 bg-slate-900/70 px-4 py-3 text-sm text-slate-100 outline-none transition focus:border-cyan-400 focus:ring-2 focus:ring-cyan-500/20"
              placeholder="Your name"
            />
          </label>

          <label className="space-y-2 text-sm text-slate-300">
            <span>Email</span>
            <input
              type="email"
              {...register('email', { required: true })}
              className="w-full rounded-2xl border border-slate-800 bg-slate-900/70 px-4 py-3 text-sm text-slate-100 outline-none transition focus:border-cyan-400 focus:ring-2 focus:ring-cyan-500/20"
              placeholder="you@example.com"
            />
          </label>
        </div>

        <label className="space-y-2 text-sm text-slate-300">
          <span>Message</span>
          <textarea
            rows="6"
            {...register('message', { required: true })}
            className="w-full rounded-3xl border border-slate-800 bg-slate-900/70 px-4 py-4 text-sm text-slate-100 outline-none transition focus:border-cyan-400 focus:ring-2 focus:ring-cyan-500/20"
            placeholder="Tell me about your project."
          />
        </label>

        <Button type="submit" disabled={submitting} className="mx-auto w-full sm:w-auto">
          {submitting ? 'Sending...' : 'Send Message'}
        </Button>
      </form>
    </div>
  );
};

export default Contact;
