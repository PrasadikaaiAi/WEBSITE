import React, { useCallback, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';

const VIDEO_SRC = '/videos/digital-world-journey-ai-office-scrub.mp4';
const VIDEO_SECTION_ANCHORS = [0.02, 0.45, 0.64, 0.94];

const whyChooseUs = [
  {
    title: 'Original AI Products',
    description: 'We build in-house AI products and systems designed around real customer problems.',
  },
  {
    title: 'Product-Led Thinking',
    description: 'Every solution is shaped around usability, adoption, and measurable business outcomes.',
  },
  {
    title: 'Reliable Systems',
    description: 'We engineer AI workflows with dependable architecture, monitoring, and responsible safeguards.',
  },
  {
    title: 'User-Focused Design',
    description: 'Interfaces and automations are built for the people who use them every day.',
  },
];

const services = [
  {
    id: 'agentic-ai',
    title: 'Agentic AI Development',
    description: 'Autonomous agents that plan, reason, use tools, and complete multi-step workflows.',
  },
  {
    id: 'generative-ai',
    title: 'Generative AI Solutions',
    description: 'Production-ready AI applications for text, image, code, audio, and structured generation.',
  },
  {
    id: 'conversational-ai',
    title: 'AI Assistants',
    description: 'Context-aware conversational assistants for support, knowledge, sales, and operations.',
  },
  {
    id: 'ai-automation',
    title: 'AI Automation',
    description: 'Intelligent automation for documents, APIs, scheduling, monitoring, and repeatable work.',
  },
  {
    id: 'smart-websites',
    title: 'Smart Websites',
    description: 'Intelligent, responsive websites with polished interfaces, automation-ready flows, and scalable architecture.',
  },
];

export const ScrollVideoHero = () => {
  const homeRef = useRef(null);
  const layerRef = useRef(null);
  const videoRef = useRef(null);
  const durationRef = useRef(10);
  const frameRef = useRef(null);
  const targetTimeRef = useRef(0);
  const prefersReducedMotionRef = useRef(false);

  const syncVideoToScroll = useCallback(() => {
    const home = homeRef.current;
    const layer = layerRef.current;
    const video = videoRef.current;

    if (!home || !layer) {
      return;
    }

    const rect = home.getBoundingClientRect();
    const sections = Array.from(home.querySelectorAll('section'));
    const homeScrollTop = window.pageYOffset + rect.top;
    const localScroll = Math.max(window.pageYOffset - homeScrollTop, 0);
    const isMobileViewport = window.innerWidth < 768;
    const shouldDisableSectionExitAnimation = prefersReducedMotionRef.current || isMobileViewport;
    let progress = 0;

    sections.forEach((section) => {
      const content = section.querySelector('[data-scroll-content]');
      const sideElements = Array.from(section.querySelectorAll('[data-scroll-side]'));

      if (!content) {
        return;
      }

      if (shouldDisableSectionExitAnimation) {
        const resetElement = (element) => {
          if (isMobileViewport && !prefersReducedMotionRef.current) {
            element.style.removeProperty('opacity');
            element.style.removeProperty('transform');
            element.style.removeProperty('filter');
            return;
          }

          element.style.opacity = '1';
          element.style.transform = 'none';
          element.style.filter = 'none';
        };

        resetElement(content);
        sideElements.forEach(resetElement);
        return;
      }

      const sectionDistance = (section.offsetTop - localScroll) / Math.max(window.innerHeight, 1);
      const distanceMagnitude = Math.min(Math.abs(sectionDistance), 1);
      const isCompactViewport = window.innerWidth < 1280 || window.innerHeight < 760;
      const opacity = Math.max(0, 1 - distanceMagnitude * (isCompactViewport ? 0.95 : 1.25));
      const scale = 1 - distanceMagnitude * (isCompactViewport ? 0.018 : 0.035);
      const blur = distanceMagnitude * (isCompactViewport ? 2.5 : 5);

      if (sideElements.length > 0) {
        content.style.opacity = '1';
        content.style.transform = 'none';
        content.style.filter = 'none';

        sideElements.forEach((element) => {
          const direction = element.dataset.scrollSide === 'left' ? -1 : 1;
          const translateX = isCompactViewport ? 0 : direction * distanceMagnitude * 120;
          const translateY = sectionDistance * (isCompactViewport ? 32 : 18);

          element.style.opacity = opacity.toFixed(3);
          element.style.transform = `translate3d(${translateX.toFixed(2)}px, ${translateY.toFixed(2)}px, 0) scale(${scale.toFixed(4)})`;
          element.style.filter = `blur(${blur.toFixed(2)}px)`;
        });
        return;
      }

      const translateLimit = isCompactViewport ? 42 : 90;
      const translateY = Math.max(-translateLimit, Math.min(sectionDistance * translateLimit, translateLimit));
      content.style.opacity = opacity.toFixed(3);
      content.style.transform = `translate3d(0, ${translateY.toFixed(2)}px, 0) scale(${scale.toFixed(4)})`;
      content.style.filter = `blur(${blur.toFixed(2)}px)`;
    });

    if (sections.length > 1) {
      const lastIndex = sections.length - 1;
      let activeIndex = lastIndex;

      for (let index = 0; index < lastIndex; index += 1) {
        if (localScroll < sections[index + 1].offsetTop) {
          activeIndex = index;
          break;
        }
      }

      if (activeIndex === lastIndex) {
        progress = 1;
      } else {
        const sectionStart = sections[activeIndex].offsetTop;
        const nextSectionStart = sections[activeIndex + 1].offsetTop;
        const sectionProgress = (localScroll - sectionStart) / Math.max(nextSectionStart - sectionStart, 1);
        progress = (activeIndex + Math.min(Math.max(sectionProgress, 0), 1)) / lastIndex;
      }
    }

    if (rect.top > 0) {
      layer.style.position = 'absolute';
      layer.style.top = '0';
      layer.style.bottom = 'auto';
    } else if (rect.bottom < window.innerHeight) {
      layer.style.position = 'absolute';
      layer.style.top = 'auto';
      layer.style.bottom = '0';
    } else {
      layer.style.position = 'fixed';
      layer.style.top = '0';
      layer.style.bottom = 'auto';
    }

    if (!video || video.readyState < 1 || !durationRef.current) {
      return;
    }

    const scaledProgress = progress * (VIDEO_SECTION_ANCHORS.length - 1);
    const lowerAnchorIndex = Math.min(
      Math.floor(scaledProgress),
      VIDEO_SECTION_ANCHORS.length - 1,
    );
    const upperAnchorIndex = Math.min(
      lowerAnchorIndex + 1,
      VIDEO_SECTION_ANCHORS.length - 1,
    );
    const anchorProgress = scaledProgress - lowerAnchorIndex;
    const videoProgress = VIDEO_SECTION_ANCHORS[lowerAnchorIndex]
      + (
        VIDEO_SECTION_ANCHORS[upperAnchorIndex]
        - VIDEO_SECTION_ANCHORS[lowerAnchorIndex]
      ) * anchorProgress;

    targetTimeRef.current = videoProgress * durationRef.current;

    const delta = targetTimeRef.current - video.currentTime;
    const nextTime = Math.abs(delta) > 1.8
      ? targetTimeRef.current
      : video.currentTime + delta * 0.18;

    if (Number.isFinite(nextTime) && Math.abs(video.currentTime - nextTime) > 0.012) {
      video.currentTime = nextTime;
    }
  }, []);

  useEffect(() => {
    const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const updateMotionPreference = () => {
      prefersReducedMotionRef.current = reducedMotionQuery.matches;
    };

    updateMotionPreference();
    reducedMotionQuery.addEventListener('change', updateMotionPreference);

    return () => {
      reducedMotionQuery.removeEventListener('change', updateMotionPreference);
    };
  }, []);

  useEffect(() => {
    const home = homeRef.current;

    if (!home) {
      return undefined;
    }

    let observer;

    const setMobileAppearance = () => {
      observer?.disconnect();

      const targets = Array.from(home.querySelectorAll('section')).flatMap((section) => {
        const sideElements = Array.from(section.querySelectorAll('[data-scroll-side]'));
        const content = section.querySelector('[data-scroll-content]');

        return sideElements.length > 0 ? sideElements : [content].filter(Boolean);
      });
      const canAnimateAppearance = window.innerWidth < 768 && !prefersReducedMotionRef.current;

      targets.forEach((target) => {
        target.classList.remove('home-mobile-appear', 'home-mobile-appear-visible');
      });

      if (!canAnimateAppearance) {
        return;
      }

      observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) {
            return;
          }

          entry.target.classList.add('home-mobile-appear-visible');
          observer.unobserve(entry.target);
        });
      }, {
        rootMargin: '0px 0px -14% 0px',
        threshold: 0.18,
      });

      targets.forEach((target, index) => {
        target.classList.add('home-mobile-appear');
        target.style.setProperty('--home-mobile-appear-delay', `${Math.min(index * 70, 220)}ms`);
        observer.observe(target);
      });
    };

    setMobileAppearance();
    window.addEventListener('resize', setMobileAppearance);

    return () => {
      observer?.disconnect();
      window.removeEventListener('resize', setMobileAppearance);
    };
  }, []);

  useEffect(() => {
    const runSyncLoop = () => {
      syncVideoToScroll();
      frameRef.current = window.requestAnimationFrame(runSyncLoop);
    };

    const video = videoRef.current;
    const handleLoadedMetadata = () => {
      if (video?.duration) {
        durationRef.current = video.duration;
      }
      syncVideoToScroll();
    };

    video?.addEventListener('loadedmetadata', handleLoadedMetadata);
    frameRef.current = window.requestAnimationFrame(runSyncLoop);

    return () => {
      video?.removeEventListener('loadedmetadata', handleLoadedMetadata);

      if (frameRef.current) {
        window.cancelAnimationFrame(frameRef.current);
      }
    };
  }, [syncVideoToScroll]);

  useEffect(() => {
    const html = document.documentElement;
    const previousScrollSnapType = html.style.scrollSnapType;
    const previousScrollPaddingTop = html.style.scrollPaddingTop;
    const previousOverscrollBehaviorY = html.style.overscrollBehaviorY;
    const applyScrollBehavior = () => {
      const canUseSnap = window.innerWidth >= 1024 && window.innerHeight >= 760;

      html.style.scrollSnapType = canUseSnap ? 'y mandatory' : 'none';
      html.style.scrollPaddingTop = canUseSnap ? '80px' : '0px';
      html.style.overscrollBehaviorY = canUseSnap ? 'contain' : 'auto';
    };

    applyScrollBehavior();
    window.addEventListener('resize', applyScrollBehavior);

    return () => {
      window.removeEventListener('resize', applyScrollBehavior);
      html.style.scrollSnapType = previousScrollSnapType;
      html.style.scrollPaddingTop = previousScrollPaddingTop;
      html.style.overscrollBehaviorY = previousOverscrollBehaviorY;
    };
  }, []);

  return (
    <div ref={homeRef} className="relative bg-slate-950">
      <div ref={layerRef} className="absolute inset-x-0 top-0 z-0 min-h-screen overflow-hidden">
        <video
          ref={videoRef}
          src={VIDEO_SRC}
          className="absolute inset-0 h-full w-full object-cover"
          muted
          playsInline
          preload="auto"
          aria-hidden="true"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-slate-950/65 via-slate-950/35 to-slate-950/80" />
      </div>

      <section id="home" className="relative z-10 flex min-h-screen snap-start snap-always items-center justify-center px-6 py-28 lg:px-8">
        <div data-scroll-content className="mx-auto max-w-5xl text-center will-change-[opacity,transform,filter]">
          <h1 className="text-[clamp(3.2rem,8.2vw,8rem)] font-light leading-[1.04] tracking-tight text-white xl:text-[clamp(7rem,10vw,10rem)]">
            <span className="home-hero-title-line block">Welcome to</span>
            <span className="home-hero-title-line home-hero-title-brand mt-2 block bg-gradient-to-r from-teal-300 via-cyan-200 to-teal-300 bg-clip-text font-extralight text-transparent">
              PRASADIKA AI
            </span>
          </h1>

          <p className="home-hero-copy mx-auto mt-8 max-w-4xl text-xl font-light leading-relaxed text-gray-100 md:text-2xl lg:text-3xl">
            We build original AI products and intelligent digital solutions that transform businesses and shape the future of technology.
          </p>
        </div>
      </section>

      <section id="why-choose-us" className="relative z-10 flex min-h-screen snap-start snap-always items-center px-6 py-24 lg:px-8">
        <div data-scroll-content className="mx-auto grid w-full max-w-7xl gap-10 will-change-[opacity,transform,filter] lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <div data-scroll-side="left" className="will-change-[opacity,transform,filter]">
            <h2 className="text-[clamp(3.25rem,8vw,6rem)] font-light leading-tight text-white">
              Why to Choose{' '}
              <span className="bg-gradient-to-r from-teal-300 to-cyan-300 bg-clip-text text-transparent">
                Prasadika AI
              </span>
            </h2>
            <p className="mt-6 max-w-2xl text-xl font-light leading-relaxed text-gray-200 md:text-2xl">
              We combine product thinking, engineering discipline, and practical AI research to build systems that work in the real world.
            </p>
          </div>

          <div data-scroll-side="right" className="grid gap-5 will-change-[opacity,transform,filter] sm:grid-cols-2">
            {whyChooseUs.map((item, index) => (
              <div
                key={item.title}
                className="group relative min-h-[240px] overflow-hidden rounded-lg border border-teal-300/15 bg-slate-950/[0.78] p-8 backdrop-blur-md transition-all duration-500 hover:-translate-y-2 hover:border-teal-200/50 hover:bg-slate-950/90 hover:shadow-2xl hover:shadow-cyan-500/20"
              >
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_15%_15%,rgba(45,212,191,0.22),transparent_34%),linear-gradient(135deg,rgba(20,184,166,0.10),transparent_48%,rgba(125,211,252,0.12))] opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                <div className="absolute -right-16 -top-16 h-36 w-36 rounded-full border border-teal-200/20 transition-all duration-700 group-hover:right-[-2rem] group-hover:top-[-2rem] group-hover:scale-125" />
                <div className="absolute bottom-0 left-0 h-1 w-0 bg-gradient-to-r from-teal-300 via-cyan-300 to-transparent transition-all duration-500 group-hover:w-full" />

                <div className="relative z-10 flex h-full flex-col justify-between">
                  <div className="mb-8 flex items-center justify-between">
                    <span className="text-sm font-light uppercase tracking-[0.28em] text-teal-100/70">
                      Reason {String(index + 1).padStart(2, '0')}
                    </span>
                    <span className="h-px w-16 bg-gradient-to-r from-teal-200/70 to-transparent transition-all duration-500 group-hover:w-24" />
                  </div>

                  <div>
                    <h3 className="text-3xl font-light text-white transition-colors duration-300 group-hover:text-teal-100">
                      {item.title}
                    </h3>
                    <p className="mt-5 text-base font-light leading-relaxed text-gray-300 transition-colors duration-300 group-hover:text-gray-100 md:text-lg">
                      {item.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="services" className="relative z-10 flex min-h-[86vh] snap-start snap-always items-start px-6 pb-14 pt-28 sm:pt-32 lg:px-8 lg:pb-16 lg:pt-36">
        <div data-scroll-content className="mx-auto w-full max-w-7xl will-change-[opacity,transform,filter]">
          <div data-scroll-side="left" className="mb-8 flex flex-col gap-4 will-change-[opacity,transform,filter] lg:mb-9">
            <div className="max-w-3xl">
              <h2 className="text-[clamp(3rem,7vw,5rem)] font-light leading-tight text-white">
                Our{' '}
                <span className="bg-gradient-to-r from-teal-300 to-cyan-300 bg-clip-text text-transparent">
                  Services
                </span>
              </h2>
              <p className="mt-4 text-lg font-light leading-relaxed text-gray-200 md:text-xl">
                From autonomous agents to dashboards, we design and engineer AI solutions that fit your operations and scale with your business.
              </p>
            </div>
          </div>

          <div data-scroll-side="right" className="flex flex-wrap items-stretch justify-center gap-4 will-change-[opacity,transform,filter]">
            {services.map((service, index) => (
              <Link
                key={service.title}
                to={`/services#${service.id}`}
                className="group relative min-h-[190px] w-full overflow-hidden rounded-lg border border-teal-300/15 bg-slate-950/[0.78] p-6 backdrop-blur-md transition-all duration-500 hover:-translate-y-2 hover:border-teal-200/50 hover:bg-slate-950/90 hover:shadow-2xl hover:shadow-cyan-500/20 md:w-[calc(50%-0.5rem)] lg:w-[calc(33.333%-0.667rem)]"
              >
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_15%_15%,rgba(45,212,191,0.22),transparent_34%),linear-gradient(135deg,rgba(20,184,166,0.10),transparent_48%,rgba(125,211,252,0.12))] opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                <div className="absolute -right-16 -top-16 h-36 w-36 rounded-full border border-teal-200/20 transition-all duration-700 group-hover:right-[-2rem] group-hover:top-[-2rem] group-hover:scale-125" />
                <div className="absolute bottom-0 left-0 h-1 w-0 bg-gradient-to-r from-teal-300 via-cyan-300 to-transparent transition-all duration-500 group-hover:w-full" />

                <div className="relative z-10 flex h-full flex-col justify-between">
                  <div className="mb-5 flex items-center justify-between">
                    <span className="text-xs font-light uppercase tracking-[0.26em] text-teal-100/70">
                      Service {String(index + 1).padStart(2, '0')}
                    </span>
                    <span className="h-px w-12 bg-gradient-to-r from-teal-200/70 to-transparent transition-all duration-500 group-hover:w-20" />
                  </div>

                  <div>
                    <h3 className="text-2xl font-light text-white transition-colors duration-300 group-hover:text-teal-100">
                      {service.title}
                    </h3>
                    <p className="mt-3 text-sm font-light leading-relaxed text-gray-300 transition-colors duration-300 group-hover:text-gray-100 md:text-base">
                      {service.description}
                    </p>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section id="start-project" className="relative z-10 flex min-h-screen snap-start snap-always items-center justify-center px-6 py-24 lg:px-8">
        <div data-scroll-content className="mx-auto max-w-4xl text-center will-change-[opacity,transform,filter]">
          <h2 className="text-[clamp(3.25rem,8vw,6rem)] font-light leading-tight text-white">
            Ready to transform your business with AI?
          </h2>
          <p className="mx-auto mt-6 max-w-3xl text-xl font-light leading-relaxed text-gray-200 md:text-2xl">
            Tell us what you want to automate, understand, or create. We will help turn it into a practical AI product or workflow.
          </p>
        </div>
      </section>
    </div>
  );
};

export default ScrollVideoHero;
