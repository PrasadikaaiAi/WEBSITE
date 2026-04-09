import React from 'react';
import { Lightbulb, Target, Zap } from 'lucide-react';

export const AboutSection = () => {
  const highlights = [
    {
      icon: Lightbulb,
      title: 'Innovation First',
      description: 'We push boundaries with cutting-edge AI technology and creative solutions'
    },
    {
      icon: Target,
      title: 'Product-Led Thinking',
      description: 'Every solution we build is designed with user experience and real-world impact in mind'
    },
    {
      icon: Zap,
      title: 'Real-World AI Impact',
      description: 'Our products deliver measurable results that transform businesses and industries'
    }
  ];

  return (
    <section id="about" className="relative py-24 lg:py-32 overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 bg-gradient-to-b from-slate-950 via-slate-900/50 to-slate-950"></div>
      <div className="absolute top-1/2 left-1/4 w-96 h-96 bg-violet-500/10 rounded-full blur-3xl"></div>
      
      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16 lg:mb-20">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-light text-white mb-6">
            About <span className="bg-gradient-to-r from-cyan-400 to-violet-400 bg-clip-text text-transparent">PRASADIKA AI</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-cyan-400 to-violet-500 mx-auto mb-8"></div>
        </div>

        {/* Main Content */}
        <div className="max-w-4xl mx-auto">
          {/* Mission & Vision */}
          <div className="bg-slate-900/30 backdrop-blur-xl border border-teal-500/10 rounded-2xl p-8 lg:p-12 mb-12 hover:border-teal-500/30 transition-all duration-500 hover:shadow-2xl hover:shadow-teal-500/10">
            <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
              <div>
                <h3 className="text-2xl font-light text-teal-400 mb-4">Our Mission</h3>
                <p className="text-gray-300 font-light leading-relaxed">
                  To build original AI products and smart systems that solve real-world challenges, empowering businesses and individuals with intelligent, scalable solutions.
                </p>
              </div>
              <div>
                <h3 className="text-2xl font-light text-teal-300 mb-4">Our Vision</h3>
                <p className="text-gray-300 font-light leading-relaxed">
                  To be a global leader in AI innovation, creating next-generation products that shape the future of technology and transform how the world works.
                </p>
              </div>
            </div>
          </div>

          {/* Company Description */}
          <div className="text-center mb-16">
            <p className="text-lg lg:text-xl text-gray-300 font-light leading-relaxed mb-6">
              PRASADIKA AI is a visionary AI company focused on building original AI products, smart systems, and next-generation solutions. We don't just adapt technology—we create it.
            </p>
            <p className="text-lg lg:text-xl text-gray-400 font-light leading-relaxed">
              Our team combines deep technical expertise with product-led thinking to deliver intelligent solutions that are scalable, reliable, and designed for real-world impact.
            </p>
          </div>

          {/* Highlights Grid */}
          <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
            {highlights.map((item, index) => (
              <div
                key={index}
                className="group bg-slate-900/40 backdrop-blur-sm border border-teal-500/10 rounded-xl p-6 hover:border-teal-500/30 transition-all duration-500 hover:-translate-y-2 hover:shadow-xl hover:shadow-teal-500/20"
              >
                <div className="w-14 h-14 bg-gradient-to-br from-teal-500/20 to-teal-600/20 rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                  <item.icon className="w-7 h-7 text-teal-400" />
                </div>
                <h4 className="text-xl font-light text-white mb-3">{item.title}</h4>
                <p className="text-gray-400 font-light leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
