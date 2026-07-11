import React from 'react';

export const AboutSection = ({ pageHero = false }) => {
  return (
    <section
      id="about"
      className={`relative overflow-hidden bg-slate-950 pb-10 lg:pb-14 ${
        pageHero ? 'pt-44 md:pt-48 lg:pt-52' : 'pt-20 lg:pt-24'
      }`}
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(20,184,166,0.18),transparent_28%),radial-gradient(circle_at_80%_30%,rgba(14,165,233,0.12),transparent_28%),linear-gradient(180deg,rgba(2,6,23,0.42),#020617_86%)]" />
      
      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section Header */}
        <div className="mb-8 text-center lg:mb-9">
          <h2 className="font-changa-one mb-3 text-5xl text-white md:text-6xl lg:text-8xl">
            About <span className="bg-gradient-to-r from-teal-400 to-teal-300 bg-clip-text text-transparent">Us</span>
          </h2>
          <div className="mx-auto h-1 w-24 bg-gradient-to-r from-teal-400 to-teal-600"></div>
        </div>

        <div className="about-reveal relative mx-auto max-w-5xl px-2 py-10 md:px-8 md:py-14 lg:px-12">
          <div className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full bg-cyan-400/10 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-32 -left-20 h-72 w-72 rounded-full bg-teal-400/10 blur-3xl" />
          <span className="font-changa-one pointer-events-none absolute -right-1 top-0 text-[9rem] leading-none text-teal-300/[0.06] md:text-[14rem]">
            “
          </span>

          <div className="relative mb-6 flex items-center gap-4">
            <span className="h-px w-12 bg-gradient-to-r from-teal-300 to-cyan-300 md:w-20" />
            <span className="text-xs font-semibold uppercase tracking-[0.35em] text-teal-200/70">
              Our story, in one thought
            </span>
          </div>

          <p className="relative text-xl font-light leading-[1.75] text-gray-300 md:text-2xl md:leading-[1.8] lg:text-[1.75rem]">
            At{' '}
            <span className="font-changa-one text-3xl text-white md:text-4xl">Prasadika AI</span>, we turn the
            complexity of artificial intelligence into{' '}
            <span className="relative whitespace-nowrap font-medium text-teal-200">
              intelligent momentum
              <span className="absolute -bottom-1 left-0 h-px w-full bg-gradient-to-r from-teal-300 via-cyan-300 to-transparent" />
            </span>{' '}
            for modern businesses—crafting{' '}
            <span className="font-changa-one text-2xl text-cyan-200 md:text-3xl">AI agents</span>, seamless
            automation workflows, modern websites, and intelligent digital systems that make everyday work feel
            faster, easier, and remarkably more efficient. Because we believe powerful technology should never feel
            complicated; it should arrive as something{' '}
            <span className="rounded-full border border-teal-200/20 bg-teal-300/10 px-3 py-1 font-medium text-teal-200">
              simple
            </span>
            , feel genuinely{' '}
            <span className="rounded-full border border-cyan-200/20 bg-cyan-300/10 px-3 py-1 font-medium text-cyan-100">
              practical
            </span>
            , and become a{' '}
            <span className="font-changa-one bg-gradient-to-r from-white via-teal-100 to-cyan-300 bg-clip-text text-2xl text-transparent md:text-3xl">
              powerful solution
            </span>{' '}
            shaped around real business needs.
          </p>
        </div>

      </div>
    </section>
  );
};

export default AboutSection;
