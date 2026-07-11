import React from 'react';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from './ui/accordion';

export const FAQSection = () => {
  const faqs = [
    {
      question: 'What does PRASADIKA AI do?',
      answer: 'PRASADIKA AI is an AI company that develops its own original AI products and intelligent digital solutions. We focus on building next-generation AI systems across computer vision, conversational AI, analytics, and automation to help businesses transform and scale.'
    },
    {
      question: 'What kind of AI products do you build?',
      answer: 'We build a comprehensive suite of AI products including Vision AI for visual recognition and monitoring, AI Assist for productivity automation, Insights for analytics and forecasting, and Voice AI for conversational interfaces. Each product is designed to solve real-world business challenges.'
    },
    {
      question: 'Do you offer custom AI solutions?',
      answer: 'Yes, while we have our flagship products, we also work with select clients to develop custom AI solutions tailored to specific business needs. Our team combines deep technical expertise with product thinking to create bespoke intelligent systems.'
    },
    {
      question: 'Which industries can use your products?',
      answer: 'Our AI products are designed to be versatile and can benefit multiple industries including retail, healthcare, finance, manufacturing, customer service, and more. We work with businesses of all sizes—from startups to enterprises—across various sectors.'
    },
    {
      question: 'How can we contact your team?',
      answer: 'You can reach us through our contact form on this website, email us at prasadikaai@gmail.com, or call us at +91-93528 34013. Our team based in New Delhi, India is ready to discuss how our AI solutions can help transform your business.'
    },
    {
      question: 'Are your products scalable for businesses?',
      answer: 'Absolutely. Scalability is built into the core of every PRASADIKA AI product. Our solutions are designed to grow with your business, handling everything from small-scale deployments to enterprise-level operations with millions of transactions.'
    }
  ];

  return (
    <section id="faq" className="relative overflow-hidden pb-24 pt-32 lg:pb-32 lg:pt-40">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-slate-950 via-slate-900/50 to-slate-950"></div>
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-teal-500/10 rounded-full blur-3xl"></div>

      <div className="relative z-10 max-w-4xl mx-auto px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16 lg:mb-20">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-light text-white mb-6">
            Frequently Asked <span className="bg-gradient-to-r from-teal-400 to-teal-300 bg-clip-text text-transparent">Questions</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-teal-400 to-teal-600 mx-auto mb-8"></div>
          <p className="max-w-2xl mx-auto text-lg lg:text-xl text-gray-300 font-light">
            Everything you need to know about PRASADIKA AI and our AI solutions
          </p>
        </div>

        {/* FAQ Accordion */}
        <Accordion type="single" collapsible className="space-y-4">
          {faqs.map((faq, index) => (
            <AccordionItem 
              key={index} 
              value={`item-${index}`}
              className="bg-slate-900/40 backdrop-blur-sm border border-teal-500/10 rounded-xl px-6 hover:border-teal-500/30 transition-all duration-300 data-[state=open]:border-teal-500/40 data-[state=open]:shadow-lg data-[state=open]:shadow-teal-500/10"
            >
              <AccordionTrigger className="text-left text-lg font-light text-white hover:text-teal-400 transition-colors duration-300 py-5 hover:no-underline">
                {faq.question}
              </AccordionTrigger>
              <AccordionContent className="text-gray-400 font-light leading-relaxed pb-5">
                {faq.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>

        {/* Additional Help */}
        <div className="mt-12 text-center">
          <p className="text-gray-400 font-light mb-4">
            Still have questions?
          </p>
          <a 
            href="#contact" 
            className="inline-block text-teal-400 hover:text-teal-300 font-light transition-colors duration-300 group"
            onClick={(e) => {
              e.preventDefault();
              const element = document.querySelector('#contact');
              if (element) {
                const offset = 80;
                const elementPosition = element.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - offset;
                window.scrollTo({ top: offsetPosition, behavior: 'smooth' });
              }
            }}
          >
            Contact our team
            <span className="inline-block ml-1 group-hover:translate-x-1 transition-transform duration-300">→</span>
          </a>
        </div>
      </div>
    </section>
  );
};

export default FAQSection;
