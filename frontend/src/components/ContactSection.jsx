import React, { useState } from 'react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { Mail, Phone, MapPin, Send, Linkedin, Twitter, Instagram, Youtube } from 'lucide-react';
import { toast } from 'sonner';

export const ContactSection = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Validation
    if (!formData.name || !formData.email || !formData.message) {
      toast.error('Please fill in all required fields');
      return;
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      toast.error('Please enter a valid email address');
      return;
    }

    setIsSubmitting(true);

    try {
      // Submit to Google Apps Script
      const response = await fetch('https://script.google.com/macros/s/AKfycbzdB42_VBHOf20xkBdgp1EMr9dHXZt-mVRSqYh8DIudtLFTDSfuCUMdOKATawGrFjmyCw/exec', {
        method: 'POST',
        mode: 'no-cors', // Important for Google Apps Script
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData)
      });

      // With no-cors mode, we can't read the response, so we assume success if no error is thrown
      toast.success('Thank you! Your message has been sent successfully. We\'ll get back to you soon.');
      
      // Reset form
      setFormData({
        name: '',
        email: '',
        company: '',
        message: ''
      });
    } catch (error) {
      console.error('Form submission error:', error);
      toast.error('Sorry, there was an error submitting your message. Please try again or email us directly.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const contactInfo = [
    {
      icon: Mail,
      label: 'Email',
      value: 'prasadikaai@gmail.com',
      href: 'mailto:prasadikaai@gmail.com'
    },
    {
      icon: Phone,
      label: 'Phone',
      value: '+91-93528 34013',
      href: 'tel:+919352834013'
    },
    {
      icon: MapPin,
      label: 'Location',
      value: 'New Delhi, India',
      href: null
    }
  ];

  const socialLinks = [
    {
      icon: Linkedin,
      label: 'LinkedIn',
      href: 'https://www.linkedin.com/company/prasadika-ai/'
    },
    {
      icon: Twitter,
      label: 'X (Twitter)',
      href: 'https://x.com/PrasadikaAi'
    },
    {
      icon: Instagram,
      label: 'Instagram',
      href: 'https://www.instagram.com/prasadikaai/'
    }
  ];

  return (
    <section id="contact" className="relative py-24 lg:py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-slate-950 via-slate-900/50 to-slate-950"></div>
      <div className="absolute top-1/4 left-0 w-96 h-96 bg-teal-500/10 rounded-full blur-3xl"></div>
      <div className="absolute bottom-1/4 right-0 w-96 h-96 bg-teal-600/10 rounded-full blur-3xl"></div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16 lg:mb-20">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-light text-white mb-6">
            Let's Build the Future <span className="bg-gradient-to-r from-teal-400 to-teal-300 bg-clip-text text-transparent">with AI</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-teal-400 to-teal-600 mx-auto mb-8"></div>
          <p className="max-w-2xl mx-auto text-lg lg:text-xl text-gray-200 font-light">
            Get in touch with our team to discuss how PRASADIKA AI can transform your business
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
          {/* Contact Form */}
          <div className="bg-slate-800/70 backdrop-blur-xl border border-teal-500/25 rounded-2xl p-8 lg:p-10 hover:border-teal-500/50 transition-all duration-500">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="name" className="block text-sm font-light text-gray-300 mb-2">
                  Name *
                </label>
                <Input
                  id="name"
                  name="name"
                  type="text"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Your full name"
                  className="bg-slate-800/50 border-teal-500/20 focus:border-teal-400 text-white placeholder:text-gray-500 rounded-lg"
                  required
                />
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-light text-gray-300 mb-2">
                  Email *
                </label>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="your.email@example.com"
                  className="bg-slate-800/50 border-teal-500/20 focus:border-teal-400 text-white placeholder:text-gray-500 rounded-lg"
                  required
                />
              </div>

              <div>
                <label htmlFor="company" className="block text-sm font-light text-gray-300 mb-2">
                  Company
                </label>
                <Input
                  id="company"
                  name="company"
                  type="text"
                  value={formData.company}
                  onChange={handleChange}
                  placeholder="Your company name"
                  className="bg-slate-800/50 border-teal-500/20 focus:border-teal-400 text-white placeholder:text-gray-500 rounded-lg"
                />
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-light text-gray-300 mb-2">
                  Message *
                </label>
                <Textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Tell us about your project and how we can help..."
                  rows={5}
                  className="bg-slate-700/60 border-teal-500/25 focus:border-teal-400 text-white placeholder:text-gray-400 rounded-lg resize-none"
                  required
                />
              </div>

              <Button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-gradient-to-r from-teal-500 to-teal-700 hover:from-teal-400 hover:to-teal-600 text-white font-normal py-6 rounded-lg transition-all duration-300 hover:scale-105 hover:shadow-xl hover:shadow-teal-500/50 group disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
              >
                {isSubmitting ? 'Sending...' : 'Send Message'}
                <Send className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
              </Button>
            </form>
          </div>

          {/* Contact Information */}
          <div className="space-y-8">
            <div className="bg-slate-800/70 backdrop-blur-xl border border-teal-500/25 rounded-2xl p-8 lg:p-10 hover:border-teal-500/50 transition-all duration-500">
              <h3 className="text-2xl font-light text-white mb-6">Contact Us</h3>
              <div className="space-y-6">
                {/* Email */}
                <div className="flex items-start space-x-4 group">
                  <div className="w-12 h-12 bg-gradient-to-br from-teal-500/20 to-teal-600/20 rounded-lg flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-300">
                    <Mail className="w-6 h-6 text-teal-400" />
                  </div>
                  <div>
                    <p className="text-sm font-light text-gray-400 mb-1">Email</p>
                    <a href="mailto:prasadikaai@gmail.com" className="text-lg font-light text-white hover:text-teal-400 transition-colors duration-300">
                      prasadikaai@gmail.com
                    </a>
                  </div>
                </div>
                {/* Phone */}
                <div className="flex items-start space-x-4 group">
                  <div className="w-12 h-12 bg-gradient-to-br from-teal-500/20 to-teal-600/20 rounded-lg flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-300">
                    <Phone className="w-6 h-6 text-teal-400" />
                  </div>
                  <div>
                    <p className="text-sm font-light text-gray-400 mb-1">Phone</p>
                    <a href="tel:+919352834013" className="text-lg font-light text-white hover:text-teal-400 transition-colors duration-300">
                      +91-93528 34013
                    </a>
                  </div>
                </div>
                {/* Location */}
                <div className="flex items-start space-x-4 group">
                  <div className="w-12 h-12 bg-gradient-to-br from-teal-500/20 to-teal-600/20 rounded-lg flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-300">
                    <MapPin className="w-6 h-6 text-teal-400" />
                  </div>
                  <div>
                    <p className="text-sm font-light text-gray-400 mb-1">Location</p>
                    <p className="text-lg font-light text-white">New Delhi, India</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-slate-800/70 backdrop-blur-xl border border-teal-500/25 rounded-2xl p-8 lg:p-10 hover:border-teal-500/50 transition-all duration-500">
              <h3 className="text-2xl font-light text-white mb-4">Connect With Us</h3>
              <p className="text-gray-300 font-light mb-6">
                Follow PRASADIKA AI for updates, insights, and product news.
              </p>
              <div className="flex flex-wrap gap-4">
                {socialLinks.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    aria-label={social.label}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-12 h-12 bg-slate-900/50 border border-teal-500/20 rounded-lg flex items-center justify-center hover:bg-teal-500/10 hover:border-teal-400 transition-all duration-300 hover:scale-110 group"
                  >
                    <social.icon className="w-5 h-5 text-gray-400 group-hover:text-teal-400 transition-colors duration-300" />
                  </a>
                ))}
              </div>
            </div>


          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
