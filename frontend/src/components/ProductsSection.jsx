import React from 'react';
import { Button } from './ui/button';
import { ArrowRight, Eye, Bot, BarChart3, Mic } from 'lucide-react';

export const ProductsSection = () => {
  const products = [
    {
      name: 'PRASADIKA Vision AI',
      category: 'Computer Vision',
      description: 'Intelligent visual recognition and monitoring solution that transforms how businesses understand and analyze visual data',
      icon: Eye,
      image: 'https://images.unsplash.com/photo-1647356191320-d7a1f80ca777',
      gradient: 'from-cyan-500/20 to-violet-500/20'
    },
    {
      name: 'PRASADIKA Assist',
      category: 'AI Assistant',
      description: 'Smart AI assistant for productivity and workflow automation that helps teams work smarter and faster',
      icon: Bot,
      image: 'https://images.unsplash.com/photo-1645839072940-bb2a4f189ed3',
      gradient: 'from-violet-500/20 to-purple-500/20'
    },
    {
      name: 'PRASADIKA Insights',
      category: 'Analytics Platform',
      description: 'AI analytics platform for intelligent decisions and forecasting that turns data into actionable insights',
      icon: BarChart3,
      image: 'https://images.unsplash.com/photo-1644088379091-d574269d422f',
      gradient: 'from-cyan-500/20 to-blue-500/20'
    },
    {
      name: 'PRASADIKA Voice',
      category: 'Voice AI',
      description: 'Conversational voice AI for business and customer interaction that delivers natural, intelligent conversations',
      icon: Mic,
      image: 'https://images.pexels.com/photos/17483870/pexels-photo-17483870.png',
      gradient: 'from-purple-500/20 to-pink-500/20'
    }
  ];

  return (
    <section id="products" className="relative py-24 lg:py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-slate-950"></div>
      <div className="absolute top-0 right-0 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-violet-500/10 rounded-full blur-3xl"></div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16 lg:mb-20">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-light text-white mb-6">
            Our <span className="bg-gradient-to-r from-cyan-400 to-violet-400 bg-clip-text text-transparent">Products</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-cyan-400 to-violet-500 mx-auto mb-8"></div>
          <p className="max-w-3xl mx-auto text-lg lg:text-xl text-gray-300 font-light">
            Cutting-edge AI solutions designed to transform your business
          </p>
        </div>

        {/* Products Grid */}
        <div className="grid md:grid-cols-2 gap-8 lg:gap-10">
          {products.map((product, index) => (
            <div
              key={index}
              className="group relative bg-slate-900/40 backdrop-blur-sm border border-cyan-500/10 rounded-2xl overflow-hidden hover:border-cyan-500/30 transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl hover:shadow-cyan-500/20"
            >
              {/* Product Image */}
              <div className="relative h-48 overflow-hidden">
                <div 
                  className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
                  style={{ backgroundImage: `url(${product.image})` }}
                ></div>
                <div className={`absolute inset-0 bg-gradient-to-br ${product.gradient} mix-blend-overlay`}></div>
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/50 to-transparent"></div>
                
                {/* Icon */}
                <div className="absolute top-4 right-4 w-12 h-12 bg-slate-900/80 backdrop-blur-sm border border-cyan-500/20 rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                  <product.icon className="w-6 h-6 text-cyan-400" />
                </div>
              </div>

              {/* Product Content */}
              <div className="p-6 lg:p-8">
                <div className="mb-3">
                  <span className="inline-block px-3 py-1 bg-cyan-500/10 border border-cyan-500/20 rounded-full text-xs font-light text-cyan-400">
                    {product.category}
                  </span>
                </div>
                <h3 className="text-2xl font-light text-white mb-3 group-hover:text-cyan-400 transition-colors duration-300">
                  {product.name}
                </h3>
                <p className="text-gray-400 font-light leading-relaxed mb-6">
                  {product.description}
                </p>
                <Button
                  variant="ghost"
                  className="text-cyan-400 hover:text-cyan-300 hover:bg-cyan-500/10 p-0 h-auto font-light group/btn"
                >
                  Learn More
                  <ArrowRight className="ml-2 w-4 h-4 group-hover/btn:translate-x-1 transition-transform duration-300" />
                </Button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProductsSection;
