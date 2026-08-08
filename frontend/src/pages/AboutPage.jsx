import React, { useEffect, useRef, useState } from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import AboutSection from '../components/AboutSection';
import FounderSection from '../components/FounderSection';

const beliefs = [
  {
    number: '01',
    title: 'Purpose Over Hype',
    body:
      'We believe AI should solve real business problems—not just follow trends. Every solution we build is designed to create measurable value, improve efficiency, and deliver meaningful outcomes.',
    tone: 'teal',
  },
  {
    number: '02',
    title: 'Human-Centered Intelligence',
    body:
      'Technology should empower people, not replace them. We build AI that works alongside teams, enhances decision-making, and simplifies everyday work while keeping humans in control.',
    tone: 'cyan',
  },
  {
    number: '03',
    title: 'Innovation Through Simplicity',
    body:
      'Powerful technology doesn’t have to be complicated. We create intelligent systems with clean design, intuitive experiences, and seamless workflows that are easy to adopt and scale.',
    tone: 'sky',
  },
  {
    number: '04',
    title: 'Built for the Future',
    body:
      'The future belongs to businesses that embrace intelligent automation. Every product we build is designed to adapt, evolve, and grow alongside the changing needs of modern organizations.',
    tone: 'blue',
  },
];

const frameworkPhases = [
  {
    percent: '25%',
    title: 'Discover & Understand',
    statement: 'Every great solution starts with understanding the problem.',
    body:
      'Before development begins, we work closely with you to understand your business, objectives, workflows, and challenges. We gather detailed requirements, discuss ideas, identify opportunities, and define a clear roadmap for the project. This foundation ensures that every solution we build is aligned with your vision and business goals.',
  },
  {
    percent: '50%',
    title: 'Design & Develop',
    statement: 'Transforming ideas into intelligent digital solutions.',
    body:
      'Once the roadmap is finalized, we begin crafting your solution with precision and purpose. Whether it’s an AI agent, intelligent automation, a modern website, or a custom AI-powered platform, every feature is developed with a focus on scalability, performance, security, and user experience.',
  },
  {
    percent: '75%',
    title: 'Review & Refine',
    statement: 'Collaboration drives perfection.',
    body:
      'Your feedback is an essential part of our process. We present the completed work, gather your insights, implement refinements, and make necessary improvements until the solution reflects your expectations. This collaborative phase ensures every detail is polished before launch.',
  },
  {
    percent: '100%',
    title: 'Test & Deploy',
    statement: 'Built with confidence. Delivered with quality.',
    body:
      'Before deployment, every solution undergoes comprehensive testing to verify functionality, performance, security, and reliability across different scenarios. Once everything meets our quality standards, we deploy the project smoothly and ensure it’s ready to deliver real value from day one.',
  },
];

