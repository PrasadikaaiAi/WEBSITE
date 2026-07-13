import React from 'react';
import {
  ArrowUpRight,
  Linkedin,
  Instagram,
  Mail,
  MapPin,
  Phone,
  Twitter,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { WHATSAPP_URL, WhatsAppIcon } from './WhatsAppChatButton';

const LinkedInBrandIcon = ({ className }) => (
  <svg className={className} viewBox="0 0 24 24" aria-hidden="true" focusable="false">
    <rect width="24" height="24" rx="4" fill="#0A66C2" />
    <path
      fill="#FFFFFF"
      d="M6.9 19H4.2V9h2.7v10ZM5.6 7.6a1.6 1.6 0 1 1 0-3.2 1.6 1.6 0 0 1 0 3.2ZM20 19h-2.7v-4.9c0-1.2 0-2.7-1.7-2.7s-1.9 1.3-1.9 2.6v5h-2.7V9h2.6v1.4h.1c.4-.7 1.3-1.7 2.8-1.7 3 0 3.5 2 3.5 4.5V19Z"
    />
  </svg>
);

const TwitterBrandIcon = ({ className }) => (
  <svg className={className} viewBox="0 0 24 24" aria-hidden="true" focusable="false">
    <path
      fill="#1DA1F2"
      d="M22 5.9c-.7.3-1.5.6-2.4.7.9-.5 1.5-1.3 1.8-2.3-.8.5-1.7.8-2.7 1A4.1 4.1 0 0 0 11.6 9c0 .3 0 .6.1.9A11.7 11.7 0 0 1 3.2 5.6a4.1 4.1 0 0 0 1.3 5.5c-.7 0-1.3-.2-1.9-.5v.1c0 2 1.4 3.6 3.3 4-.3.1-.7.1-1.1.1-.3 0-.5 0-.8-.1.5 1.6 2 2.8 3.8 2.8A8.3 8.3 0 0 1 2 19.1 11.7 11.7 0 0 0 8.3 21c7.6 0 11.8-6.3 11.8-11.8v-.5c.8-.6 1.5-1.3 1.9-2.1Z"
    />
  </svg>
);

const InstagramBrandIcon = ({ className }) => (
  <svg className={className} viewBox="0 0 24 24" aria-hidden="true" focusable="false">
    <defs>
      <linearGradient id="footer-instagram-gradient" x1="3" y1="21" x2="21" y2="3" gradientUnits="userSpaceOnUse">
        <stop offset="0" stopColor="#FEDA75" />
        <stop offset="0.28" stopColor="#FA7E1E" />
        <stop offset="0.55" stopColor="#D62976" />
        <stop offset="0.78" stopColor="#962FBF" />
        <stop offset="1" stopColor="#4F5BD5" />
      </linearGradient>
    </defs>
    <rect width="24" height="24" rx="6" fill="url(#footer-instagram-gradient)" />
    <path
      fill="#FFFFFF"
      d="M12 7.2A4.8 4.8 0 1 0 12 16.8 4.8 4.8 0 0 0 12 7.2Zm0 7.8a3 3 0 1 1 0-6 3 3 0 0 1 0 6Zm5-8a1.1 1.1 0 1 1-2.2 0A1.1 1.1 0 0 1 17 7Zm3.1 1.1c-.1-1.1-.3-2-.9-2.8a4 4 0 0 0-2.4-1.5c-.9-.3-1.8-.3-4.8-.3s-3.9 0-4.8.3a4 4 0 0 0-2.4 1.5c-.6.8-.8 1.7-.9 2.8-.1.9-.1 1.2-.1 3.9s0 3 .1 3.9c.1 1.1.3 2 .9 2.8a4 4 0 0 0 2.4 1.5c.9.3 1.8.3 4.8.3s3.9 0 4.8-.3a4 4 0 0 0 2.4-1.5c.6-.8.8-1.7.9-2.8.1-.9.1-1.2.1-3.9s0-3-.1-3.9Zm-1.8 7.6c-.1 1-.2 1.5-.5 1.9-.3.4-.7.6-1.2.8-.7.2-1.5.3-4.6.3s-3.9-.1-4.6-.3c-.5-.2-.9-.4-1.2-.8-.3-.4-.4-.9-.5-1.9-.1-.8-.1-1.1-.1-3.7s0-2.9.1-3.7c.1-1 .2-1.5.5-1.9.3-.4.7-.6 1.2-.8.7-.2 1.5-.3 4.6-.3s3.9.1 4.6.3c.5.2.9.4 1.2.8.3.4.4.9.5 1.9.1.8.1 1.1.1 3.7s0 2.9-.1 3.7Z"
    />
  </svg>
);

export const Footer = () => {
  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Services', path: '/services' },
    { name: 'Products', path: '/products' },
    { name: 'Contact Us', path: '/contact' },
  ];

  const socialLinks = [
    { icon: Linkedin, brandIcon: LinkedInBrandIcon, href: 'https://www.linkedin.com/in/prasadika-ai-6ab75a383?utm_source=share_via&utm_content=profile&utm_medium=member_android', label: 'LinkedIn' },
    { icon: Twitter, brandIcon: TwitterBrandIcon, href: 'https://x.com/PrasadikaAi', label: 'X (Twitter)' },
    { icon: Instagram, brandIcon: InstagramBrandIcon, href: 'https://www.instagram.com/prasadikaai/', label: 'Instagram' },
  ];

  const contactItems = [
    { icon: Mail, href: 'mailto:prasadikaai@gmail.com', label: 'prasadikaai@gmail.com' },
    { icon: Phone, href: 'tel:+919352834013', label: '+91-93528 34013' },
  ];

  return (
    <footer className="relative overflow-hidden border-t border-teal-300/15 bg-[#03171d]">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_16%_20%,rgba(45,212,191,0.2),transparent_30%),radial-gradient(circle_at_84%_66%,rgba(56,189,248,0.16),transparent_32%),linear-gradient(180deg,rgba(6,78,85,0.28),#020b10_82%)]" />
      <div className="footer-signal-line absolute left-0 right-0 top-0 h-px bg-gradient-to-r from-transparent via-teal-200/70 to-transparent" />

      <div className="relative z-10 mx-auto max-w-7xl px-6 py-16 lg:px-8 lg:py-20">
        <div className="mb-14 grid gap-8 border-b border-white/10 pb-12 lg:grid-cols-[1.15fr_0.85fr] lg:items-end">
          <div>
            <h2 className="font-changa-one text-5xl leading-none text-white md:text-7xl">
              Let&apos;s Connect
            </h2>
            <p className="mt-5 max-w-2xl text-lg font-light leading-relaxed text-slate-300">
              Share the product, workflow, or website you want to build. We will help shape it into something practical, intelligent, and ready to launch.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 lg:justify-end">
            <Link
              to="/contact"
              className="group inline-flex items-center gap-3 rounded-lg border border-teal-200/35 bg-teal-300/10 px-6 py-4 text-sm font-normal uppercase tracking-[0.2em] text-teal-50 shadow-[0_0_36px_rgba(20,184,166,0.18)] transition-all duration-300 hover:-translate-y-1 hover:border-teal-100/70 hover:bg-teal-300/18 hover:shadow-[0_0_48px_rgba(94,234,212,0.32)]"
            >
              Start a project
              <ArrowUpRight className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
            </Link>
            <a
              href={WHATSAPP_URL}
              aria-label="Chat with us on WhatsApp"
              target="_blank"
              rel="noopener noreferrer"
              className="group grid h-14 w-14 place-items-center rounded-lg border border-emerald-200/35 bg-[#25D366] text-white shadow-[0_0_32px_rgba(37,211,102,0.28)] transition-all duration-300 hover:-translate-y-1 hover:border-emerald-100/70 hover:bg-[#1ebe5d] hover:shadow-[0_0_44px_rgba(37,211,102,0.42)]"
            >
              <WhatsAppIcon className="h-7 w-7 transition-transform duration-300 group-hover:scale-110" />
            </a>
          </div>
        </div>

        <div className="mb-12 grid gap-8 md:grid-cols-2 lg:grid-cols-[1.25fr_0.75fr_1fr_0.75fr]">
          <div className="footer-brand-card group relative mt-28 overflow-visible rounded-lg border border-white/10 bg-white/[0.025] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-teal-200/35 hover:bg-teal-300/[0.045] hover:shadow-[0_0_50px_rgba(20,184,166,0.13)] md:mt-0 md:pl-24 lg:pl-20 xl:pl-24">
            <img
              src="/images/footer-character.png"
              alt="PRASADIKA AI assistant character"
              className="footer-brand-character pointer-events-none absolute left-1/2 top-0 z-20 h-44 w-auto -translate-x-1/2 -translate-y-[78%] object-contain drop-shadow-[0_28px_45px_rgba(0,0,0,0.58)] md:bottom-0 md:left-0 md:top-auto md:h-64 md:-translate-x-[50%] md:translate-y-0 lg:h-72 xl:h-80"
            />
            <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-teal-200/60 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
            <div className="footer-brand-heading relative z-30 mb-6 flex items-center gap-3">
              <img
                src="/images/prasadika-splash-logo.png"
                alt="PRASADIKA AI Logo"
                className="footer-brand-logo h-14 w-14 object-contain drop-shadow-[0_0_18px_rgba(94,234,212,0.22)] transition-transform duration-300 group-hover:scale-105"
              />
              <span className="footer-brand-title text-2xl font-light text-white">PRASADIKA AI</span>
            </div>
            <p className="relative z-30 max-w-md text-sm font-light leading-relaxed text-slate-300 md:text-base">
              Building intelligent products for the future. PRASADIKA AI develops original AI solutions that transform businesses and shape tomorrow's technology.
            </p>
            <div className="relative z-30 mt-6 flex items-center gap-3 text-xs font-light uppercase tracking-[0.24em] text-teal-100/55">
              <span className="h-2 w-2 rounded-full bg-teal-300 shadow-[0_0_16px_rgba(94,234,212,0.75)]" />
              Intelligent systems studio
            </div>
          </div>

          <div>
            <h3 className="mb-6 text-sm font-normal uppercase tracking-[0.24em] text-white">Explore</h3>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.path}
                    className="group inline-flex items-center gap-3 text-slate-400 transition-all duration-300 hover:translate-x-1 hover:text-teal-200"
                  >
                    <span className="h-px w-4 bg-teal-300/30 transition-all duration-300 group-hover:w-7 group-hover:bg-teal-200" />
                    <span className="font-light">{link.name}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-6 text-sm font-normal uppercase tracking-[0.24em] text-white">Reach Us</h3>
            <div className="space-y-3">
              {contactItems.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  className="group flex items-center gap-3 rounded-lg border border-white/10 bg-slate-900/35 px-4 py-3 text-slate-300 transition-all duration-300 hover:-translate-y-0.5 hover:border-teal-200/35 hover:bg-teal-300/10 hover:text-teal-100"
                >
                  <span className="grid h-10 w-10 place-items-center rounded-lg bg-slate-950/70 text-teal-200 transition-all duration-300 group-hover:bg-teal-300/15 group-hover:shadow-[0_0_24px_rgba(94,234,212,0.18)]">
                    <item.icon className="h-5 w-5" />
                  </span>
                  <span className="min-w-0 break-words text-sm font-light">{item.label}</span>
                </a>
              ))}
              <div className="flex items-center gap-3 rounded-lg border border-white/10 bg-slate-900/35 px-4 py-3 text-slate-300">
                <span className="grid h-10 w-10 place-items-center rounded-lg bg-slate-950/70 text-cyan-200">
                  <MapPin className="h-5 w-5" />
                </span>
                <span className="text-sm font-light">New Delhi, India</span>
              </div>
            </div>
          </div>

          <div>
            <h3 className="mb-6 text-sm font-normal uppercase tracking-[0.24em] text-white">Follow Us</h3>
            <div className="flex flex-wrap gap-4">
              {socialLinks.map((social) => {
                const BrandIcon = social.brandIcon;

                return (
                  <a
                    key={social.label}
                    href={social.href}
                    aria-label={social.label}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group relative grid h-12 w-12 place-items-center overflow-hidden rounded-lg border border-teal-300/20 bg-slate-900/45 transition-all duration-300 hover:-translate-y-1 hover:scale-105 hover:border-teal-100/60 hover:bg-white hover:shadow-[0_0_34px_rgba(94,234,212,0.24)]"
                  >
                    <span className="absolute inset-0 translate-y-full bg-gradient-to-t from-teal-300/20 to-transparent transition-transform duration-300 group-hover:translate-y-0" />
                    <span className="relative grid h-6 w-6 place-items-center">
                      <social.icon className="absolute h-5 w-5 text-slate-400 transition-all duration-300 group-hover:scale-75 group-hover:opacity-0" />
                      <BrandIcon className="absolute h-6 w-6 scale-75 opacity-0 transition-all duration-300 group-hover:scale-100 group-hover:opacity-100" />
                    </span>
                  </a>
                );
              })}
            </div>
          </div>

        </div>

        <div className="border-t border-white/10 pt-8">
          <div className="flex flex-col items-center justify-between gap-4 md:flex-row">
            <p className="text-sm font-light text-slate-400">
              © {currentYear} PRASADIKA AI. All rights reserved.
            </p>
            <div className="flex items-center gap-6">
              <a
                href="mailto:prasadikaai@gmail.com?subject=Privacy%20Policy%20Request"
                className="text-sm font-light text-slate-400 transition-colors duration-300 hover:text-teal-200"
              >
                Privacy Policy
              </a>
              <a
                href="mailto:prasadikaai@gmail.com?subject=Terms%20of%20Service%20Request"
                className="text-sm font-light text-slate-400 transition-colors duration-300 hover:text-teal-200"
              >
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
