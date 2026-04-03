import React from 'react';
import Navbar from '../components/Navbar';
import { Button } from '../components/ui/button';
import { ArrowRight, Sparkles, Lightbulb, Target, Zap, Rocket, Users, Shield, TrendingUp, Layers, CheckCircle, Award, Globe, Code } from 'lucide-react';
import { Link } from 'react-router-dom';
import Footer from '../components/Footer';

export const HomePage = () => {
  const highlights = [
    {
      icon: Lightbulb,
      title: 'Innovation First',
      description: 'We push boundaries with cutting-edge AI technology and creative solutions that redefine industry standards'
    },
    {
      icon: Target,
      title: 'Product-Led Thinking',
      description: 'Every solution we build is designed with user experience and real-world impact at the forefront'
    },
    {
      icon: Zap,
      title: 'Real-World AI Impact',
      description: 'Our products deliver measurable results that transform businesses across multiple industries'
    }
  ];

  const features = [
    {
      icon: Rocket,
      title: 'We Build Our Own AI Products',
      description: 'Original AI solutions developed in-house, not white-labeled or third-party integrations. Complete ownership and control over our technology stack.',
      color: 'teal'
    },
    {
      icon: TrendingUp,
      title: 'Innovation-Driven Approach',
      description: 'Constantly pushing boundaries with latest AI research and cutting-edge technology. Our R&D team stays ahead of industry trends.',
      color: 'teal'
    },
    {
      icon: Layers,
      title: 'Scalable & Future-Ready Solutions',
      description: 'Built to grow with your business and adapt to evolving technological landscapes. Cloud-native architecture ensures seamless scaling.',
      color: 'teal'
    },
    {
      icon: Users,
      title: 'Strong Product Thinking',
      description: 'User-centric design and development that prioritizes real-world usability. We build products people love to use every day.',
      color: 'teal'
    },
    {
      icon: CheckCircle,
      title: 'User-Focused Design',
      description: 'Intuitive interfaces and experiences that delight users and drive adoption. Every pixel is crafted with care and purpose.',
      color: 'teal'
    },
    {
      icon: Shield,
      title: 'Reliable & Intelligent Systems',
      description: 'Enterprise-grade reliability with intelligent automation and smart decision-making. 99.9% uptime guarantee across all products.',
      color: 'teal'
    },
    {
      icon: Award,
      title: 'Industry Recognition',
      description: 'Award-winning AI solutions recognized by leading tech communities and industry experts for excellence and innovation.',
      color: 'teal'
    },
    {
      icon: Globe,
      title: 'Global Scale, Local Impact',
      description: 'Serving clients across 20+ countries while maintaining personalized support. Think globally, act locally for maximum impact.',
      color: 'teal'
    },
    {
      icon: Code,
      title: 'Open Integration',
      description: 'Seamless integration with your existing tools and workflows. RESTful APIs, webhooks, and comprehensive documentation included.',
      color: 'teal'
    }
  ];

  const companyStats = [
    { label: 'Team Members', value: '50+' },
    { label: 'Countries Served', value: '20+' },
    { label: 'AI Products', value: '4' },
    { label: 'Satisfied Clients', value: '100+' }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-950 via-teal-950/20 to-slate-950">
      <Navbar />
      
      {/* Hero Section */}
      <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
        {/* Background */}
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-br from-slate-950 via-teal-950/30 to-slate-950"></div>
          
          {/* Hero Image with Overlay */}
          <div 
            className="absolute inset-0 opacity-20"
            style={{
              backgroundImage: 'url(https://images.unsplash.com/photo-1672581437674-3186b17b405a)',
              backgroundSize: 'cover',
              backgroundPosition: 'center',
              backgroundRepeat: 'no-repeat'
            }}
          >
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/50 to-transparent"></div>
          </div>

          {/* Animated Gradient Orbs */}
          <div className="absolute top-1/4 -left-48 w-96 h-96 bg-teal-500/20 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-1/4 -right-48 w-96 h-96 bg-teal-600/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
          
          {/* Grid Pattern */}
          <div className="absolute inset-0 bg-[linear-gradient(rgba(20,184,166,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(20,184,166,0.03)_1px,transparent_1px)] bg-[size:64px_64px]"></div>
        </div>

        {/* Content */}
        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 py-24 lg:py-32">
          <div className="text-center space-y-8 lg:space-y-12">
            {/* Logo Display */}
            <div className="flex justify-center mb-8 animate-fade-in">
              <div className="relative">
                {/* Glow effect behind logo */}
                <div className="absolute inset-0 bg-gradient-to-r from-teal-400/20 to-teal-600/20 rounded-full blur-2xl animate-pulse"></div>
                
                {/* Logo with animations */}
                <img 
                  src="https://customer-assets.emergentagent.com/job_ai-innovation-hub-25/artifacts/lt3n1lbj_image.png" 
                  alt="PRASADIKA Logo" 
                  className="relative h-56 w-56 md:h-72 md:w-72 animate-float drop-shadow-2xl hover:scale-110 transition-transform duration-500"
                />
                
                {/* Rotating ring around logo */}
                <div className="absolute inset-0 border-2 border-teal-400/30 rounded-full animate-spin-slow"></div>
              </div>
            </div>

            {/* Trust Badge */}
            <div className="inline-flex items-center space-x-2 px-4 py-2 rounded-full bg-teal-500/10 border border-teal-500/20 backdrop-blur-sm animate-fade-in">
              <Sparkles className="w-4 h-4 text-teal-400" />
              <span className="text-sm font-light text-teal-300">Building intelligent products for the future</span>
            </div>

            {/* Main Headline */}
            <h1 className="text-5xl md:text-6xl lg:text-8xl font-light text-white tracking-tight animate-fade-in-up">
              Welcome to
              <span className="block mt-2 bg-gradient-to-r from-teal-400 via-teal-300 to-teal-400 bg-clip-text text-transparent font-extralight">
                PRASADIKA
              </span>
            </h1>

            {/* Subheadline */}
            <p className="max-w-3xl mx-auto text-lg md:text-xl lg:text-2xl font-light text-gray-300 leading-relaxed animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
              We build our own AI products and intelligent digital solutions that transform businesses and shape the future of technology
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4 animate-fade-in-up" style={{ animationDelay: '0.4s' }}>
              <Link to="/products">
                <Button
                  size="lg"
                  className="bg-gradient-to-r from-teal-500 to-teal-700 hover:from-teal-400 hover:to-teal-600 text-white font-normal px-8 py-6 text-lg rounded-xl transition-all duration-300 hover:scale-105 hover:shadow-2xl hover:shadow-teal-500/50 group"
                >
                  Explore Products
                  <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
                </Button>
              </Link>
              <Link to="/contact">
                <Button
                  size="lg"
                  variant="outline"
                  className="border-2 border-teal-500/30 hover:border-teal-400 bg-transparent hover:bg-teal-500/10 text-white font-normal px-8 py-6 text-lg rounded-xl transition-all duration-300 hover:scale-105 backdrop-blur-sm"
                >
                  Contact Us
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="relative py-24 lg:py-32 overflow-hidden">
        {/* Background Elements */}
        <div className="absolute inset-0 bg-gradient-to-b from-slate-950 via-slate-900/50 to-slate-950"></div>
        <div className="absolute top-1/2 left-1/4 w-96 h-96 bg-teal-500/10 rounded-full blur-3xl"></div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
          {/* Section Header */}
          <div className="text-center mb-16 lg:mb-20">
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-light text-white mb-6">
              About <span className="bg-gradient-to-r from-teal-400 to-teal-300 bg-clip-text text-transparent">PRASADIKA</span>
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-teal-400 to-teal-600 mx-auto mb-8"></div>
          </div>

          {/* Main Content */}
          <div className="max-w-4xl mx-auto">
            {/* Mission & Vision */}
            <div className="bg-slate-900/30 backdrop-blur-xl border border-teal-500/10 rounded-2xl p-8 lg:p-12 mb-12 hover:border-teal-500/30 transition-all duration-500 hover:shadow-2xl hover:shadow-teal-500/10">
              <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
                <div>
                  <h3 className="text-2xl font-light text-teal-400 mb-4">Our Mission</h3>
                  <p className="text-gray-300 font-light leading-relaxed">
                    To build original AI products and smart systems that solve real-world challenges, empowering businesses and individuals with intelligent, scalable solutions that drive meaningful transformation.
                  </p>
                </div>
                <div>
                  <h3 className="text-2xl font-light text-teal-300 mb-4">Our Vision</h3>
                  <p className="text-gray-300 font-light leading-relaxed">
                    To be a global leader in AI innovation, creating next-generation products that shape the future of technology and transform how the world works, making AI accessible and impactful for everyone.
                  </p>
                </div>
              </div>
            </div>

            {/* Company Description */}
            <div className="text-center mb-12">
              <p className="text-lg lg:text-xl text-gray-300 font-light leading-relaxed mb-6">
                PRASADIKA is a visionary AI company focused on building original AI products, smart systems, and next-generation solutions. We don't just adapt technology—we create it from the ground up.
              </p>
              <p className="text-lg lg:text-xl text-gray-400 font-light leading-relaxed mb-6">
                Our team of 50+ talented engineers, designers, and AI researchers combines deep technical expertise with product-led thinking to deliver intelligent solutions that are scalable, reliable, and designed for real-world impact across industries.
              </p>
              <p className="text-lg lg:text-xl text-gray-400 font-light leading-relaxed">
                Founded with the belief that AI should be powerful yet accessible, we're committed to building products that not only leverage cutting-edge technology but also prioritize user experience, ethical AI practices, and sustainable innovation.
              </p>
            </div>

            {/* Company Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-12">
              {companyStats.map((stat, index) => (
                <div key={index} className="bg-slate-900/40 backdrop-blur-sm border border-teal-500/10 rounded-xl p-6 text-center hover:border-teal-500/30 transition-all duration-300 hover:-translate-y-1">
                  <div className="text-3xl md:text-4xl font-light text-teal-400 mb-2">{stat.value}</div>
                  <div className="text-sm text-gray-400 font-light">{stat.label}</div>
                </div>
              ))}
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

      {/* Why Choose Us Section */}
      <section id="why-choose-us" className="relative py-24 lg:py-32 overflow-hidden">
        {/* Background */}
        <div className="absolute inset-0 bg-gradient-to-b from-slate-950 via-slate-900/50 to-slate-950"></div>
        <div className="absolute top-1/3 -right-48 w-96 h-96 bg-teal-500/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/3 -left-48 w-96 h-96 bg-teal-600/10 rounded-full blur-3xl"></div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
          {/* Section Header */}
          <div className="text-center mb-16 lg:mb-20">
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-light text-white mb-6">
              Why Choose <span className="bg-gradient-to-r from-teal-400 to-teal-300 bg-clip-text text-transparent">PRASADIKA</span>
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-teal-400 to-teal-600 mx-auto mb-8"></div>
            <p className="max-w-3xl mx-auto text-lg lg:text-xl text-gray-300 font-light">
              We're not just another AI company. Here's what sets us apart from the competition
            </p>
          </div>

          {/* Features Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {features.map((feature, index) => (
              <div
                key={index}
                className="group relative bg-slate-900/40 backdrop-blur-sm border border-teal-500/10 rounded-xl p-6 lg:p-8 hover:border-teal-500/30 transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl hover:shadow-teal-500/20"
              >
                {/* Glow Effect */}
                <div className="absolute inset-0 bg-gradient-to-br from-teal-500/5 to-transparent rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

                <div className="relative z-10">
                  {/* Icon */}
                  <div className="w-14 h-14 bg-gradient-to-br from-teal-500/20 to-teal-600/20 rounded-lg flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-300">
                    <feature.icon className="w-7 h-7 text-teal-400" />
                  </div>

                  {/* Content */}
                  <h3 className="text-xl font-light text-white mb-3 group-hover:text-teal-400 transition-colors duration-300">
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
            <div className="inline-block bg-gradient-to-r from-teal-500/10 to-teal-600/10 border border-teal-500/20 rounded-2xl p-8 lg:p-12 backdrop-blur-sm">
              <h3 className="text-2xl lg:text-3xl font-light text-white mb-4">
                Ready to transform your business with AI?
              </h3>
              <p className="text-gray-300 font-light mb-6 max-w-2xl mx-auto">
                Join forward-thinking companies across 20+ countries that trust PRASADIKA for their AI transformation journey
              </p>
              <Link to="/contact">
                <Button className="bg-gradient-to-r from-teal-500 to-teal-700 hover:from-teal-400 hover:to-teal-600 text-white font-normal px-8 py-3 rounded-lg transition-all duration-300 hover:scale-105">
                  Get Started Today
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

export default HomePage;
