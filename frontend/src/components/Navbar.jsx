import React, { useState, useEffect } from 'react';
import { ArrowUpRight, House, Info, LogIn, Mail, Menu, Package, Wrench, X } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';

export const Navbar = ({ logoSrc = '/images/prasadika-home-logo.png' }) => {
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

  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location.pathname]);

  const navItems = [
    { name: 'Home', path: '/', icon: House },
    { name: 'About Us', path: '/about', icon: Info },
    { name: 'Services', path: '/services', icon: Wrench },
    { name: 'Products', path: '/products', icon: Package },
  ];
  const contactPath = '/contact';
  const employeePortalUrl = 'https://ai-hr-775u.vercel.app/login';

  return (
    <nav
      className={`fixed left-0 right-0 top-0 z-50 bg-transparent transition-all duration-300 ${
        isScrolled || isMobileMenuOpen ? 'py-3' : 'py-5'
      }`}
    >
      <div
        className={`pointer-events-none absolute left-1/2 top-0 h-28 w-[94%] max-w-7xl -translate-x-1/2 bg-[radial-gradient(ellipse_at_top,rgba(45,212,191,0.2),transparent_68%)] blur-xl transition-opacity duration-500 ${
          isScrolled || isMobileMenuOpen ? 'opacity-100' : 'opacity-60'
        }`}
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid min-h-16 grid-cols-[auto_auto] items-center gap-3 xl:grid-cols-[minmax(0,0.9fr)_auto_minmax(0,0.9fr)]">
          <Link to="/" className="group flex min-w-0 items-center">
            <img
              src={logoSrc}
              alt="PRASADIKA AI Logo"
              className="h-24 w-24 shrink-0 object-contain drop-shadow-[0_0_12px_rgba(94,234,212,0.28)] transition-all duration-300 group-hover:scale-105 group-hover:drop-shadow-[0_0_20px_rgba(94,234,212,0.6)] sm:h-28 sm:w-28 md:h-32 md:w-32 xl:h-40 xl:w-40"
            />
          </Link>

          <div className="relative hidden items-center gap-1 rounded-2xl border border-white/10 bg-slate-950/48 p-1.5 shadow-[0_0_40px_rgba(45,212,191,0.14),0_20px_45px_rgba(0,0,0,0.28)] backdrop-blur-2xl ring-1 ring-teal-300/10 xl:flex">
            {navItems.map((item) => (
              <Link
                key={item.name}
                to={item.path}
                className={`group relative min-w-28 overflow-hidden rounded-xl px-4 py-3 text-center transition-all duration-300 hover:-translate-y-0.5 ${
                  location.pathname === item.path
                    ? 'border border-teal-200/30 bg-teal-300/12 text-teal-50 shadow-[0_0_26px_rgba(45,212,191,0.16)]'
                    : 'border border-transparent text-slate-300 hover:border-white/10 hover:bg-white/[0.045] hover:text-teal-100'
                }`}
              >
                <span className="relative z-10 mx-auto grid h-6 w-6 place-items-center rounded-lg border border-teal-200/15 bg-slate-950/45 text-teal-100/55 transition-colors duration-300 group-hover:text-teal-100">
                  <item.icon className="h-3.5 w-3.5" />
                </span>
                <span className="relative z-10 mt-1 block text-sm font-light">{item.name}</span>
                <span
                  className={`absolute inset-x-3 bottom-2 h-px rounded-full bg-gradient-to-r from-teal-300 to-cyan-200 transition-all duration-300 ${
                    location.pathname === item.path ? 'opacity-100' : 'opacity-0 group-hover:opacity-70'
                  }`}
                />
              </Link>
            ))}
          </div>

          <div className="hidden flex-nowrap justify-end gap-3 xl:flex xl:translate-x-10">
            <Link
              to={contactPath}
              className={`group relative inline-flex items-center gap-3 overflow-hidden rounded-2xl border px-5 py-4 text-sm font-normal uppercase tracking-[0.2em] shadow-[0_0_30px_rgba(20,184,166,0.16)] backdrop-blur-xl transition-all duration-300 hover:-translate-y-0.5 ${
                location.pathname === contactPath
                  ? 'border-teal-100/55 bg-teal-300/18 text-teal-50'
                  : 'border-teal-200/25 bg-slate-950/45 text-teal-50 hover:border-teal-100/60 hover:bg-teal-300/12'
              }`}
            >
              <span className="absolute inset-0 translate-x-[-110%] bg-gradient-to-r from-transparent via-white/12 to-transparent transition-transform duration-700 group-hover:translate-x-[110%]" />
              <span className="relative">Contact Us</span>
              <ArrowUpRight className="relative h-4 w-4 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
            </Link>
            <a
              href={employeePortalUrl}
              className="group relative inline-flex items-center gap-3 overflow-hidden rounded-2xl border border-cyan-200/30 bg-cyan-300/12 px-5 py-4 text-sm font-normal text-cyan-50 shadow-[0_0_30px_rgba(14,165,233,0.16)] backdrop-blur-xl transition-all duration-300 hover:-translate-y-0.5 hover:border-cyan-100/60 hover:bg-cyan-300/18"
            >
              <span className="absolute inset-0 translate-x-[-110%] bg-gradient-to-r from-transparent via-white/12 to-transparent transition-transform duration-700 group-hover:translate-x-[110%]" />
              <span className="relative whitespace-nowrap">Employee Protal</span>
              <LogIn className="relative h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </a>
          </div>

          <button
            aria-label="Toggle menu"
            aria-expanded={isMobileMenuOpen}
            className="justify-self-end rounded-2xl border border-teal-200/20 bg-slate-950/60 p-3 text-gray-100 shadow-[0_0_24px_rgba(45,212,191,0.16)] backdrop-blur-xl transition-all duration-200 hover:bg-teal-500/10 hover:text-teal-200 hover:shadow-[0_0_28px_rgba(45,212,191,0.28)] xl:hidden"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      <div
        className={`overflow-hidden transition-all duration-300 ease-in-out xl:hidden ${
          isMobileMenuOpen ? 'max-h-screen opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <div className="mx-4 mt-3 overflow-hidden rounded-3xl border border-teal-200/15 bg-slate-950/78 p-3 shadow-[0_0_35px_rgba(45,212,191,0.18),0_24px_55px_rgba(0,0,0,0.35)] backdrop-blur-2xl ring-1 ring-teal-300/15">
          <div className="grid gap-2">
            {[...navItems, { name: 'Contact Us', path: contactPath, icon: Mail }].map((item) => (
              <Link
                key={item.name}
                to={item.path}
                onClick={() => setIsMobileMenuOpen(false)}
                className={`group flex items-center justify-between rounded-2xl border px-4 py-4 transition-all duration-200 ${
                  location.pathname === item.path
                    ? 'border-teal-200/35 bg-teal-500/12 text-teal-100'
                    : 'border-white/10 bg-white/[0.025] text-gray-200 hover:border-teal-200/25 hover:bg-teal-500/10 hover:text-teal-100'
                }`}
              >
                <span className="flex items-center gap-3">
                  <span className="grid h-10 w-10 place-items-center rounded-xl border border-teal-200/15 bg-slate-950/45 text-teal-100/60">
                    <item.icon className="h-5 w-5" />
                  </span>
                  <span className="mt-1 block text-base font-light">{item.name}</span>
                </span>
                <ArrowUpRight className="h-4 w-4 text-teal-100/60 transition-transform duration-200 group-hover:translate-x-1 group-hover:-translate-y-1" />
              </Link>
            ))}
            <a
              href={employeePortalUrl}
              onClick={() => setIsMobileMenuOpen(false)}
              className="group flex items-center justify-between rounded-2xl border border-cyan-200/25 bg-cyan-300/10 px-4 py-4 text-cyan-50 transition-all duration-200 hover:border-cyan-100/50 hover:bg-cyan-300/16"
            >
              <span className="flex items-center gap-3">
                <span className="grid h-10 w-10 place-items-center rounded-xl border border-cyan-200/15 bg-slate-950/45 text-cyan-100/70">
                  <LogIn className="h-5 w-5" />
                </span>
                <span className="mt-1 block text-base font-light">Employee Protal</span>
              </span>
              <ArrowUpRight className="h-4 w-4 text-cyan-100/70 transition-transform duration-200 group-hover:translate-x-1 group-hover:-translate-y-1" />
            </a>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
