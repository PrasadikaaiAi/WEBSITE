import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { Button } from './ui/button';
import { Link, useLocation } from 'react-router-dom';

export const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close menu on route change
  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location.pathname]);

  const navItems = [
    { name: 'Home', path: '/' },
    { name: 'Products', path: '/products' },
    { name: 'Services', path: '/services' },
    { name: 'Careers', path: '/careers' },
    { name: 'FAQ', path: '/faq' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled || isMobileMenuOpen
          ? 'bg-slate-950/95 backdrop-blur-xl border-b border-teal-500/10 shadow-lg shadow-teal-500/5'
          : 'bg-transparent'
      }`}
    >
      {/* Top bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 sm:gap-3 group min-w-0 max-w-[70%] sm:max-w-none">
            <img
              src="https://customer-assets.emergentagent.com/job_ai-innovation-hub-25/artifacts/lt3n1lbj_image.png"
              alt="PRASADIKA AI Logo"
              className="h-10 w-10 sm:h-12 sm:w-12 lg:h-16 lg:w-16 transition-transform duration-300 group-hover:scale-105 shrink-0"
            />
            <span className="text-sm sm:text-lg lg:text-xl font-light text-white whitespace-nowrap">
              PRASADIKA AI
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-1">
            {navItems.map((item) => (
              <Link
                key={item.name}
                to={item.path}
                className={`px-4 py-2 text-sm font-light transition-all duration-200 hover:-translate-y-0.5 relative group ${
                  location.pathname === item.path ? 'text-teal-400' : 'text-gray-300 hover:text-teal-400'
                }`}
              >
                {item.name}
                <span className={`absolute bottom-0 left-0 h-0.5 bg-gradient-to-r from-teal-400 to-teal-600 transition-all duration-300 ${
                  location.pathname === item.path ? 'w-full' : 'w-0 group-hover:w-full'
                }`}></span>
              </Link>
            ))}
          </div>

          {/* CTA Button — Desktop */}
          <div className="hidden lg:block">
            <Link to="/contact">
              <Button className="bg-gradient-to-r from-teal-500 to-teal-700 hover:from-teal-400 hover:to-teal-600 text-white font-normal px-6 py-2 rounded-lg transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-teal-500/50">
                Get Started
              </Button>
            </Link>
          </div>

          {/* Hamburger Button — Mobile */}
          <button
            aria-label="Toggle menu"
            className="lg:hidden p-2 rounded-lg text-gray-100 bg-slate-900/60 border border-teal-500/20 hover:text-teal-400 hover:bg-teal-500/10 transition-all duration-200 flex-shrink-0 shadow-sm"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X size={26} /> : <Menu size={26} />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown — full width, slides in */}
      <div
        className={`lg:hidden overflow-hidden transition-all duration-300 ease-in-out ${
          isMobileMenuOpen ? 'max-h-screen opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <div className="bg-slate-950 border-t border-teal-500/15 px-6 py-4 flex flex-col space-y-1">
          {navItems.map((item) => (
            <Link
              key={item.name}
              to={item.path}
              onClick={() => setIsMobileMenuOpen(false)}
              className={`px-4 py-3 text-base font-light rounded-xl transition-all duration-200 ${
                location.pathname === item.path
                  ? 'text-teal-400 bg-teal-500/10 border border-teal-500/20'
                  : 'text-gray-200 hover:text-teal-400 hover:bg-teal-500/8'
              }`}
            >
              {item.name}
            </Link>
          ))}

          {/* CTA — Mobile */}
          <div className="pt-3 pb-1">
            <Link to="/contact" onClick={() => setIsMobileMenuOpen(false)}>
              <Button className="w-full bg-gradient-to-r from-teal-500 to-teal-700 hover:from-teal-400 hover:to-teal-600 text-white font-normal py-3 rounded-xl transition-all duration-300">
                Get Started
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
