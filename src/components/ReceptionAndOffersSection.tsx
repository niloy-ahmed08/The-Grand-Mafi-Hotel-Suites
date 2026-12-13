import React from 'react';
import {
  ArrowRight,
  Briefcase,
  Car,
  Check,
  Clock,
  Expand,
  Luggage,
  Plane,
  ShieldCheck,
  Wifi,
  Zap,
} from 'lucide-react';
import { FACILITY_ITEMS, OFFER_ITEMS, PHOTO_FACILITIES } from '../data/hotelData';
import { FacilityItem, OfferItem, PhotoAsset } from '../types/hotel';
import { LuxuryImage } from './LuxuryImage';

interface ReceptionAndOffersSectionProps {
  isPreview?: boolean;
  onViewAll?: () => void;
  onBookOffer: (offer: OfferItem) => void;
  onOpenLightbox: (photos: PhotoAsset[], initialIndex: number, title: string) => void;
}

const FACILITY_ICONS: Record<FacilityItem['iconKey'], React.ReactNode> = {
  concierge: <Clock className="w-4 h-4 text-[#C89D54]" />,
  airport: <Plane className="w-4 h-4 text-[#C89D54]" />,
  luggage: <Luggage className="w-4 h-4 text-[#C89D54]" />,
  support: <Briefcase className="w-4 h-4 text-[#C89D54]" />,
  parking: <Car className="w-4 h-4 text-[#C89D54]" />,
  power: <Zap className="w-4 h-4 text-[#C89D54]" />,
  security: <ShieldCheck className="w-4 h-4 text-[#C89D54]" />,
  wifi: <Wifi className="w-4 h-4 text-[#C89D54]" />,
};

