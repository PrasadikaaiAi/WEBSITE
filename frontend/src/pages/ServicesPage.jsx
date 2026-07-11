import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Asterisk } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const services = [
  {
    id: 'agentic-ai',
    number: '01',
    eyebrow: 'Think. Decide. Act.',
    title: 'Agentic AI Development',
    statement: 'Autonomous intelligence that does more than answer.',
    description:
      'We engineer AI agents that understand objectives, plan multi-step work, use tools, collaborate, and adapt as conditions change—turning complex operations into intelligent systems that keep moving.',
    capabilities: ['Multi-agent systems', 'Tool-use & orchestration', 'Adaptive workflows'],
    image: '/images/service-agentic-ai-transparent.png',
    imageAlt: 'AI character presenting an autonomous agent workflow',
    accent: 'teal',
  },
  {
    id: 'generative-ai',
    number: '02',
    eyebrow: 'Imagine. Generate. Scale.',
    title: 'Generative AI Solutions',
    statement: 'Your ideas, amplified by models built for real work.',
    description:
      'From text and code to images, audio, and structured data, we create production-ready generative AI experiences that help teams move from experimentation to measurable business value.',
    capabilities: ['LLM integration', 'Multimodal experiences', 'Custom AI pipelines'],
    image: '/images/service-generative-ai.png',
    imageAlt: 'AI character creating generative content at a digital workstation',
    accent: 'cyan',
  },
  {
    id: 'conversational-ai',
    number: '03',
    eyebrow: 'Listen. Understand. Respond.',
    title: 'AI Assistants & Conversational AI',
    statement: 'Conversations that feel natural and lead somewhere useful.',
    description:
      'We build context-aware assistants that speak your brand, connect with your knowledge and tools, and support customers or teams across web, mobile, voice, and messaging.',
    capabilities: ['Context-aware assistants', 'Voice & multilingual AI', 'Knowledge integration'],
    image: '/images/service-conversational-ai.png',
    imageAlt: 'AI character operating a conversational assistant interface',
    accent: 'emerald',
  },
  {
    id: 'ai-automation',
    number: '04',
    eyebrow: 'Connect. Automate. Accelerate.',
    title: 'AI Automation Solutions',
    statement: 'Less repetition. Fewer bottlenecks. More momentum.',
    description:
      'We connect models, APIs, data, and business tools into adaptive automation systems that handle complex processes, manage exceptions, and improve the way work flows.',
    capabilities: ['Process automation', 'System integration', 'Intelligent document flows'],
    image: '/images/service-automation.png',
    imageAlt: 'AI character demonstrating an intelligent automation workflow',
    accent: 'sky',
  },
  {
    id: 'smart-websites',
    number: '05',
    eyebrow: 'Design. Build. Convert.',
    title: 'Smart Website Development',
    statement: 'Websites that look sharp—and work even harder.',
    description:
      'We create responsive, high-performance digital platforms that combine clear storytelling, conversion-focused design, automation readiness, and intelligent features.',
    capabilities: ['Responsive experiences', 'AI-ready architecture', 'Performance & conversion'],
    image: '/images/service-website.png',
    imageAlt: 'AI character presenting a smart website development workspace',
    accent: 'blue',
  },
];

const accentStyles = {
  teal: {
    text: 'text-teal-300',
    border: 'border-teal-300/25',
    glow: 'from-teal-400/25',
    dot: 'bg-teal-300',
  },
  cyan: {
    text: 'text-cyan-300',
    border: 'border-cyan-300/25',
    glow: 'from-cyan-400/25',
    dot: 'bg-cyan-300',
  },
  emerald: {
    text: 'text-emerald-300',
    border: 'border-emerald-300/25',
    glow: 'from-emerald-400/25',
    dot: 'bg-emerald-300',
  },
  sky: {
    text: 'text-sky-300',
    border: 'border-sky-300/25',
    glow: 'from-sky-400/25',
    dot: 'bg-sky-300',
  },
  blue: {
    text: 'text-blue-300',
    border: 'border-blue-300/25',
    glow: 'from-blue-400/25',
    dot: 'bg-blue-300',
  },
};

