import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import { Button } from './ui/button';

export const TestimonialsSection = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const testimonials = [
    {
      name: 'Rajesh Kumar',
      role: 'CEO',
      company: 'TechVision Solutions',
      feedback: 'PRASADIKA\'s AI products have revolutionized our operations. Their Vision AI solution increased our efficiency by 40% and the support has been exceptional.',
      avatar: 'RK'
    },
    {
      name: 'Sarah Chen',
      role: 'Head of Innovation',
      company: 'Digital Dynamics',
      feedback: 'Working with PRASADIKA has been transformative. Their AI Assist platform streamlined our workflows and their team\'s expertise is unmatched in the industry.',
      avatar: 'SC'
    },
    {
      name: 'Amit Patel',
      role: 'CTO',
      company: 'DataFlow Analytics',
      feedback: 'PRASADIKA Insights gave us the competitive edge we needed. The platform\'s forecasting accuracy and real-time analytics have been game-changing for our business.',
      avatar: 'AP'
    },
    {
      name: 'Michael Rodriguez',
      role: 'Product Director',
      company: 'VoiceTech Inc',
      feedback: 'The conversational AI from PRASADIKA Voice has elevated our customer experience to new heights. Natural, intelligent, and incredibly reliable.',
      avatar: 'MR'
    },
    {
      name: 'Priya Sharma',
      role: 'Founder',
      company: 'SmartOps AI',
      feedback: 'PRASADIKA doesn\'t just deliver products—they deliver solutions. Their innovation-first approach and commitment to excellence make them our trusted AI partner.',
      avatar: 'PS'
    }
  ];

  const nextTestimonial = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  const currentTestimonial = testimonials[currentIndex];

  return (
    <section id="testimonials" className="relative py-24 lg:py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-slate-950"></div>
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-violet-500/10 rounded-full blur-3xl"></div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16 lg:mb-20">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-light text-white mb-6">
            Client <span className="bg-gradient-to-r from-cyan-400 to-violet-400 bg-clip-text text-transparent">Testimonials</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-cyan-400 to-violet-500 mx-auto mb-8"></div>
          <p className="max-w-3xl mx-auto text-lg lg:text-xl text-gray-300 font-light">
            Hear from our satisfied clients and partners
          </p>
        </div>

        {/* Testimonial Slider */}
        <div className="max-w-4xl mx-auto">
          <div className="relative bg-slate-900/40 backdrop-blur-xl border border-cyan-500/10 rounded-2xl p-8 lg:p-12 hover:border-cyan-500/30 transition-all duration-500 hover:shadow-2xl hover:shadow-cyan-500/10">
            {/* Quote Icon */}
            <div className="absolute top-6 left-6 w-16 h-16 bg-gradient-to-br from-cyan-500/20 to-violet-500/20 rounded-full flex items-center justify-center">
              <Quote className="w-8 h-8 text-cyan-400" />
            </div>

            {/* Content */}
            <div className="pt-12">
              <p className="text-xl lg:text-2xl text-gray-200 font-light leading-relaxed mb-8 min-h-[120px]">
                "{currentTestimonial.feedback}"
              </p>

              {/* Author Info */}
              <div className="flex items-center space-x-4">
                <div className="w-14 h-14 bg-gradient-to-br from-cyan-500 to-violet-600 rounded-full flex items-center justify-center">
                  <span className="text-white font-normal text-lg">{currentTestimonial.avatar}</span>
                </div>
                <div>
                  <h4 className="text-lg font-normal text-white">{currentTestimonial.name}</h4>
                  <p className="text-gray-400 font-light">{currentTestimonial.role}, {currentTestimonial.company}</p>
                </div>
              </div>
            </div>

            {/* Navigation Buttons */}
            <div className="flex items-center justify-between mt-8 pt-8 border-t border-cyan-500/10">
              <Button
                onClick={prevTestimonial}
                variant="ghost"
                className="text-cyan-400 hover:text-cyan-300 hover:bg-cyan-500/10 rounded-lg group"
              >
                <ChevronLeft className="w-5 h-5 mr-1 group-hover:-translate-x-1 transition-transform duration-300" />
                Previous
              </Button>

              {/* Dots Indicator */}
              <div className="flex space-x-2">
                {testimonials.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentIndex(index)}
                    className={`w-2 h-2 rounded-full transition-all duration-300 ${
                      index === currentIndex 
                        ? 'w-8 bg-gradient-to-r from-cyan-400 to-violet-500' 
                        : 'bg-gray-600 hover:bg-gray-500'
                    }`}
                  />
                ))}
              </div>

              <Button
                onClick={nextTestimonial}
                variant="ghost"
                className="text-cyan-400 hover:text-cyan-300 hover:bg-cyan-500/10 rounded-lg group"
              >
                Next
                <ChevronRight className="w-5 h-5 ml-1 group-hover:translate-x-1 transition-transform duration-300" />
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