export const ReceptionAndOffersSection: React.FC<ReceptionAndOffersSectionProps> = ({
  isPreview = false,
  onViewAll,
  onBookOffer,
  onOpenLightbox,
}) => {
  const essentialServices = isPreview ? FACILITY_ITEMS.slice(0, 4) : FACILITY_ITEMS;
  const offersToShow = isPreview ? OFFER_ITEMS.slice(0, 2) : OFFER_ITEMS;

  return (
    <section
      aria-labelledby="reception-offers-heading"
      className="py-12 sm:py-16 bg-[#FFFFFF] text-[#12100E] border-t border-[#12100E]/8 animate-section-reveal"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Centered Header matching Our Facilities Reference */}
        <div className="flex flex-col items-center text-center pb-8">
          <p className="text-[11px] font-semibold tracking-[0.16em] uppercase text-[#9B7330]">
            Services · Recreation · 24/7 Hospitality
          </p>
          <h2
            id="reception-offers-heading"
            className="mt-1.5 font-serif text-2xl sm:text-3xl lg:text-4xl font-semibold text-[#12100E] [text-wrap:balance]"
          >
            Our Facilities
          </h2>
          {isPreview && onViewAll && (
            <button
              type="button"
              onClick={onViewAll}
              className="mt-2.5 inline-flex items-center gap-1.5 text-xs font-semibold tracking-wider uppercase text-[#7A1C1C] hover:text-[#12100E] transition-colors cursor-pointer"
            >
              <span>View All Services &amp; Seasonal Offers</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          )}
        </div>

        {/* 3-Column Photo-Backed Facilities Grid (Restaurants, Lounge, Pool, Gym, Salon, Banquet) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-8 sm:gap-x-8 sm:gap-y-10">
          {PHOTO_FACILITIES.map((fac) => {
            const photo = fac.photo;
            return (
              <article key={fac.id} className="group flex flex-col">
                {photo && (
                  <button
                    type="button"
                    onClick={() => onOpenLightbox([photo], 0, fac.title)}
                    aria-label={`Zoom photo of ${fac.title}`}
                    className="relative w-full h-48 sm:h-52 overflow-hidden bg-[#1E1915] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C89D54]"
                  >
                    <LuxuryImage
                      src={photo.url}
                      alt={photo.alt}
                      caption={photo.caption}
                      className="w-full h-full transition-transform duration-500 group-hover:scale-105"
                    />
                  </button>
                )}

                <div className="pt-3.5 flex items-baseline justify-between gap-2">
                  <h3 className="font-serif text-lg sm:text-xl font-semibold text-[#12100E]">
                    {fac.title}
                  </h3>
                  <span className="text-[11px] font-medium text-[#9B7330] whitespace-nowrap">
                    {fac.availability}
                  </span>
                </div>

                <p className="mt-1.5 text-xs sm:text-sm text-[#4A4036] leading-relaxed">
                  {fac.description}
                </p>
              </article>
            );
          })}
        </div>

        {/* 24/7 Reception & Essential Support Strip */}
        <div className="mt-12 pt-10 border-t border-[#12100E]/10">
          <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 mb-5">
            <h3 className="font-serif text-xl sm:text-2xl font-semibold text-[#12100E]">
              24-Hour Reception &amp; Guest Services
            </h3>
            <span className="text-xs text-[#6A5E52]">
              Dedicated concierge support around the clock
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {essentialServices.map((facility) => (
              <div
                key={facility.id}
                className="bg-[#FAF8F5] border border-[#12100E]/10 rounded-[2px] p-4 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-2.5">
                    <div className="w-8 h-8 rounded-[2px] bg-[#12100E] flex items-center justify-center shrink-0">
                      {FACILITY_ICONS[facility.iconKey]}
                    </div>
                    <span className="text-[11px] font-semibold text-[#7A1C1C] text-right truncate">
                      {facility.availability}
                    </span>
                  </div>
                  <h4 className="font-serif text-base font-semibold text-[#12100E]">
                    {facility.title}
                  </h4>
                  <p className="mt-1.5 text-xs text-[#4A4036] leading-relaxed line-clamp-3">
                    {facility.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Special Offers & Packages */}
        <div className="mt-12 pt-10 border-t border-[#12100E]/10">
          <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 mb-5">
            <h3 className="font-serif text-xl sm:text-2xl font-semibold text-[#12100E]">
              Special Offers &amp; Seasonal Packages
            </h3>
            <span className="text-xs text-[#6A5E52]">
              Select any privilege to apply its discount automatically
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 sm:gap-6">
            {offersToShow.map((offer) => (
              <article
                key={offer.id}
                className="bg-[#FAF8F5] border border-[#12100E]/10 rounded-[2px] overflow-hidden grid grid-cols-1 sm:grid-cols-12"
              >
                <div className="sm:col-span-5 relative h-44 sm:h-auto sm:min-h-[200px] bg-[#1E1915] overflow-hidden">
                  <LuxuryImage
                    src={offer.photo.url}
                    alt={offer.photo.alt}
                    caption={offer.photo.caption}
                    onClick={() => onOpenLightbox([offer.photo], 0, offer.title)}
                    className="w-full h-full cursor-pointer transition-transform duration-500 hover:scale-105"
                  />
                  <button
                    type="button"
                    onClick={() => onOpenLightbox([offer.photo], 0, offer.title)}
                    aria-label={`Zoom image for ${offer.title}`}
                    className="absolute top-2.5 right-2.5 w-8 h-8 flex items-center justify-center rounded-[2px] bg-[#12100E]/75 hover:bg-[#C89D54] text-white hover:text-[#12100E] transition-colors cursor-pointer"
                  >
                    <Expand className="w-3.5 h-3.5" />
                  </button>
                </div>

                <div className="sm:col-span-7 p-4 sm:p-5 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center gap-1.5 text-[11px] font-semibold">
                      <span className="text-[#7A1C1C]">{offer.categoryLabel}</span>
                      <span className="text-[#12100E]/25" aria-hidden="true">
                        ·
                      </span>
                      <span className="text-[#9B7330] tabular-nums">
                        {offer.discountPercent}% Privilege
                      </span>
                    </div>

                    <h4 className="mt-1 font-serif text-lg sm:text-xl font-semibold text-[#12100E]">
                      {offer.title}
                    </h4>
                    <p className="text-[11px] text-[#6A5E52] mt-0.5">{offer.validity}</p>

                    <p className="mt-2 text-xs sm:text-sm text-[#4A4036] leading-relaxed line-clamp-2">
                      {offer.description}
                    </p>

                    <ul className="mt-3 space-y-1 text-xs text-[#3A322B]">
                      {offer.perks.slice(0, 3).map((perk) => (
                        <li key={perk} className="flex items-start gap-1.5">
                          <Check className="w-3.5 h-3.5 text-[#C89D54] shrink-0 mt-0.5" />
                          <span className="line-clamp-1">{perk}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-4 pt-3 border-t border-[#12100E]/10 flex items-center justify-between gap-2">
                    <span className="text-[11px] font-medium text-[#5C5146]">
                      Direct Exclusive
                    </span>
                    <button
                      type="button"
                      onClick={() => onBookOffer(offer)}
                      className="px-4 py-2 bg-gradient-to-r from-[#F59E0B] to-[#D97706] hover:from-[#B45309] hover:to-[#92400E] text-white font-semibold text-xs rounded-[2px] shadow-sm transition-all duration-200 whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      Book Offer
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
