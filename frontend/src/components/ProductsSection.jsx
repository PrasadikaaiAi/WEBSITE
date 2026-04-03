import React from 'react';
import { Sparkles, Rocket } from 'lucide-react';

export const ProductsSection = () => {
  return (
    <section id="products" className="relative py-24 lg:py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-slate-950"></div>
      <div className="absolute top-0 right-0 w-96 h-96 bg-teal-500/10 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-teal-600/10 rounded-full blur-3xl"></div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16 lg:mb-20">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-light text-white mb-6">
            Our <span className="bg-gradient-to-r from-teal-400 to-teal-300 bg-clip-text text-transparent">Products</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-teal-400 to-teal-600 mx-auto mb-8"></div>
          <p className="max-w-3xl mx-auto text-lg lg:text-xl text-gray-300 font-light">
            Cutting-edge AI solutions designed to transform your business
          </p>
        </div>

        {/* Coming Soon Content */}
        <div className="max-w-4xl mx-auto">
          <div className="relative bg-slate-900/40 backdrop-blur-xl border border-teal-500/10 rounded-3xl p-12 lg:p-16 text-center hover:border-teal-500/30 transition-all duration-500 hover:shadow-2xl hover:shadow-teal-500/20">
            {/* Background Glow */}
            <div className="absolute inset-0 bg-gradient-to-br from-teal-500/5 via-transparent to-teal-600/5 rounded-3xl"></div>
            
            {/* Icons */}
            <div className="relative z-10 flex justify-center mb-8">
              <div className="relative">
                <div className="w-24 h-24 bg-gradient-to-br from-teal-500/20 to-teal-600/20 rounded-full flex items-center justify-center animate-pulse">
                  <Rocket className="w-12 h-12 text-teal-400" />
                </div>
                <div className="absolute -top-2 -right-2 w-8 h-8 bg-gradient-to-br from-teal-400 to-teal-600 rounded-full flex items-center justify-center">
                  <Sparkles className="w-5 h-5 text-white" />
                </div>
              </div>
            </div>

            {/* Content */}
            <div className="relative z-10 space-y-6">
              <h3 className="text-3xl md:text-4xl lg:text-5xl font-light text-white mb-4">
                Stay Tuned!
              </h3>
              <p className="text-xl md:text-2xl text-teal-400 font-light mb-6">
                We're bringing something interesting
              </p>
              <p className="max-w-2xl mx-auto text-lg text-gray-400 font-light leading-relaxed">
                Our team is hard at work developing innovative AI solutions that will revolutionize how you work. Exciting products are coming soon that will transform your business operations.
              </p>
              
              {/* Decorative Elements */}
              <div className="flex justify-center items-center space-x-2 pt-8">
                <div className="w-2 h-2 bg-teal-400 rounded-full animate-pulse"></div>
                <div className="w-2 h-2 bg-teal-400 rounded-full animate-pulse" style={{ animationDelay: '0.2s' }}></div>
                <div className="w-2 h-2 bg-teal-400 rounded-full animate-pulse" style={{ animationDelay: '0.4s' }}></div>
              </div>
            </div>
          </div>

          {/* Additional Info Cards */}
          <div className="grid md:grid-cols-3 gap-6 mt-12">
            <div className="bg-slate-900/40 backdrop-blur-sm border border-teal-500/10 rounded-xl p-6 text-center hover:border-teal-500/30 transition-all duration-300">
              <div className="text-3xl font-light text-teal-400 mb-2">4+</div>
              <div className="text-sm text-gray-400 font-light">Products in Development</div>
            </div>
            <div className="bg-slate-900/40 backdrop-blur-sm border border-teal-500/10 rounded-xl p-6 text-center hover:border-teal-500/30 transition-all duration-300">
              <div className="text-3xl font-light text-teal-400 mb-2">2024</div>
              <div className="text-sm text-gray-400 font-light">Expected Launch Year</div>
            </div>
            <div className="bg-slate-900/40 backdrop-blur-sm border border-teal-500/10 rounded-xl p-6 text-center hover:border-teal-500/30 transition-all duration-300">
              <div className="text-3xl font-light text-teal-400 mb-2">AI Powered</div>
              <div className="text-sm text-gray-400 font-light">Next-Gen Solutions</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProductsSection;
