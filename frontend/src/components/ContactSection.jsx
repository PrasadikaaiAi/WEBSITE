import React, { useState } from 'react';
import {
  Send,
  ShieldCheck,
} from 'lucide-react';
import { toast } from 'sonner';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';

export const ContactSection = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.name || !formData.email || !formData.message) {
      toast.error('Please fill in all required fields');
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      toast.error('Please enter a valid email address');
      return;
    }

    setIsSubmitting(true);

    try {
      await fetch('https://script.google.com/macros/s/AKfycbzdB42_VBHOf20xkBdgp1EMr9dHXZt-mVRSqYh8DIudtLFTDSfuCUMdOKATawGrFjmyCw/exec', {
        method: 'POST',
        mode: 'no-cors',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          type: 'contact',
          ...formData,
        }),
      });

      toast.success('Thank you! Your message has been sent successfully. We\'ll get back to you soon.');
      setFormData({
        name: '',
        email: '',
        company: '',
        message: '',
      });
    } catch (error) {
      console.error('Form submission error:', error);
      toast.error('Sorry, there was an error submitting your message. Please try again or email us directly.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="relative overflow-hidden bg-slate-950 pb-24 pt-32 lg:pb-32 lg:pt-40">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(20,184,166,0.18),transparent_28%),radial-gradient(circle_at_80%_30%,rgba(14,165,233,0.12),transparent_28%),linear-gradient(180deg,rgba(2,6,23,0.42),#020617_86%)]" />

      <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-8">
        <div className="max-w-4xl">
          <div className="contact-intro">
            <h1 className="font-changa-one max-w-4xl text-5xl text-white md:text-6xl lg:text-7xl">
              Start a project{' '}
              <span className="bg-gradient-to-r from-teal-300 via-cyan-200 to-teal-300 bg-clip-text text-transparent">
                signal
              </span>
            </h1>

            <p className="mt-7 max-w-2xl text-lg font-light leading-relaxed text-gray-200 md:text-xl">
              Tell us what you want to build, automate, or launch. We will help shape it into a practical AI product, smart workflow, or high-performing website.
            </p>

          </div>
        </div>

        <div className="mt-14 grid gap-8 lg:grid-cols-[0.88fr_1.12fr]">
          <div className="contact-form-enter relative overflow-hidden rounded-lg border border-teal-200/40 bg-slate-900/55 p-6 shadow-[0_0_30px_rgba(94,234,212,0.28),0_0_86px_rgba(20,184,166,0.22),0_0_130px_rgba(14,165,233,0.14),0_28px_70px_rgba(0,0,0,0.42)] backdrop-blur-2xl md:p-8 lg:order-2 lg:p-10">
            <div
              className="pointer-events-none absolute -inset-8 bg-[radial-gradient(ellipse_at_center,rgba(94,234,212,0.18),rgba(14,165,233,0.1)_42%,transparent_72%)] blur-2xl"
              aria-hidden="true"
            />
            <div
              className="pointer-events-none absolute -inset-px rounded-lg ring-1 ring-inset ring-teal-100/35 shadow-[inset_0_0_42px_rgba(94,234,212,0.14),0_0_34px_rgba(94,234,212,0.2)]"
              aria-hidden="true"
            />
            <div className="absolute right-0 top-0 h-40 w-40 rounded-bl-full border-b border-l border-teal-200/10 bg-teal-300/5" />
            <div className="relative z-10 mb-8 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
              <div>
                <p className="text-sm font-light uppercase tracking-[0.28em] text-teal-100/65">Project brief</p>
                <h2 className="mt-3 text-3xl font-light text-white md:text-4xl">Send the signal</h2>
              </div>
              <div className="inline-flex w-fit items-center gap-2 rounded-full border border-teal-300/20 bg-slate-950/45 px-4 py-2 text-sm font-light text-teal-100">
                <ShieldCheck className="h-4 w-4" />
                Private by default
              </div>
            </div>

            <form onSubmit={handleSubmit} className="relative z-10 space-y-6">
              <div className="contact-field-enter grid gap-5 md:grid-cols-2">
                <div>
                  <label htmlFor="name" className="mb-2 block text-sm font-light text-gray-300">
                    Name *
                  </label>
                  <Input
                    id="name"
                    name="name"
                    type="text"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Your full name"
                    className="h-12 rounded-lg border-teal-300/15 bg-slate-950/55 text-white placeholder:text-gray-500 focus:border-teal-300"
                    required
                  />
                </div>

                <div>
                  <label htmlFor="email" className="mb-2 block text-sm font-light text-gray-300">
                    Email *
                  </label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="you@example.com"
                    className="h-12 rounded-lg border-teal-300/15 bg-slate-950/55 text-white placeholder:text-gray-500 focus:border-teal-300"
                    required
                  />
                </div>
              </div>

              <div className="contact-field-enter">
                <label htmlFor="company" className="mb-2 block text-sm font-light text-gray-300">
                  Company
                </label>
                <Input
                  id="company"
                  name="company"
                  type="text"
                  value={formData.company}
                  onChange={handleChange}
                  placeholder="Company or project name"
                  className="h-12 rounded-lg border-teal-300/15 bg-slate-950/55 text-white placeholder:text-gray-500 focus:border-teal-300"
                />
              </div>

              <div className="contact-field-enter">
                <label htmlFor="message" className="mb-2 block text-sm font-light text-gray-300">
                  Message *
                </label>
                <Textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Tell us what you want to build, improve, or automate..."
                  rows={6}
                  className="resize-none rounded-lg border-teal-300/15 bg-slate-950/55 text-white placeholder:text-gray-500 focus:border-teal-300"
                  required
                />
              </div>

              <Button
                type="submit"
                disabled={isSubmitting}
                className="contact-field-enter group w-full rounded-lg bg-gradient-to-r from-teal-500 to-cyan-600 py-6 text-base font-normal text-white transition-all duration-300 hover:-translate-y-1 hover:from-teal-400 hover:to-cyan-500 hover:shadow-2xl hover:shadow-cyan-500/25 disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:translate-y-0"
              >
                {isSubmitting ? 'Sending...' : 'Send Message'}
                <Send className="ml-2 h-5 w-5 transition-transform duration-300 group-hover:translate-x-1" />
              </Button>
            </form>
          </div>

          <div className="contact-visual-enter relative mx-auto w-full max-w-md lg:max-w-none">
            <div
              className="pointer-events-none absolute -inset-7 rounded-2xl bg-[linear-gradient(135deg,rgba(94,234,212,0.24),rgba(14,165,233,0.14),rgba(15,23,42,0.2))] blur-2xl"
              aria-hidden="true"
            />
            <div
              className="pointer-events-none absolute inset-x-8 -bottom-8 h-16 rounded-full bg-cyan-300/28 blur-3xl"
              aria-hidden="true"
            />
            <div className="relative overflow-hidden rounded-lg border border-teal-200/50 bg-slate-950 shadow-[0_0_34px_rgba(94,234,212,0.45),0_0_92px_rgba(20,184,166,0.34),0_0_150px_rgba(14,165,233,0.22),0_28px_70px_rgba(0,0,0,0.48)]">
              <div
                className="pointer-events-none absolute -inset-8 bg-[radial-gradient(ellipse_at_center,rgba(94,234,212,0.34),rgba(14,165,233,0.18)_42%,transparent_72%)] blur-2xl"
                aria-hidden="true"
              />
              <div
                className="pointer-events-none absolute -inset-px z-10 rounded-lg ring-1 ring-inset ring-teal-100/45 shadow-[inset_0_0_44px_rgba(94,234,212,0.24),0_0_38px_rgba(94,234,212,0.28)]"
                aria-hidden="true"
              />
              <video
                className="aspect-[9/16] h-full w-full object-cover"
                src="/videos/contact-logo-motion.mp4"
                autoPlay
                loop
                muted
                playsInline
                preload="auto"
                aria-label="PRASADIKA AI logo animation"
              />
              <div
                className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_28%,rgba(20,184,166,0.14),transparent_34%),linear-gradient(180deg,rgba(2,6,23,0.2),rgba(2,6,23,0.48)),linear-gradient(90deg,rgba(2,6,23,0.28),transparent_36%,transparent_64%,rgba(2,6,23,0.3))] mix-blend-multiply"
                aria-hidden="true"
              />
              <div
                className="pointer-events-none absolute inset-0 bg-[linear-gradient(115deg,rgba(255,255,255,0.08),transparent_32%,rgba(94,234,212,0.07)_52%,transparent_72%)]"
                aria-hidden="true"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
