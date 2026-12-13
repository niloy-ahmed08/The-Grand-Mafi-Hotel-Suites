import React, { useState } from 'react';
import { MapPin, Menu, Phone, X } from 'lucide-react';
import { HOTEL_INFO, NAV_ITEMS } from '../data/hotelData';
import { NavSection } from '../types/hotel';
import { BrandLogo } from './BrandLogo';

interface HeaderProps {
  activeSection: NavSection;
  onNavigate: (section: NavSection) => void;
  onOpenBooking: () => void;
  customLogoUrl?: string;
}

export const Header: React.FC<HeaderProps> = ({
  activeSection,
  onNavigate,
  onOpenBooking,
  customLogoUrl,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNavClick = (section: NavSection) => {
    onNavigate(section);
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 bg-white border-b border-[#12100E]/10 shadow-[0_1px_10px_rgba(18,16,14,0.03)]">
      {/* Top Row: Brand Wordmark (Left) · Hotel Name + Address + Phones (Center) · Book Now (Right) */}
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-2 sm:gap-6 py-2.5 sm:py-3 lg:py-4">
          {/* Left: Editorial Brand Logo */}
          <button
            type="button"
            onClick={() => handleNavClick('home')}
            className="text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A68C52] rounded-sm cursor-pointer min-w-0"
            aria-label="Go to The Grand Mafi Hotel & Suites Home"
          >
            <div className="sm:hidden">
              <BrandLogo variant="dark" compact logoUrl={customLogoUrl} />
            </div>
            <div className="hidden sm:block">
              <BrandLogo variant="header-editorial" logoUrl={customLogoUrl} />
            </div>
          </button>

          {/* Center: Stacked Hotel Title, Mirabazar Address & Phone Numbers (Desktop) */}
          <div className="hidden lg:flex flex-col items-start justify-center space-y-1 text-left">
            <p className="font-sans text-lg font-normal text-[#12100E] leading-snug tracking-tight">
              {HOTEL_INFO.fullName}
            </p>

            <button
              type="button"
              onClick={() => handleNavClick('contact')}
              className="flex items-center gap-2 text-xs text-[#5C544B] hover:text-[#12100E] transition-colors whitespace-nowrap cursor-pointer"
            >
              <MapPin className="w-3.5 h-3.5 text-[#6A5E52] shrink-0" />
              <span>{HOTEL_INFO.address}</span>
            </button>

            <div className="flex items-center gap-2 text-xs text-[#5C544B] tabular-nums whitespace-nowrap">
              <Phone className="w-3.5 h-3.5 text-[#6A5E52] shrink-0" />
              <a
                href={`tel:${HOTEL_INFO.phones[0]}`}
                className="hover:text-[#9E8248] transition-colors"
              >
                {HOTEL_INFO.phones[0]}
              </a>
              <span className="text-[#5C544B]/60" aria-hidden="true">
                /
              </span>
              <a
                href={`tel:${HOTEL_INFO.phones[1]}`}
                className="hover:text-[#9E8248] transition-colors"
              >
                {HOTEL_INFO.phones[1]}
              </a>
            </div>
          </div>

          {/* Right: Amber-Gold Book Now CTA matching Logo Color + Mobile/Tablet Menu Trigger */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={onOpenBooking}
              className="px-3.5 sm:px-7 lg:px-9 py-2 sm:py-2.5 lg:py-3 bg-gradient-to-r from-[#F59E0B] to-[#D97706] hover:from-[#B45309] hover:to-[#92400E] text-white font-semibold text-xs sm:text-sm tracking-wide rounded-[2px] shadow-sm transition-all duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#12100E]"
            >
              Book Now
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-[2px] border border-[#12100E]/15 text-[#12100E] hover:bg-[#FAF8F5] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D97706]"
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Bottom Row: Centered Horizontal Navigation with Thin Vertical Separators (Desktop) */}
      <div className="hidden lg:block border-t border-[#12100E]/8 bg-white">
        <nav
          aria-label="Primary Hotel Navigation"
          className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-center py-3"
        >
          <div className="flex items-center justify-center flex-wrap">
            {NAV_ITEMS.map((item, idx) => {
              const isActive = activeSection === item.id;
              return (
                <React.Fragment key={item.id}>
                  {idx > 0 && (
                    <span
                      className="h-3.5 w-[1px] bg-[#F59E0B]/55 mx-5 xl:mx-7 shrink-0"
                      aria-hidden="true"
                    />
                  )}
                  <button
                    type="button"
                    onClick={() => handleNavClick(item.id)}
                    className={`relative py-1 text-[13px] tracking-[0.08em] uppercase whitespace-nowrap shrink-0 transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D97706] rounded-sm ${
                      isActive
                        ? 'text-[#D97706] font-semibold'
                        : 'text-[#1E1915] hover:text-[#D97706] font-medium'
                    }`}
                  >
                    {item.label}
                    <span
                      className={`absolute left-0 right-0 -bottom-0.5 h-[1.5px] bg-[#D97706] transition-transform duration-200 origin-center ${
                        isActive ? 'scale-x-100' : 'scale-x-0'
                      }`}
                    />
                  </button>
                </React.Fragment>
              );
            })}
          </div>
        </nav>
      </div>

      {/* Responsive Mobile & Tablet Menu Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-[#12100E]/10 bg-[#FAF8F5] px-4 py-4 space-y-3 animate-section-reveal max-h-[78vh] overflow-y-auto">
          <nav
            aria-label="Mobile Navigation"
            className="grid grid-cols-1 sm:grid-cols-2 gap-1.5"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNavClick(item.id)}
                  className={`flex items-center justify-between px-3.5 py-3 text-xs uppercase tracking-[0.08em] font-semibold rounded-[2px] text-left transition-colors cursor-pointer ${
                    isActive
                      ? 'bg-[#12100E] text-[#E2B969]'
                      : 'bg-white border border-[#12100E]/10 text-[#1E1915] hover:border-[#A68C52]'
                  }`}
                >
                  <span>{item.label}</span>
                  {isActive && <span className="text-[10px] text-[#E2B969]">Active</span>}
                </button>
              );
            })}
          </nav>

          <div className="pt-3 border-t border-[#12100E]/10 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-[#4A4036]">
            <div className="flex items-center gap-2">
              <MapPin className="w-3.5 h-3.5 text-[#A68C52] shrink-0" />
              <span>{HOTEL_INFO.address}</span>
            </div>
            <div className="flex flex-wrap items-center gap-2 tabular-nums">
              <Phone className="w-3.5 h-3.5 text-[#A68C52] shrink-0" />
              <a href={`tel:${HOTEL_INFO.phones[0]}`} className="font-semibold underline">
                {HOTEL_INFO.phones[0]}
              </a>
              <span>/</span>
              <a href={`tel:${HOTEL_INFO.phones[1]}`} className="font-semibold underline">
                {HOTEL_INFO.phones[1]}
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
