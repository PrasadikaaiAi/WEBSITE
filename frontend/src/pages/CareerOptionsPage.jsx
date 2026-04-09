import React from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { ArrowLeft, Sparkles, Briefcase, ExternalLink, ArrowRight } from 'lucide-react';
import { Button } from '../components/ui/button';
import { openings, slugify } from '../data/openings';



const CareerOptionsPage = () => {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-900/50 to-slate-950">
      <Navbar />

      {/* ── Hero ── */}
      <section className="relative py-24 lg:py-32 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-slate-950 via-slate-900/50 to-slate-950"></div>
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-teal-500/10 rounded-full blur-3xl"></div>

        {/* Back link — left aligned */}
        <div className="relative z-10 max-w-5xl mx-auto px-6 lg:px-8 mb-6">
          <Link
            to="/careers"
            className="inline-flex items-center space-x-2 text-teal-400 hover:text-teal-300 font-light text-sm transition-colors duration-200"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Careers</span>
          </Link>
        </div>

        <div className="relative z-10 max-w-5xl mx-auto px-6 lg:px-8 text-center">
          {/* Badge */}
          <div className="inline-flex items-center space-x-2 px-4 py-2 rounded-full bg-teal-500/15 border border-teal-500/30 backdrop-blur-sm mb-8">
            <Sparkles className="w-4 h-4 text-teal-400" />
            <span className="text-sm font-light text-teal-300">Now Accepting Applications</span>
          </div>

          {/* Main heading */}
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-light text-white mb-4">
            Career{' '}
            <span className="bg-gradient-to-r from-teal-400 to-teal-300 bg-clip-text text-transparent">
              Options
            </span>
          </h1>

          {/* Underline bar */}
          <div className="w-24 h-1 bg-gradient-to-r from-teal-400 to-teal-600 mx-auto mt-6"></div>
        </div>
      </section>

      {/* ── Current Openings ── */}
      <section className="relative py-8 pb-28">
        <div className="max-w-5xl mx-auto px-6 lg:px-8">
          {/* Section heading */}
          <div className="flex items-center space-x-3 mb-12">
            <Briefcase className="w-6 h-6 text-teal-400" />
            <h2 className="text-3xl md:text-4xl font-light text-white">
              Current <span className="bg-gradient-to-r from-teal-400 to-teal-300 bg-clip-text text-transparent">Openings</span>
            </h2>
          </div>

          {/* Openings list */}
          <div className="space-y-6">
            {openings.map((job, i) => (
              <Link
                key={i}
                to={`/apply/${slugify(job.title)}`}
                className="group relative bg-slate-800/70 backdrop-blur-xl border border-teal-500/25 rounded-2xl p-6 lg:p-8 hover:border-teal-500/55 transition-all duration-500 hover:shadow-2xl hover:shadow-teal-500/15 hover:-translate-y-1 block"
              >
                {/* Subtle gradient on hover */}
                <div className="absolute inset-0 bg-gradient-to-br from-teal-500/0 to-teal-600/0 group-hover:from-teal-500/5 group-hover:to-teal-600/5 rounded-2xl transition-all duration-500" />

                <div className="relative z-10 flex flex-col gap-3">
                  {/* Badges */}
                  <div className="flex items-center flex-wrap gap-2">
                    <span className="px-3 py-1 bg-teal-500/15 border border-teal-500/30 rounded-full text-xs text-teal-300 font-light">
                      {job.type}
                    </span>
                    <span className="px-3 py-1 bg-slate-700/70 border border-slate-600/60 rounded-full text-xs text-gray-200 font-light">
                      {job.domain}
                    </span>
                  </div>

                  <div className="flex items-center justify-between gap-4">
                    <h3 className="text-2xl font-light text-white group-hover:text-teal-100 transition-colors duration-300">
                      {job.title}
                    </h3>
                    <span className="flex-shrink-0 flex items-center gap-1.5 text-teal-400 group-hover:text-teal-300 text-sm font-light transition-colors duration-300">
                      <span>Apply Now</span>
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" />
                    </span>
                  </div>

                </div>
              </Link>
            ))}
          </div>

          {/* Bottom CTA */}
          <div className="mt-16 text-center">
            <div className="bg-slate-800/70 backdrop-blur-xl border border-teal-500/25 rounded-2xl p-8 lg:p-12 hover:border-teal-500/50 transition-all duration-500">
              <p className="text-gray-100 font-light text-lg mb-2">
                Don't see your role listed?
              </p>
              <p className="text-gray-200 font-light mb-8">
                We're always open to exceptional talent. Reach out and tell us what you bring to the table.
              </p>
              <Link to="/contact">
                <Button
                  size="lg"
                  variant="outline"
                  className="border-2 border-teal-500/40 hover:border-teal-400 bg-transparent hover:bg-teal-500/10 text-white font-normal px-8 py-5 text-base rounded-xl transition-all duration-300 hover:scale-105 backdrop-blur-sm group"
                >
                  Contact Us
                  <ExternalLink className="ml-2 w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-300" />
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default CareerOptionsPage;