export const AboutPage = () => {
  const visionRef = useRef(null);
  const beliefRef = useRef(null);
  const frameworkRef = useRef(null);
  const [isVisionVisible, setIsVisionVisible] = useState(false);
  const [isBeliefVisible, setIsBeliefVisible] = useState(false);
  const [isFrameworkVisible, setIsFrameworkVisible] = useState(false);

  useEffect(() => {
    const section = visionRef.current;

    if (!section) {
      return undefined;
    }

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

    if (reducedMotion.matches) {
      setIsVisionVisible(true);
      return undefined;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisionVisible(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.18, rootMargin: '0px 0px -12% 0px' },
    );

    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const section = beliefRef.current;

    if (!section) {
      return undefined;
    }

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

    if (reducedMotion.matches) {
      setIsBeliefVisible(true);
      return undefined;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsBeliefVisible(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.14, rootMargin: '0px 0px -10% 0px' },
    );

    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const section = frameworkRef.current;

    if (!section) {
      return undefined;
    }

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

    if (reducedMotion.matches) {
      setIsFrameworkVisible(true);
      return undefined;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsFrameworkVisible(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.12, rootMargin: '0px 0px -10% 0px' },
    );

    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-950 via-teal-950/20 to-slate-950">
      <Navbar />
      <AboutSection pageHero />
      <div className="bg-slate-950 pt-16 md:pt-24 lg:pt-32">
        <FounderSection />
      </div>
      <section
        ref={visionRef}
        className={`vision-section relative overflow-hidden border-t border-white/10 bg-slate-950 px-6 py-20 md:py-28 lg:px-8 ${
          isVisionVisible ? 'is-visible' : ''
        }`}
      >
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_18%_20%,rgba(20,184,166,0.16),transparent_30%),radial-gradient(circle_at_82%_72%,rgba(14,165,233,0.12),transparent_30%)]" />
        <div className="relative z-10 mx-auto grid max-w-6xl gap-12 md:px-8 lg:grid-cols-[0.85fr_1.45fr] lg:gap-16">
          <div className="vision-heading lg:sticky lg:top-28 lg:self-start">
            <div className="mb-5 flex items-center gap-4">
              <span className="h-px w-12 bg-gradient-to-r from-cyan-300 to-teal-300 md:w-16" />
              <span className="text-xs font-semibold uppercase tracking-[0.35em] text-cyan-200/70">
                Our Vision
              </span>
            </div>
            <h2 className="font-changa-one text-4xl leading-[0.95] text-white md:text-5xl lg:text-6xl">
              Building the Future of Intelligent Businesses
            </h2>
          </div>

          <div className="vision-path relative space-y-6 self-end">
            <div className="vision-line absolute bottom-8 left-5 top-8 hidden w-px md:block" />

            <article className="vision-step group relative md:pl-16">
              <span className="vision-marker vision-marker-teal mb-4 flex h-11 w-11 items-center justify-center rounded-full border border-teal-200/35 bg-slate-950 text-sm font-semibold text-teal-200 shadow-[0_0_32px_rgba(45,212,191,0.16)] md:absolute md:left-0 md:top-1">
                01
              </span>
              <div className="vision-card vision-card-teal neo-card border-l border-white/10 bg-white/[0.025] p-6 backdrop-blur-sm md:p-7">
                <p className="text-lg font-light leading-[1.85] text-gray-300 md:text-xl">
                  At <strong className="font-semibold text-white">Prasadika AI</strong>, we believe every business
                  deserves an{' '}
                  <span className="font-medium text-teal-200">intelligent digital workforce</span> that works
                  alongside people to automate repetitive tasks, simplify operations, and accelerate growth. AI should
                  do more than answer questions—it should understand workflows, make informed decisions, and execute
                  meaningful actions that create real business impact.
                </p>
              </div>
            </article>

            <article className="vision-step group relative md:pl-16">
              <span className="vision-marker vision-marker-cyan mb-4 flex h-11 w-11 items-center justify-center rounded-full border border-cyan-200/35 bg-slate-950 text-sm font-semibold text-cyan-200 shadow-[0_0_32px_rgba(34,211,238,0.14)] md:absolute md:left-0 md:top-1">
                02
              </span>
              <div className="vision-card vision-card-cyan neo-card border-l border-white/10 bg-white/[0.025] p-6 backdrop-blur-sm md:p-7">
                <p className="text-lg font-light leading-[1.85] text-gray-300 md:text-xl">
                  We’re building intelligent AI agents, automation solutions, and modern digital experiences that help
                  businesses{' '}
                  <span className="font-medium text-cyan-100">work smarter, move faster, and unlock new opportunities</span>.
                  Every solution we create is designed to solve real-world challenges, integrate seamlessly into
                  existing systems, and deliver measurable value.
                </p>
              </div>
            </article>

            <article className="vision-step group relative md:pl-16">
              <span className="vision-marker vision-marker-blue mb-4 flex h-11 w-11 items-center justify-center rounded-full border border-blue-200/35 bg-slate-950 text-sm font-semibold text-blue-200 shadow-[0_0_32px_rgba(96,165,250,0.14)] md:absolute md:left-0 md:top-1">
                03
              </span>
              <div className="vision-card vision-card-blue neo-card border-l border-white/10 bg-white/[0.025] p-6 backdrop-blur-sm md:p-7">
                <p className="text-lg font-light leading-[1.85] text-gray-300 md:text-xl">
                  As the world moves toward an AI-first future, our mission is to empower organizations with technology
                  that is intelligent, practical, and built for the way modern businesses operate. At Prasadika AI,
                  we’re not just building AI tools—we’re building the{' '}
                  <span className="font-medium text-white">future of intelligent businesses</span>.
                </p>
              </div>
            </article>
          </div>
        </div>
      </section>
      <section
        ref={beliefRef}
        className={`belief-section relative overflow-hidden border-t border-white/10 bg-[#020617] px-6 py-20 md:py-28 lg:px-8 ${
          isBeliefVisible ? 'is-visible' : ''
        }`}
      >
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_22%_18%,rgba(45,212,191,0.12),transparent_28%),radial-gradient(circle_at_80%_74%,rgba(59,130,246,0.12),transparent_30%)]" />
        <div className="relative z-10 mx-auto max-w-7xl">
          <div className="belief-heading mx-auto max-w-3xl text-center">
            <p className="mb-5 text-xs font-semibold uppercase tracking-[0.38em] text-teal-200/70">
              What We Believe
            </p>
            <h2 className="font-changa-one text-5xl leading-none text-white md:text-7xl">
              What We Believe
            </h2>
            <p className="mx-auto mt-6 max-w-2xl text-lg font-light leading-[1.75] text-slate-300 md:text-xl">
              The principles that guide every solution we design, every system we build, and every challenge we solve.
            </p>
          </div>

          <div className="belief-grid relative mt-16 grid gap-6 md:grid-cols-2 lg:mt-20">
            <svg
              className="belief-network pointer-events-none absolute inset-0 hidden h-full w-full lg:block"
              viewBox="0 0 1000 520"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              <path className="belief-link belief-link-1" d="M245 135 C390 95 615 95 755 135" />
              <path className="belief-link belief-link-2" d="M245 385 C390 430 615 430 755 385" />
              <path className="belief-link belief-link-3" d="M250 150 C380 250 620 270 750 370" />
              <path className="belief-link belief-link-4" d="M750 150 C620 250 380 270 250 370" />
            </svg>

            {beliefs.map((belief, index) => (
              <article
                key={belief.title}
                className={`belief-card-shell belief-card-shell-${index + 1}`}
              >
                <div className={`belief-card belief-card-${belief.tone}`}>
                  <span className="belief-card-number">{belief.number}</span>
                  <h3>{belief.title}</h3>
                  <p>{belief.body}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section
        ref={frameworkRef}
        className={`framework-section relative overflow-hidden border-t border-white/10 bg-slate-950 px-6 py-20 md:py-28 lg:px-8 ${
          isFrameworkVisible ? 'is-visible' : ''
        }`}
      >
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_20%,rgba(20,184,166,0.14),transparent_30%),radial-gradient(circle_at_12%_78%,rgba(14,165,233,0.11),transparent_28%),radial-gradient(circle_at_86%_72%,rgba(59,130,246,0.12),transparent_30%)]" />
        <div className="relative z-10 mx-auto max-w-7xl">
          <div className="framework-heading mx-auto max-w-4xl text-center">
            <p className="mb-5 text-xs font-semibold uppercase tracking-[0.38em] text-teal-200/70">
              Our Development Framework
            </p>
            <h2 className="font-changa-one text-5xl leading-none text-white md:text-7xl">
              From Vision to Reality
              <span className="block">One Step at a Time</span>
            </h2>
            <p className="mx-auto mt-7 max-w-3xl text-lg font-light leading-[1.8] text-slate-300 md:text-xl">
              Every successful project deserves more than just great code—it deserves a clear strategy, continuous
              collaboration, and rigorous quality assurance. At{' '}
              <strong className="font-semibold text-white">Prasadika AI</strong>, we divide every project into four
              equal phases, ensuring complete transparency, consistent communication, and exceptional results from
              start to finish.
            </p>
          </div>

          <div className="framework-stage mt-16">
            <div className="framework-circle-wrap">
              <div className="framework-phases">
                {frameworkPhases.map((phase, index) => (
                  <article key={phase.title} className={`framework-phase framework-phase-${index + 1}`}>
                    <span className="framework-percent">{phase.percent}</span>
                    <div>
                      <h3>{phase.title}</h3>
                      <p className="framework-phase-statement">{phase.statement}</p>
                      <p className="framework-phase-body">{phase.body}</p>
                    </div>
                  </article>
                ))}
              </div>

              <div className="framework-circle" aria-hidden="true">
                <span className="framework-segment framework-segment-1" />
                <span className="framework-segment framework-segment-2" />
                <span className="framework-segment framework-segment-3" />
                <span className="framework-segment framework-segment-4" />
                <span className="framework-scanner" />
                <span className="framework-node framework-node-1" />
                <span className="framework-node framework-node-2" />
                <span className="framework-node framework-node-3" />
                <span className="framework-node framework-node-4" />
                <span className="framework-code-fragment framework-code-fragment-1">AI.init()</span>
                <span className="framework-code-fragment framework-code-fragment-2">deploy.ready</span>
                <div className="framework-center">
                  <span className="framework-progress-label">100%</span>
                  <img
                    src="/images/prasadika-splash-logo.png"
                    alt=""
                    className="framework-logo"
                    aria-hidden="true"
                  />
                </div>
              </div>
            </div>
          </div>

          <blockquote className="framework-quote">
            We don’t believe in rushing projects, we believe in building them right. Our structured approach ensures
            every solution is thoughtfully planned, carefully developed, continuously refined, and confidently
            delivered.
          </blockquote>
        </div>
      </section>
      <Footer />
    </div>
  );
};

export default AboutPage;
