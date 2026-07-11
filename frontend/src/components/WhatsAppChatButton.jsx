import React, { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';

export const WHATSAPP_URL = 'https://wa.me/919352834013?text=Hi%20Prasadika%20AI%2C%20I%20want%20to%20discuss%20a%20project.';

export const WhatsAppIcon = ({ className }) => (
  <svg className={className} viewBox="0 0 24 24" aria-hidden="true" focusable="false">
    <path
      fill="currentColor"
      d="M12 2.2A9.7 9.7 0 0 0 3.6 16.8L2.4 21.2l4.5-1.2A9.7 9.7 0 1 0 12 2.2Zm0 17.6a7.8 7.8 0 0 1-4-1.1l-.3-.2-2.7.7.7-2.6-.2-.3A7.8 7.8 0 1 1 12 19.8Zm4.3-5.9c-.2-.1-1.4-.7-1.6-.8s-.4-.1-.6.1-.7.8-.8 1c-.2.2-.3.2-.6.1a6.4 6.4 0 0 1-3.2-2.8c-.2-.3 0-.4.1-.6l.4-.5c.1-.2.2-.3.3-.5.1-.2 0-.4 0-.5s-.6-1.5-.8-2c-.2-.5-.4-.4-.6-.4h-.5c-.2 0-.5.1-.7.3-.2.2-.9.9-.9 2.2s.9 2.5 1 2.7c.1.2 1.8 2.8 4.4 3.9.6.3 1.1.4 1.5.5.6.2 1.2.1 1.6.1.5-.1 1.4-.6 1.6-1.1.2-.6.2-1 .1-1.1-.1-.2-.3-.2-.6-.3Z"
    />
  </svg>
);

const WhatsAppChatButton = () => {
  const [isFooterVisible, setIsFooterVisible] = useState(false);
  const location = useLocation();
  const isContactPage = location.pathname === '/contact';

  useEffect(() => {
    let frameId;

    const updateFooterVisibility = () => {
      if (frameId) {
        window.cancelAnimationFrame(frameId);
      }

      frameId = window.requestAnimationFrame(() => {
        const footer = document.querySelector('footer');

        if (!footer) {
          setIsFooterVisible(false);
          return;
        }

        const footerTop = footer.getBoundingClientRect().top;
        setIsFooterVisible(footerTop <= window.innerHeight);
      });
    };

    updateFooterVisibility();
    window.addEventListener('scroll', updateFooterVisibility, { passive: true });
    window.addEventListener('resize', updateFooterVisibility);

    return () => {
      if (frameId) {
        window.cancelAnimationFrame(frameId);
      }

      window.removeEventListener('scroll', updateFooterVisibility);
      window.removeEventListener('resize', updateFooterVisibility);
    };
  }, [location.pathname]);

  if (isContactPage || isFooterVisible) {
    return null;
  }

  return (
    <a
      href={WHATSAPP_URL}
      aria-label="Chat with us on WhatsApp"
      target="_blank"
      rel="noopener noreferrer"
      className="whatsapp-chat-button group fixed bottom-[5.5rem] right-10 z-[60] inline-flex h-16 w-16 items-center justify-start overflow-hidden rounded-full border border-emerald-200/25 bg-slate-950/82 px-2 text-white shadow-[0_0_30px_rgba(16,185,129,0.2),0_18px_40px_rgba(0,0,0,0.32)] backdrop-blur-2xl transition-all duration-500 hover:-translate-y-1 hover:border-emerald-200/50 hover:bg-slate-950/92 hover:shadow-[0_0_40px_rgba(16,185,129,0.28),0_22px_48px_rgba(0,0,0,0.36)] focus-visible:w-[17.5rem] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-emerald-200 md:bottom-28 md:right-16 md:h-20 md:w-20 md:hover:w-[17.5rem] md:focus-visible:w-[17.5rem]"
    >
      <span className="absolute -inset-1 rounded-full bg-emerald-300/10 blur-md transition-opacity duration-300 group-hover:opacity-80" />
      <span className="absolute inset-0 rounded-full bg-[linear-gradient(115deg,rgba(255,255,255,0.12),transparent_36%,rgba(16,185,129,0.14)_72%,transparent)]" />
      <span className="relative grid h-12 w-12 shrink-0 place-items-center rounded-full bg-[#25D366] text-white shadow-[0_0_26px_rgba(37,211,102,0.5)] transition-transform duration-300 group-hover:scale-105 md:h-16 md:w-16">
        <WhatsAppIcon className="h-8 w-8 md:h-10 md:w-10" />
      </span>
      <span className="relative ml-3 hidden w-[12.75rem] min-w-0 translate-x-2 items-center gap-3 opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100 group-focus-visible:translate-x-0 group-focus-visible:opacity-100 md:flex">
        <span className="h-10 w-px bg-gradient-to-b from-transparent via-emerald-200/30 to-transparent" />
        <span className="flex flex-col whitespace-nowrap text-left">
          <span className="text-lg font-medium leading-tight text-white">Chat on WhatsApp</span>
        </span>
      </span>
    </a>
  );
};

export default WhatsAppChatButton;
