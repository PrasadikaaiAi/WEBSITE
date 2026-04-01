import React from 'react';
import { Rocket, Users, Shield, TrendingUp, Layers, CheckCircle } from 'lucide-react';

export const WhyChooseUsSection = () => {
  const features = [
    {
      icon: Rocket,
      title: 'We Build Our Own AI Products',
      description: 'Original AI solutions developed in-house, not white-labeled or third-party integrations',
      color: 'cyan'
    },
    {
      icon: TrendingUp,
      title: 'Innovation-Driven Approach',
      description: 'Constantly pushing boundaries with latest AI research and cutting-edge technology',
      color: 'violet'
    },
    {
      icon: Layers,
      title: 'Scalable & Future-Ready Solutions',
      description: 'Built to grow with your business and adapt to evolving technological landscapes',
      color: 'cyan'
    },
    {
      icon: Users,
      title: 'Strong Product Thinking',
      description: 'User-centric design and development that prioritizes real-world usability',
      color: 'violet'
    },
    {
      icon: CheckCircle,
      title: 'User-Focused Design',
      description: 'Intuitive interfaces and experiences that delight users and drive adoption',
      color: 'cyan'
    },
    {
      icon: Shield,
      title: 'Reliable & Intelligent Systems',
      description: 'Enterprise-grade reliability with intelligent automation and smart decision-making',
      color: 'violet'
    }
  ];

  return (
    <section id="why-choose-us" className="relative py-24 lg:py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-slate-950 via-slate-900/50 to-slate-950"></div>
      <div className="absolute top-1/3 -right-48 w-96 h-96 bg-violet-500/10 rounded-full blur-3xl"></div>
      <div className="absolute bottom-1/3 -left-48 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl"></div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16 lg:mb-20">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-light text-white mb-6">
            Why Choose <span className="bg-gradient-to-r from-cyan-400 to-violet-400 bg-clip-text text-transparent">PRASADIKA</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-cyan-400 to-violet-500 mx-auto mb-8"></div>
          <p className="max-w-3xl mx-auto text-lg lg:text-xl text-gray-300 font-light">
            We're not just another AI company. Here's what sets us apart
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="group relative bg-slate-900/40 backdrop-blur-sm border border-cyan-500/10 rounded-xl p-6 lg:p-8 hover:border-cyan-500/30 transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl hover:shadow-cyan-500/20"
            >
              {/* Glow Effect */}
              <div className={`absolute inset-0 bg-gradient-to-br ${
                feature.color === 'cyan' ? 'from-cyan-500/5 to-transparent' : 'from-violet-500/5 to-transparent'
              } rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500`}></div>

              <div className="relative z-10">
                {/* Icon */}
                <div className={`w-14 h-14 bg-gradient-to-br ${
                  feature.color === 'cyan' 
                    ? 'from-cyan-500/20 to-cyan-500/10' 
                    : 'from-violet-500/20 to-violet-500/10'
                } rounded-lg flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-300`}>
                  <feature.icon className={`w-7 h-7 ${
                    feature.color === 'cyan' ? 'text-cyan-400' : 'text-violet-400'
                  }`} />
                </div>

                {/* Content */}
                <h3 className="text-xl font-light text-white mb-3 group-hover:text-cyan-400 transition-colors duration-300">
                  {feature.title}
                </h3>
                <p className="text-gray-400 font-light leading-relaxed">
                  {feature.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="mt-16 text-center">
          <div className="inline-block bg-gradient-to-r from-cyan-500/10 to-violet-500/10 border border-cyan-500/20 rounded-2xl p-8 lg:p-12 backdrop-blur-sm">
            <h3 className="text-2xl lg:text-3xl font-light text-white mb-4">
              Ready to transform your business with AI?
            </h3>
            <p className="text-gray-300 font-light mb-6 max-w-2xl mx-auto">
              Join forward-thinking companies that trust PRASADIKA for their AI needs
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUsSection;
