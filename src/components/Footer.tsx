import React from 'react';
import { MapPin, Phone } from 'lucide-react';
import { HOTEL_INFO, NAV_ITEMS } from '../data/hotelData';
import { NavSection } from '../types/hotel';
import { BrandLogo } from './BrandLogo';

interface FooterProps {
  onNavigate: (section: NavSection) => void;
  onOpenBooking: () => void;
  customLogoUrl?: string;
}

export const Footer: React.FC<FooterProps> = ({
  onNavigate,
  onOpenBooking,
  customLogoUrl,
}) => {
  return (
    <footer className="bg-[#12100E] text-[#FAF8F5] border-t border-[#C89D54]/25">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-10 border-b border-white/10">
          {/* Brand Column */}
          <div className="md:col-span-5 space-y-4">
            <BrandLogo variant="light" logoUrl={customLogoUrl} />
            <p className="text-sm text-[#FAF8F5]/80 leading-relaxed max-w-sm">
              {HOTEL_INFO.promisePrimary}. Experience thoughtful suites, heritage Sylheti cuisine,
              royal celebrations, and executive hospitality in Mirabazar.
            </p>
            <p className="font-serif italic text-sm text-[#E2B969]">
              &ldquo;{HOTEL_INFO.promiseSecondary}&rdquo;
            </p>
          </div>

          {/* Navigation Column */}
          <div className="md:col-span-3 space-y-3">
            <h4 className="text-xs font-semibold tracking-[0.14em] text-[#E2B969]">
              Explore Hotel
            </h4>
            <ul className="space-y-2 text-sm text-[#FAF8F5]/80">
              {NAV_ITEMS.map((item) => (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => onNavigate(item.id)}
                    className="hover:text-[#E2B969] transition-colors cursor-pointer"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Column */}
          <div className="md:col-span-4 space-y-3">
            <h4 className="text-xs font-semibold tracking-[0.14em] text-[#E2B969]">
              Direct Reservations
            </h4>
            <div className="space-y-2.5 text-sm text-[#FAF8F5]/85">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#C89D54] shrink-0 mt-1" />
                <span>{HOTEL_INFO.address}</span>
              </div>
              <div className="flex items-start gap-2.5 tabular-nums">
                <Phone className="w-4 h-4 text-[#C89D54] shrink-0 mt-1" />
                <div className="flex flex-col gap-1">
                  {HOTEL_INFO.phones.map((phone) => (
                    <a
                      key={phone}
                      href={`tel:${phone}`}
                      className="hover:text-[#E2B969] transition-colors"
                    >
                      {phone}
                    </a>
                  ))}
                </div>
              </div>
            </div>

            <div className="pt-2">
              <button
                type="button"
                onClick={onOpenBooking}
                className="px-5 py-2.5 bg-gradient-to-r from-[#F59E0B] to-[#D97706] hover:from-[#B45309] hover:to-[#92400E] text-white font-semibold text-xs rounded-[2px] shadow-sm transition-all duration-200 cursor-pointer"
              >
                Reserve Your Stay
              </button>
            </div>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#FAF8F5]/60">
          <p>
            © {new Date().getFullYear()} {HOTEL_INFO.fullName}. All rights reserved.
          </p>
          <p>Mirabazar, Sylhet - 3100, Bangladesh · 24/7 Hospitality Desk</p>
        </div>
      </div>
    </footer>
  );
};
