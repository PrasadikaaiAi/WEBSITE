import React from 'react';
import { ArrowDownRight, Sparkles } from 'lucide-react';

export const ProductsSection = () => {
  return (
    <section
      id="products"
      className="relative flex min-h-screen items-center overflow-hidden bg-[#020817] pb-20 pt-32 lg:pb-24 lg:pt-40"
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_76%_48%,rgba(20,184,166,0.2),transparent_30%),radial-gradient(circle_at_14%_18%,rgba(14,165,233,0.12),transparent_24%),linear-gradient(180deg,rgba(2,8,23,0.25),#020617_92%)]" />
      <div className="product-scan pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-teal-300/80 to-transparent" />

      <span className="font-changa-one pointer-events-none absolute -left-8 bottom-0 whitespace-nowrap text-[17vw] leading-none text-white/[0.025]">
        COMING SOON
      </span>

      <div className="relative z-10 mx-auto grid w-full min-w-0 max-w-7xl items-center gap-14 px-6 lg:grid-cols-[0.9fr_1.1fr] lg:gap-4 lg:px-8">
        <div className="product-copy-enter relative z-20 min-w-0">
          <div className="product-text-step mb-7 flex min-w-0 flex-wrap items-center gap-4">
            <span className="h-px w-12 bg-teal-300" />
            <span className="min-w-0 text-xs font-semibold uppercase tracking-[0.24em] text-teal-200/70 sm:tracking-[0.38em]">
              Prasadika product lab
            </span>
          </div>

          <div className="product-text-step relative">
            <Sparkles
              className="product-spark absolute -left-2 -top-5 h-7 w-7 text-cyan-300 md:-left-8 md:h-9 md:w-9"
              aria-hidden="true"
            />
            <h1 className="font-changa-one leading-[0.78] tracking-[-0.045em]">
              <span className="block bg-gradient-to-r from-white via-white to-teal-100 bg-clip-text text-[clamp(3.6rem,17vw,9rem)] text-transparent">
                STAY
              </span>
              <span className="block text-[clamp(3.6rem,17vw,9rem)] text-transparent [-webkit-text-stroke:2px_rgba(94,234,212,0.9)]">
                TUNED
              </span>
            </h1>
            <span className="font-changa-one absolute -right-2 bottom-1 text-[clamp(3.5rem,14vw,8rem)] text-teal-300 sm:right-3 lg:-right-3">
              !
            </span>
          </div>

          <p className="product-text-step mt-9 max-w-lg text-lg font-light leading-relaxed text-slate-300 md:text-xl">
            Something intelligent is taking shape behind the scenes. We are building original AI products designed
            to turn ambitious ideas into useful, everyday experiences.
          </p>

          <div className="product-text-step mt-9 flex min-w-0 flex-col items-start gap-5 sm:flex-row sm:flex-wrap sm:items-center">
            <div className="flex items-center gap-3 rounded-full border border-teal-200/20 bg-teal-300/[0.07] px-5 py-3 backdrop-blur-md">
              <span className="relative flex h-3 w-3">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-teal-300 opacity-70" />
                <span className="relative inline-flex h-3 w-3 rounded-full bg-teal-300" />
              </span>
              <span className="text-xs font-semibold uppercase tracking-[0.24em] text-teal-100">
                In development
              </span>
            </div>

            <div className="flex min-w-0 items-center gap-2 text-sm text-slate-400">
              <span>Next signal incoming</span>
              <ArrowDownRight className="h-4 w-4 text-teal-300" aria-hidden="true" />
            </div>
          </div>
        </div>

        <div className="product-stage-enter relative mx-auto flex w-full min-w-0 max-w-2xl items-center justify-center">
          <div className="product-orbit absolute h-[72%] w-[72%] rounded-full border border-dashed border-teal-200/20" />
          <div className="absolute h-[55%] w-[55%] rounded-full border border-cyan-200/10" />
          <div className="absolute h-[68%] w-[68%] rounded-full bg-teal-400/10 blur-3xl" />

          <span className="product-orbit-dot absolute left-[8%] top-[25%] h-3 w-3 rounded-full bg-teal-300 shadow-[0_0_22px_rgba(94,234,212,0.9)]" />
          <span className="product-orbit-dot-reverse absolute bottom-[19%] right-[9%] h-2 w-2 rounded-full bg-cyan-300 shadow-[0_0_18px_rgba(103,232,249,0.9)]" />

          <img
            src="/images/product-stay-tuned-character.png"
            alt="Friendly AI character holding a Stay Tuned sign"
            className="product-character relative z-10 w-full max-w-[24rem] object-contain drop-shadow-[0_42px_55px_rgba(0,0,0,0.55)] sm:max-w-[34rem] lg:max-w-[42rem]"
          />
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 z-20 overflow-hidden border-y border-teal-200/10 bg-teal-300/[0.035] py-3 backdrop-blur-sm">
        <div className="product-ticker font-changa-one flex w-max items-center gap-7 whitespace-nowrap text-sm tracking-[0.22em] text-teal-100/55">
          <span>ORIGINAL AI PRODUCTS</span><span className="text-teal-300">✦</span>
          <span>BUILT WITH PURPOSE</span><span className="text-teal-300">✦</span>
          <span>LAUNCHING SOON</span><span className="text-teal-300">✦</span>
          <span>ORIGINAL AI PRODUCTS</span><span className="text-teal-300">✦</span>
          <span>BUILT WITH PURPOSE</span><span className="text-teal-300">✦</span>
          <span>LAUNCHING SOON</span><span className="text-teal-300">✦</span>
        </div>
      </div>
    </section>
  );
};

export default ProductsSection;
