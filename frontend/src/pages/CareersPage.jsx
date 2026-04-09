import React from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import {
  Sparkles, Rocket, Brain, Lightbulb, Target, Zap,
  Users, BookOpen, Heart, Shield, ArrowRight, CheckCircle
} from 'lucide-react';
import { Button } from '../components/ui/button';

const CareersPage = () => {
  const whyUs = [
    {
      icon: Rocket,
      title: 'Work on Real AI Innovation',
      desc: 'At Prasadika AI, you will contribute to projects that go beyond theory. We focus on building practical, impactful AI solutions that can transform industries and everyday experiences.',
    },
    {
      icon: Brain,
      title: 'Research Meets Product',
      desc: 'We combine strong research thinking with real product execution. This gives you the opportunity to work on cutting-edge ideas while also helping bring them to life.',
    },
    {
      icon: Zap,
      title: 'Growth-Focused Environment',
      desc: 'We believe talented people grow faster when they are trusted with responsibility, encouraged to experiment, and supported in learning new skills.',
    },
    {
      icon: Lightbulb,
      title: 'Culture of Curiosity',
      desc: 'We value people who ask questions, challenge assumptions, and think differently. Innovation starts with curiosity, and we make space for that every day.',
    },
    {
      icon: Target,
      title: 'Build With Purpose',
      desc: 'Every line of code, every model, every design, and every idea should move toward creating something useful, responsible, and impactful.',
    },
  ];

  const roles = [
    'AI/ML Engineer', 'Graphic Designer Intern', 'AI Research Intern',
    'Software Developer', 'Backend Developer', 'Frontend Developer',
    'Product Designer', 'Data Scientist', 'Prompt Engineer',
    'Mobile App Developer', 'AI Product Intern',
  ];

  const qualities = [
    'Passionate about artificial intelligence and emerging technology',
    'Curious, creative, and driven to solve meaningful problems',
    'Eager to learn, grow, and take ownership',
    'Comfortable working in a fast-moving and evolving environment',
    'Strong collaborators with a builder mindset',
    'Interested in both innovation and execution',
  ];

  const values = [
    { icon: Sparkles, label: 'Innovation' },
    { icon: Target, label: 'Ownership' },
    { icon: BookOpen, label: 'Learning' },
    { icon: Users, label: 'Collaboration' },
    { icon: Shield, label: 'Integrity' },
    { icon: Brain, label: 'Long-term Thinking' },
    { icon: Heart, label: 'Responsible AI' },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-900/50 to-slate-950">
      <Navbar />

      {/* ── Hero ── */}
      <section className="relative py-24 lg:py-32 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-slate-950 via-slate-900/50 to-slate-950"></div>
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-teal-500/10 rounded-full blur-3xl"></div>

        <div className="relative z-10 max-w-4xl mx-auto px-6 lg:px-8 text-center">
          {/* Badge */}
          <div className="inline-flex items-center space-x-2 px-4 py-2 rounded-full bg-teal-500/15 border border-teal-500/30 backdrop-blur-sm mb-8">
            <Sparkles className="w-4 h-4 text-teal-400" />
            <span className="text-sm font-light text-teal-300">Join Our Team</span>
          </div>

          {/* Main heading */}
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-light text-white mb-4">
            Careers at{' '}
            <span className="bg-gradient-to-r from-teal-400 to-teal-300 bg-clip-text text-transparent">
              Prasadika AI</span>
          </h1>

          {/* Underline bar */}
          <div className="w-24 h-1 bg-gradient-to-r from-teal-400 to-teal-600 mx-auto mb-8"></div>

          {/* Subheading */}
          <p className="text-xl md:text-2xl font-light text-gray-200 mb-6">
            Build the Future of AI With Us
          </p>

          {/* Body */}
          <p className="max-w-3xl mx-auto text-lg lg:text-xl text-gray-200 font-light leading-relaxed">
            At Prasadika AI, we are building the next generation of intelligent solutions through AI development, innovation, and research.
          </p>
        </div>
      </section>

      {/* ── About / Vision ── */}
      <section className="relative py-16 lg:py-20">
        <div className="max-w-4xl mx-auto px-6 lg:px-8">
          <div className="bg-slate-800/70 backdrop-blur-xl border border-teal-500/25 rounded-2xl p-8 lg:p-12 hover:border-teal-500/50 transition-all duration-500 hover:shadow-2xl hover:shadow-teal-500/10 space-y-6">
            <p className="text-lg text-gray-100 font-light leading-relaxed">
              We believe artificial intelligence is not just a technology shift — it is a new way to solve real-world problems, improve human productivity, and create meaningful impact at scale. At Prasadika AI, we work on ideas, products, and research that aim to shape the future.
            </p>
            <p className="text-lg text-gray-200 font-light leading-relaxed">
              If you are passionate about AI, love solving hard problems, and want to build something meaningful, we would love to have you with us.
            </p>
          </div>
        </div>
      </section>

      {/* ── Divider ── */}
      <div className="max-w-4xl mx-auto px-6"><div className="h-px bg-gradient-to-r from-transparent via-teal-500/40 to-transparent" /></div>

      {/* ── Why Work Here ── */}
      <section className="relative py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-14">
            <h2 className="text-4xl md:text-5xl font-light text-white mb-4">
              Why Work at <span className="bg-gradient-to-r from-teal-400 to-teal-300 bg-clip-text text-transparent">Prasadika AI</span>
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-teal-400 to-teal-600 mx-auto" />
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {whyUs.map((item, i) => (
              <div
                key={i}
                className="group bg-slate-800/70 backdrop-blur-sm border border-teal-500/25 rounded-xl p-6 hover:border-teal-500/50 transition-all duration-500 hover:-translate-y-2 hover:shadow-xl hover:shadow-teal-500/20"
              >
                <div className="w-12 h-12 bg-gradient-to-br from-teal-500/30 to-teal-600/30 rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                  <item.icon className="w-6 h-6 text-teal-300" />
                </div>
                <h3 className="text-lg font-light text-white mb-3">{item.title}</h3>
                <p className="text-gray-200 font-light leading-relaxed text-sm">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Divider ── */}
      <div className="max-w-4xl mx-auto px-6"><div className="h-px bg-gradient-to-r from-transparent via-teal-500/40 to-transparent" /></div>

      {/* ── Who We're Looking For ── */}
      <section className="relative py-16 lg:py-24">
        <div className="max-w-4xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-14">
            <h2 className="text-4xl md:text-5xl font-light text-white mb-4">
              Who We Are <span className="bg-gradient-to-r from-teal-400 to-teal-300 bg-clip-text text-transparent">Looking For</span>
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-teal-400 to-teal-600 mx-auto" />
          </div>

          <div className="bg-slate-800/70 backdrop-blur-xl border border-teal-500/25 rounded-2xl p-8 lg:p-12 hover:border-teal-500/50 transition-all duration-500">
            <p className="text-gray-100 font-light mb-8 text-lg">We are looking for people who are:</p>
            <div className="space-y-4">
              {qualities.map((q, i) => (
                <div key={i} className="flex items-start space-x-3">
                  <CheckCircle className="w-5 h-5 text-teal-400 mt-0.5 flex-shrink-0" />
                  <p className="text-gray-100 font-light">{q}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── Divider ── */}
      <div className="max-w-4xl mx-auto px-6"><div className="h-px bg-gradient-to-r from-transparent via-teal-500/40 to-transparent" /></div>

      {/* ── Opportunities ── */}
      <section className="relative py-16 lg:py-24">
        <div className="max-w-5xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-14">
            <h2 className="text-4xl md:text-5xl font-light text-white mb-4">
              Opportunities at <span className="bg-gradient-to-r from-teal-400 to-teal-300 bg-clip-text text-transparent">Prasadika AI</span>
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-teal-400 to-teal-600 mx-auto mb-6" />
            <p className="text-gray-200 font-light max-w-2xl mx-auto">
              Prasadika AI is open to working with talented individuals across different roles, such as:
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {roles.map((role, i) => (
              <div
                key={i}
                className="group bg-slate-800/70 backdrop-blur-sm border border-teal-500/25 rounded-xl p-4 text-center hover:border-teal-400/60 hover:bg-teal-500/10 transition-all duration-300 hover:-translate-y-1"
              >
                <p className="text-gray-100 font-light text-sm group-hover:text-teal-300 transition-colors duration-300">{role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Divider ── */}
      <div className="max-w-4xl mx-auto px-6"><div className="h-px bg-gradient-to-r from-transparent via-teal-500/40 to-transparent" /></div>

      {/* ── Life at Prasadika AI ── */}
      <section className="relative py-16 lg:py-24">
        <div className="max-w-4xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-14">
            <h2 className="text-4xl md:text-5xl font-light text-white mb-4">
              Life at <span className="bg-gradient-to-r from-teal-400 to-teal-300 bg-clip-text text-transparent">Prasadika AI</span>
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-teal-400 to-teal-600 mx-auto" />
          </div>

          <div className="bg-slate-800/70 backdrop-blur-xl border border-teal-500/25 rounded-2xl p-8 lg:p-12 mb-10 space-y-4 hover:border-teal-500/50 transition-all duration-500">
            <p className="text-gray-100 font-light leading-relaxed text-lg">
              At Prasadika AI, we are creating a workplace where ambitious ideas, deep thinking, and practical execution come together.
            </p>
            <p className="text-gray-200 font-light leading-relaxed">
              We want our team to feel empowered to explore, build, test, fail, improve, and create. We believe the best innovation happens when talented people are given trust, freedom, and a strong shared vision.
            </p>
          </div>

          <h3 className="text-2xl font-light text-white text-center mb-8">What We Value</h3>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
            {values.map((v, i) => (
              <div
                key={i}
                className="group flex flex-col items-center space-y-3 bg-slate-800/70 border border-teal-500/25 rounded-xl p-5 hover:border-teal-400/60 hover:bg-teal-500/10 transition-all duration-300 hover:-translate-y-1"
              >
                <div className="w-10 h-10 bg-gradient-to-br from-teal-500/30 to-teal-600/30 rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                  <v.icon className="w-5 h-5 text-teal-300" />
                </div>
                <p className="text-gray-100 font-light text-sm text-center group-hover:text-teal-300 transition-colors duration-300">{v.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Divider ── */}
      <div className="max-w-4xl mx-auto px-6"><div className="h-px bg-gradient-to-r from-transparent via-teal-500/40 to-transparent" /></div>

      {/* ── Students & Interns ── */}
      <section className="relative py-16 lg:py-24">
        <div className="max-w-4xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-10">
            <h2 className="text-4xl md:text-5xl font-light text-white mb-4">
              Students &amp; <span className="bg-gradient-to-r from-teal-400 to-teal-300 bg-clip-text text-transparent">Interns</span>
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-teal-400 to-teal-600 mx-auto" />
          </div>

          <div className="bg-slate-800/70 backdrop-blur-xl border border-teal-500/25 rounded-2xl p-8 lg:p-12 space-y-5 hover:border-teal-500/50 transition-all duration-500">
            <p className="text-gray-100 font-light leading-relaxed text-lg">
              We also welcome students, fresh graduates, and interns who want real exposure to AI development and research.
            </p>
            <p className="text-gray-200 font-light leading-relaxed">
              At Prasadika AI, interns are not treated as observers — they are encouraged to learn by building, contributing, and solving actual problems. If you are excited about AI and want hands-on experience, we would love to connect with you.
            </p>
          </div>
        </div>
      </section>

      {/* ── Divider ── */}
      <div className="max-w-4xl mx-auto px-6"><div className="h-px bg-gradient-to-r from-transparent via-teal-500/40 to-transparent" /></div>

      {/* ── We're Hiring CTA ── */}
      <section className="relative py-20 lg:py-28 overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-teal-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 max-w-3xl mx-auto px-6 lg:px-8 text-center">
          <div className="bg-slate-800/70 backdrop-blur-xl border border-teal-500/30 rounded-3xl p-10 lg:p-16 hover:border-teal-500/60 transition-all duration-500 hover:shadow-2xl hover:shadow-teal-500/20">

            <div className="flex justify-center mb-6">
              <div className="w-20 h-20 bg-gradient-to-br from-teal-500/30 to-teal-600/30 rounded-full flex items-center justify-center animate-pulse">
                <Users className="w-10 h-10 text-teal-300" />
              </div>
            </div>

            <h2 className="text-4xl md:text-5xl font-light text-white mb-4">
              We're <span className="bg-gradient-to-r from-teal-400 to-teal-300 bg-clip-text text-transparent">Hiring</span>
            </h2>

            <p className="text-lg text-gray-200 font-light mb-10">
              Interested in joining Prasadika AI? Click Apply Now
            </p>

            <Link to="/career-options">
              <Button
                size="lg"
                className="bg-gradient-to-r from-teal-500 to-teal-700 hover:from-teal-400 hover:to-teal-600 text-white font-normal px-10 py-6 text-lg rounded-xl transition-all duration-300 hover:scale-105 hover:shadow-2xl hover:shadow-teal-500/50 group"
              >
                Apply Now
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default CareersPage;