const ServicesPage = () => {
  useEffect(() => {
    const serviceSections = document.querySelectorAll('.service-story');
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (reducedMotion) {
      serviceSections.forEach((section) => section.classList.add('is-visible'));
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.remove('is-leaving');
            entry.target.classList.add('is-visible');
          } else if (entry.target.classList.contains('is-visible')) {
            entry.target.classList.remove('is-visible');
            entry.target.classList.add('is-leaving');
          }
        });
      },
      { threshold: 0.16, rootMargin: '0px 0px -8% 0px' },
    );

    serviceSections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="min-h-screen overflow-hidden bg-[#020617] text-white">
      <Navbar />

      <main>
        <section className="relative flex min-h-[92vh] items-center overflow-hidden pb-20 pt-32">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_42%,rgba(20,184,166,0.18),transparent_32%),radial-gradient(circle_at_88%_12%,rgba(14,165,233,0.12),transparent_24%),linear-gradient(180deg,rgba(2,6,23,0.15),#020617_95%)]" />
          <span className="services-hero-word font-changa-one pointer-events-none absolute left-1/2 top-1/2 whitespace-nowrap text-[24vw] leading-none text-white/[0.025]">
            SERVICES
          </span>

          <div className="relative z-10 mx-auto w-full max-w-7xl px-6 text-center lg:px-8">
            <h1 className="services-hero-title font-changa-one mx-auto max-w-6xl text-6xl leading-[0.88] tracking-[-0.035em] text-white sm:text-7xl md:text-8xl lg:text-[8.5rem]">
              We build intelligence
              <span className="block bg-gradient-to-r from-teal-300 via-cyan-200 to-white bg-clip-text text-transparent">
                that moves.
              </span>
            </h1>

            <p className="services-hero-copy mx-auto mt-9 max-w-2xl text-lg font-light leading-relaxed text-slate-300 md:text-xl">
              Five specialised capabilities. One purpose: turning ambitious technology into useful, scalable systems
              that create real momentum.
            </p>

            <nav aria-label="Service shortcuts" className="services-hero-nav mx-auto mt-12 flex max-w-4xl flex-wrap justify-center gap-3">
              {services.map((service) => (
                <a
                  key={service.id}
                  href={`#${service.id}`}
                  className="group flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.035] px-4 py-2 text-xs text-slate-300 backdrop-blur-sm transition duration-300 hover:-translate-y-1 hover:border-teal-200/35 hover:text-white"
                >
                  <span className="text-teal-300/65">{service.number}</span>
                  <span>{service.title.replace(' Development', '').replace(' Solutions', '')}</span>
                </a>
              ))}
            </nav>

          </div>
        </section>

        <section className="relative">
          <div className="pointer-events-none absolute bottom-0 left-1/2 top-0 hidden w-px -translate-x-1/2 bg-gradient-to-b from-transparent via-teal-200/15 to-transparent lg:block" />

          {services.map((service, index) => {
            const styles = accentStyles[service.accent];
            const imageFirst = index % 2 !== 0;

            return (
              <article
                id={service.id}
                key={service.id}
                className="service-story relative scroll-mt-20 border-t border-white/[0.07] py-24 md:py-32 lg:min-h-[900px] lg:py-36"
              >
                <div
                  className={`pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(15,23,42,0.85),transparent_65%)] opacity-70`}
                />
                <div
                  className={`pointer-events-none absolute ${
                    imageFirst ? '-left-48' : '-right-48'
                  } top-1/2 h-[34rem] w-[34rem] -translate-y-1/2 rounded-full bg-gradient-to-br ${
                    styles.glow
                  } to-transparent blur-3xl`}
                />

                <span
                  className={`font-changa-one pointer-events-none absolute ${
                    imageFirst ? 'right-4 lg:right-10' : 'left-4 lg:left-10'
                  } top-12 text-[8rem] leading-none text-white/[0.035] md:text-[12rem] lg:text-[17rem]`}
                >
                  {service.number}
                </span>

                <div className="relative z-10 mx-auto grid w-full max-w-7xl items-center gap-14 px-6 lg:grid-cols-2 lg:gap-20 lg:px-8">
                  <div className={`service-copy ${imageFirst ? 'service-copy-from-right lg:order-2' : 'service-copy-from-left'}`}>
                    <div className={`mb-7 flex items-center gap-4 ${styles.text}`}>
                      <span className={`h-px w-14 ${styles.dot}`} />
                      <span className="text-xs font-semibold uppercase tracking-[0.34em]">{service.eyebrow}</span>
                    </div>

                    <h2 className="font-changa-one max-w-xl text-5xl leading-[0.95] tracking-[-0.025em] text-white md:text-6xl lg:text-7xl">
                      {service.title}
                    </h2>

                    <p className={`mt-7 max-w-xl text-xl font-medium leading-snug md:text-2xl ${styles.text}`}>
                      {service.statement}
                    </p>

                    <p className="mt-6 max-w-xl text-base font-light leading-[1.8] text-slate-300 md:text-lg">
                      {service.description}
                    </p>

                    <div className="mt-9 flex flex-wrap gap-3">
                      {service.capabilities.map((capability, capabilityIndex) => (
                        <span
                          key={capability}
                          className={`service-chip rounded-full border ${styles.border} bg-white/[0.035] px-4 py-2 text-xs font-medium text-slate-200 backdrop-blur-sm`}
                          style={{ '--chip-delay': `${220 + capabilityIndex * 85}ms` }}
                        >
                          {capability}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className={`service-visual service-photo-reveal relative ${imageFirst ? 'service-photo-from-left lg:order-1' : 'service-photo-from-right'}`}>
                    <Asterisk
                      className={`service-asterisk absolute -right-2 -top-8 h-16 w-16 ${styles.text} opacity-50 md:h-20 md:w-20`}
                      strokeWidth={1}
                      aria-hidden="true"
                    />
                    <div className={`absolute inset-[12%] rounded-full bg-gradient-to-br ${styles.glow} to-transparent blur-3xl`} />
                    <div className={`service-media-frame relative overflow-hidden rounded-[2rem] border ${styles.border} bg-slate-900/25 shadow-[0_35px_100px_rgba(0,0,0,0.38)]`}>
                      <span className="absolute left-5 top-5 z-20 flex items-center gap-2 rounded-full border border-white/15 bg-slate-950/45 px-3 py-1.5 text-[0.65rem] uppercase tracking-[0.22em] text-white/70 backdrop-blur-md">
                        <span className={`h-1.5 w-1.5 rounded-full ${styles.dot}`} />
                        Service {service.number}
                      </span>
                      <img
                        src={service.image}
                        alt={service.imageAlt}
                        className="service-photo-image aspect-square h-full w-full object-cover"
                      />
                      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/35 via-transparent to-white/[0.035]" />
                      <div className="service-image-scan pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/80 to-transparent" />
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </section>

        <section className="relative overflow-hidden border-t border-white/[0.07] px-6 py-28 text-center md:py-36">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(20,184,166,0.17),transparent_38%)]" />
          <div className="relative z-10 mx-auto max-w-4xl">
            <p className="mb-6 text-xs font-semibold uppercase tracking-[0.38em] text-teal-300">
              Your challenge can be next
            </p>
            <h2 className="font-changa-one text-5xl leading-none text-white md:text-7xl lg:text-8xl">
              Let&apos;s turn the complex
              <span className="block text-transparent [-webkit-text-stroke:1px_rgba(94,234,212,0.85)]">
                into something useful.
              </span>
            </h2>
            <Link
              to="/contact"
              className="group mx-auto mt-10 inline-flex items-center gap-3 rounded-full bg-teal-300 px-7 py-4 text-sm font-semibold text-slate-950 transition duration-300 hover:-translate-y-1 hover:bg-cyan-200 hover:shadow-[0_18px_45px_rgba(45,212,191,0.25)]"
            >
              Start a conversation
              <ArrowUpRight className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default ServicesPage;
