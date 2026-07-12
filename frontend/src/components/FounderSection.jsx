import React, { useEffect, useRef, useState } from 'react';
import { Linkedin } from 'lucide-react';

export const FounderSection = () => {
  const sectionRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);
  const [isNameVisible, setIsNameVisible] = useState(false);

  useEffect(() => {
    const section = sectionRef.current;

    if (!section) {
      return undefined;
    }

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

    if (reducedMotion.matches) {
      setIsVisible(true);
      setIsNameVisible(true);
      return undefined;
    }

    const observer = new IntersectionObserver(
      ([entry]) => setIsVisible(entry.isIntersecting),
      { threshold: 0.2 },
    );

    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const section = sectionRef.current;

    if (!section) {
      return undefined;
    }

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

    if (reducedMotion.matches) {
      return undefined;
    }

    let frameId = null;

    const updateNameReveal = () => {
      frameId = null;
      const rect = section.getBoundingClientRect();
      const scrollableDistance = Math.max(rect.height - window.innerHeight, 1);
      const progress = Math.min(Math.max(-rect.top / scrollableDistance, 0), 1);

      setIsNameVisible(progress > 0.64);
    };

    const requestUpdate = () => {
      if (frameId === null) {
        frameId = window.requestAnimationFrame(updateNameReveal);
      }
    };

    updateNameReveal();
    window.addEventListener('scroll', requestUpdate, { passive: true });
    window.addEventListener('resize', requestUpdate);

    return () => {
      window.removeEventListener('scroll', requestUpdate);
      window.removeEventListener('resize', requestUpdate);
      if (frameId !== null) {
        window.cancelAnimationFrame(frameId);
      }
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-labelledby="founder-heading"
      className="relative flex min-h-[860px] items-end overflow-hidden bg-black md:min-h-[980px] lg:h-[125vh] lg:max-h-[1320px]"
    >
      <img
        src="/images/founder-background.png"
        alt=""
        className="absolute inset-0 h-full w-full object-cover"
        aria-hidden="true"
      />
      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(0,8,8,0.55)_0%,rgba(0,18,17,0.08)_38%,rgba(0,0,0,0.78)_100%)]" />

      <div className="absolute inset-x-0 top-16 z-30 px-6 text-center md:top-24">
        <p
          className={`mb-4 text-xs font-light uppercase tracking-[0.36em] text-teal-100/65 transition-all duration-700 ${
            isVisible ? 'translate-y-0 opacity-100' : '-translate-y-5 opacity-0'
          }`}
        >
          The person behind the vision
        </p>
        <h2
          id="founder-heading"
          className={`font-changa-one text-5xl text-white transition-all delay-100 duration-1000 md:text-7xl lg:text-8xl ${
            isVisible ? 'translate-y-0 opacity-100' : '-translate-y-8 opacity-0'
          }`}
        >
          Meet Our <span className="text-teal-300">Founder</span>
        </h2>
      </div>

      <div className="pointer-events-none absolute inset-x-0 top-[32%] z-10 flex justify-center overflow-hidden md:top-[28%]">
        <span
          className={`font-changa-one whitespace-nowrap text-[23vw] leading-none text-transparent transition-all delay-200 duration-1000 [-webkit-text-stroke:1px_rgba(153,246,228,0.48)] md:text-[19vw] ${
            isVisible
              ? 'translate-y-0 opacity-100 [clip-path:inset(0_0_0_0)]'
              : 'translate-y-16 opacity-0 [clip-path:inset(0_50%_0_50%)]'
          }`}
        >
          FOUNDER
        </span>
      </div>

      <div
        className={`pointer-events-none absolute inset-x-0 bottom-36 z-40 flex items-end justify-between px-5 transition-all duration-1000 md:bottom-44 md:px-16 lg:px-36 xl:px-48 ${
          isNameVisible ? 'opacity-100' : 'opacity-0'
        }`}
      >
        <span
          className={`font-changa-one text-4xl leading-none text-white drop-shadow-[0_18px_34px_rgba(0,0,0,0.7)] transition-all delay-100 duration-1000 md:text-6xl lg:text-8xl ${
            isNameVisible ? 'translate-x-0' : '-translate-x-20'
          }`}
        >
          Parigyan
        </span>
        <span
          className={`font-changa-one text-4xl leading-none text-teal-300 drop-shadow-[0_18px_34px_rgba(0,0,0,0.7)] transition-all delay-100 duration-1000 md:text-6xl lg:text-8xl ${
            isNameVisible ? 'translate-x-0' : 'translate-x-20'
          }`}
        >
          Gaur
        </span>
      </div>

      <div className="absolute inset-x-0 bottom-16 z-50 flex justify-center px-6 md:bottom-20">
        <a
          href="https://www.linkedin.com/in/parigyan-gaur"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Open Parigyan Gaur on LinkedIn"
          className={`group flex items-center gap-3 rounded-full border border-teal-200/25 bg-slate-950/58 px-5 py-3 text-white shadow-[0_24px_80px_rgba(0,0,0,0.55)] backdrop-blur-xl transition-all delay-300 duration-1000 hover:-translate-y-1 hover:border-teal-200/55 hover:bg-teal-300/12 md:px-6 md:py-4 ${
            isNameVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
          }`}
        >
          <span className="font-changa-one text-xl leading-none text-white md:text-3xl">
            LinkedIn
          </span>
          <span className="flex h-10 w-10 items-center justify-center rounded-full bg-teal-300 text-slate-950 transition-transform duration-300 group-hover:scale-110 md:h-12 md:w-12">
            <Linkedin className="h-5 w-5 md:h-6 md:w-6" aria-hidden="true" />
          </span>
        </a>
      </div>

      <div className="relative z-20 mx-auto flex h-[77%] w-full max-w-5xl items-end justify-center px-3 md:h-[79%]">
        <div
          className={`relative h-full w-full origin-bottom transition-all delay-200 duration-1000 ${
            isVisible
              ? 'translate-y-0 scale-100 opacity-100'
              : 'translate-y-[38%] scale-[0.82] opacity-0'
          }`}
        >
          <div className="relative flex h-full w-full items-end justify-center">
            <div className="absolute bottom-[3%] left-1/2 h-[72%] w-[52%] -translate-x-1/2 border-x border-teal-200/15 bg-gradient-to-t from-teal-300/10 via-transparent to-transparent" />
            <img
              src="/images/founder-portrait-parigyan.png"
              alt="Parigyan Gaur, founder of PRASADIKA AI"
              className="relative z-10 h-[86%] w-auto max-w-[78%] origin-bottom object-contain [filter:drop-shadow(0_36px_46px_rgba(0,0,0,0.78))_drop-shadow(0_0_34px_rgba(45,212,191,0.18))] [mask-image:linear-gradient(to_bottom,transparent_0%,black_6%,black_91%,transparent_100%)] md:max-w-[86%]"
            />
          </div>
        </div>
      </div>

      <div className="absolute bottom-0 left-1/2 z-30 h-px w-[86%] -translate-x-1/2 bg-gradient-to-r from-transparent via-teal-200/70 to-transparent" />
    </section>
  );
};

export default FounderSection;
