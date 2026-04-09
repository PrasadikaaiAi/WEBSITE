import React from 'react';
import { Mail, Phone, MapPin, Linkedin, Twitter, Instagram } from 'lucide-react';
import { Link } from 'react-router-dom';

export const Footer = () => {
  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { name: 'Home', path: '/' },
    { name: 'Products', path: '/products' },
    { name: 'Careers', path: '/careers' },
    { name: 'FAQ', path: '/faq' },
    { name: 'Contact', path: '/contact' }
  ];

  const socialLinks = [
    { icon: Linkedin, href: 'https://www.linkedin.com/in/prasadika-ai-6ab75a383?utm_source=share_via&utm_content=profile&utm_medium=member_android', label: 'LinkedIn' },
    { icon: Twitter, href: 'https://x.com/PrasadikaAi', label: 'X (Twitter)' },
    { icon: Instagram, href: 'https://www.instagram.com/prasadikaai/', label: 'Instagram' }
  ];

  return (
    <footer className="relative bg-slate-950 border-t border-teal-500/10 overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-teal-500/5 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-teal-600/5 rounded-full blur-3xl"></div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 py-16 lg:py-20">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand Column */}
          <div className="lg:col-span-2">
            <div className="flex items-center space-x-3 mb-6">
              <img
                src="https://customer-assets.emergentagent.com/job_ai-innovation-hub-25/artifacts/lt3n1lbj_image.png"
                alt="PRASADIKA AI Logo"
                className="h-14 w-14"
              />
              <span className="text-2xl font-light text-white">PRASADIKA AI</span>
            </div>
            <p className="text-gray-400 font-light leading-relaxed mb-6 max-w-md">
              Building intelligent products for the future. PRASADIKA AI develops original AI solutions that transform businesses and shape tomorrow's technology.
            </p>
            <div className="space-y-3">
              <a href="mailto:prasadikaai@gmail.com" className="flex items-center space-x-3 text-gray-400 hover:text-teal-400 transition-colors duration-300 group">
                <Mail className="w-5 h-5" />
                <span className="font-light">prasadikaai@gmail.com</span>
              </a>
              <a href="tel:+919352834013" className="flex items-center space-x-3 text-gray-400 hover:text-teal-400 transition-colors duration-300 group">
                <Phone className="w-5 h-5" />
                <span className="font-light">+91-93528 34013</span>
              </a>
              <div className="flex items-center space-x-3 text-gray-400">
                <MapPin className="w-5 h-5" />
                <span className="font-light">New Delhi, India</span>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-normal text-lg mb-6">Quick Links</h3>
            <ul className="space-y-3">
              {quickLinks.map((link, index) => (
                <li key={index}>
                  <Link
                    to={link.path}
                    className="text-gray-400 hover:text-teal-400 font-light transition-all duration-300 hover:translate-x-1 inline-block"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Social Links */}
          <div>
            <h3 className="text-white font-normal text-lg mb-6">Connect With Us</h3>
            <div className="flex flex-wrap gap-4">
              {socialLinks.map((social, index) => (
                <a
                  key={index}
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

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-teal-500/10">
          <div className="flex flex-col md:flex-row items-center justify-between space-y-4 md:space-y-0">
            <p className="text-gray-400 font-light text-sm">
              © {currentYear} PRASADIKA AI. All rights reserved.
            </p>
            <div className="flex items-center space-x-6">
              <a href="#" className="text-gray-400 hover:text-teal-400 font-light text-sm transition-colors duration-300">
                Privacy Policy
              </a>
              <a href="#" className="text-gray-400 hover:text-teal-400 font-light text-sm transition-colors duration-300">
                Terms of Service
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
