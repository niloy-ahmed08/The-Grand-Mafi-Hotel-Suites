import React, { useState } from 'react';
import { Headset, Phone, X } from 'lucide-react';
import { HOTEL_INFO } from '../data/hotelData';

export const FloatingContactMenu: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);

  const whatsappUrl = `https://wa.me/${HOTEL_INFO.whatsappNumber}?text=${encodeURIComponent(
    'Hello The Grand Mafi Hotel & Suites, I would like assistance with a booking.'
  )}`;
  const messengerUrl = 'https://m.me/thegrandmafi';
  const telUrl = `tel:${HOTEL_INFO.phones[0]}`;

  return (
    <div
      className="fixed bottom-4 right-4 sm:bottom-7 sm:right-7 z-50 flex items-center justify-center"
      aria-label="Quick Contact Shortcuts"
    >
      {/* 1. Top Satellite: WhatsApp */}
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        title="WhatsApp Concierge"
        tabIndex={isOpen ? 0 : -1}
        className={`absolute w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-white hover:bg-[#FAF8F5] shadow-[0_8px_24px_rgba(18,16,14,0.22)] border border-[#12100E]/10 flex items-center justify-center transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] delay-75 ${
          isOpen
            ? 'translate-x-0 -translate-y-[68px] sm:-translate-y-[84px] opacity-100 scale-100 pointer-events-auto'
            : 'translate-x-0 translate-y-0 opacity-0 scale-50 pointer-events-none'
        }`}
      >
        <svg viewBox="0 0 24 24" className="w-5 h-5 sm:w-6 sm:h-6 text-[#25D366]" fill="currentColor" aria-hidden="true">
          <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2zm5.8 14.07c-.24.68-1.41 1.3-1.95 1.38-.5.07-1.14.1-1.84-.12-.43-.14-.98-.32-1.69-.63-2.97-1.28-4.91-4.29-5.06-4.49-.15-.2-1.21-1.61-1.21-3.07 0-1.46.76-2.18 1.03-2.48.27-.3.59-.37.79-.37.2 0 .4 0 .57.01.18.01.43-.07.67.51.25.6.84 2.06.91 2.21.08.15.13.33.03.53-.1.2-.15.33-.3.5-.15.18-.32.4-.45.54-.15.15-.31.31-.13.61.18.3.78 1.29 1.68 2.09 1.15 1.03 2.12 1.35 2.42 1.5.3.15.48.13.66-.08.18-.2.76-.89.96-1.19.2-.3.4-.25.68-.15.28.1 1.76.83 2.06.98.3.15.5.22.58.35.08.13.08.73-.17 1.41z" />
        </svg>
      </a>

      {/* 2. Diagonal Quarter-Arc Satellite: Messenger */}
      <a
        href={messengerUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Message on Facebook Messenger"
        title="Facebook Messenger"
        tabIndex={isOpen ? 0 : -1}
        className={`absolute w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-white hover:bg-[#FAF8F5] shadow-[0_8px_24px_rgba(18,16,14,0.22)] border border-[#12100E]/10 flex items-center justify-center transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] delay-150 ${
          isOpen
            ? '-translate-x-[50px] -translate-y-[50px] sm:-translate-x-[62px] sm:-translate-y-[62px] opacity-100 scale-100 pointer-events-auto'
            : 'translate-x-0 translate-y-0 opacity-0 scale-50 pointer-events-none'
        }`}
      >
        <svg viewBox="0 0 24 24" className="w-5 h-5 sm:w-6 sm:h-6 text-[#0084FF]" fill="currentColor" aria-hidden="true">
          <path d="M12 2C6.48 2 2 6.14 2 11.26c0 2.91 1.44 5.5 3.7 7.19V22l3.38-1.86c.91.25 1.88.39 2.92.39 5.52 0 10-4.14 10-9.27S17.52 2 12 2zm1.03 12.46l-2.55-2.72-4.97 2.72 5.47-5.8 2.61 2.72 4.91-2.72-5.47 5.8z" />
        </svg>
      </a>

      {/* 3. Left Satellite: Direct Phone Call */}
      <a
        href={telUrl}
        aria-label={`Call ${HOTEL_INFO.phones[0]}`}
        title={`Call ${HOTEL_INFO.phones[0]}`}
        tabIndex={isOpen ? 0 : -1}
        className={`absolute w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-white hover:bg-[#FAF8F5] shadow-[0_8px_24px_rgba(18,16,14,0.22)] border border-[#12100E]/10 flex items-center justify-center text-[#12100E] transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] delay-200 ${
          isOpen
            ? '-translate-x-[68px] sm:-translate-x-[84px] translate-y-0 opacity-100 scale-100 pointer-events-auto'
            : 'translate-x-0 translate-y-0 opacity-0 scale-50 pointer-events-none'
        }`}
      >
        <Phone className="w-4 h-4 sm:w-5 sm:h-5" />
      </a>

      {/* Main Red Circular Toggle Button (Headset when closed -> X when open) */}
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-expanded={isOpen}
        aria-label={isOpen ? 'Close quick contact menu' : 'Open quick contact menu'}
        className="relative z-10 w-13 h-13 sm:w-14 sm:h-14 rounded-full bg-[#E11D48] hover:bg-[#BE123C] text-white shadow-[0_10px_28px_rgba(225,29,72,0.42)] flex items-center justify-center transition-transform duration-300 hover:scale-105 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#12100E]"
      >
        <span className={`transition-transform duration-300 ${isOpen ? 'rotate-90' : 'rotate-0'}`}>
          {isOpen ? <X className="w-6 h-6" /> : <Headset className="w-6 h-6" />}
        </span>
      </button>
    </div>
  );
};
