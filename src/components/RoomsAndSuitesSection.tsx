import React, { useState } from 'react';
import { ArrowRight, Plus } from 'lucide-react';
import { ROOMS_DATA, formatBDT } from '../data/hotelData';
import { PhotoAsset, RoomCategory, RoomItem } from '../types/hotel';
import { LuxuryImage } from './LuxuryImage';

interface RoomsAndSuitesSectionProps {
  isPreview?: boolean;
  onViewAll?: () => void;
  onBookRoom: (room: RoomItem) => void;
  onOpenLightbox: (photos: PhotoAsset[], initialIndex: number, title: string) => void;
}

const CATEGORIES: RoomCategory[] = ['All', 'Single', 'Couple', 'Twin', 'Family', 'Executive'];

export const RoomsAndSuitesSection: React.FC<RoomsAndSuitesSectionProps> = ({
  isPreview = false,
  onViewAll,
  onBookRoom,
  onOpenLightbox,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<RoomCategory>('All');

  const visibleRooms = isPreview
    ? ROOMS_DATA
    : selectedCategory === 'All'
      ? ROOMS_DATA
      : ROOMS_DATA.filter((room) => room.category === selectedCategory);

  return (
    <section
      aria-labelledby="rooms-heading"
      className="py-12 sm:py-16 bg-[#FFFFFF] text-[#12100E] animate-section-reveal"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col items-center text-center pb-8">
          <div className="w-full max-w-md border-t border-[#12100E]/15 pt-4">
            <p className="text-[11px] font-semibold tracking-[0.2em] uppercase text-[#6A5E52]">
              Hospitality Redefined · Could Also Be Interest For You
            </p>
          </div>
          <h2
            id="rooms-heading"
            className="mt-2 font-serif text-2xl sm:text-3xl lg:text-4xl font-semibold text-[#12100E] [text-wrap:balance]"
          >
            Our Rooms &amp; Signature Suites
          </h2>

          {!isPreview ? (
            <div
              role="tablist"
              aria-label="Filter rooms by category"
              className="mt-5 flex flex-wrap items-center justify-center gap-1 p-1 bg-[#FAF8F5] border border-[#12100E]/10 rounded-[2px]"
            >
              {CATEGORIES.map((category) => {
                const isActive = selectedCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setSelectedCategory(category)}
                    className={`px-3.5 py-1.5 text-xs font-semibold rounded-[2px] transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      isActive
                        ? 'bg-[#12100E] text-[#E2B969]'
                        : 'text-[#4A4036] hover:text-[#12100E]'
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>
          ) : (
            onViewAll && (
              <button
                type="button"
                onClick={onViewAll}
                className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold tracking-wider uppercase text-[#9B7330] hover:text-[#12100E] transition-colors cursor-pointer"
              >
                <span>Compare Full Suite Specs &amp; Filter</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            )
          )}
        </div>

        {/* Clean Minimalist 3x2 Rooms Grid matching Reference Aesthetic */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-10 sm:gap-x-8 sm:gap-y-12">
          {visibleRooms.map((room) => {
            const primaryPhoto = room.photos[0];

            return (
              <article key={room.id} className="group flex flex-col items-center text-center">
                {/* Clean Photo with Subtle Centered '+' Lightbox Overlay */}
                <button
                  type="button"
                  onClick={() => onOpenLightbox(room.photos, 0, room.name)}
                  aria-label={`View photo gallery for ${room.name}`}
                  className="relative w-full h-48 sm:h-52 lg:h-56 overflow-hidden bg-[#1E1915] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C89D54]"
                >
                  <LuxuryImage
                    src={primaryPhoto.url}
                    alt={primaryPhoto.alt}
                    caption={primaryPhoto.caption}
                    objectPosition={primaryPhoto.objectPosition}
                    className="w-full h-full transition-transform duration-500 group-hover:scale-105"
                  />

                  <div className="absolute inset-0 bg-[#12100E]/0 group-hover:bg-[#12100E]/35 transition-colors duration-300 flex items-center justify-center">
                    <span className="w-11 h-11 rounded-full flex items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <Plus className="w-8 h-8 stroke-[1.25]" />
                    </span>
                  </div>
                </button>

                {/* Centered Suite Name */}
                <h3 className="mt-4 font-serif text-lg sm:text-xl font-semibold text-[#12100E] tracking-wide">
                  {room.name}
                </h3>

                {/* 3-Column Stat Bar with Thin Vertical Borders */}
                <div className="mt-3.5 w-full max-w-[290px] grid grid-cols-3 items-center divide-x divide-[#12100E]/20">
                  <div className="px-2 flex flex-col items-center">
                    <span className="text-lg sm:text-xl font-semibold text-[#12100E] tabular-nums leading-none">
                      {room.sizeSqM}
                    </span>
                    <span className="mt-1.5 text-[9px] sm:text-[10px] tracking-[0.08em] uppercase text-[#5C5146] leading-tight">
                      Size
                      <br />
                      M2
                    </span>
                  </div>

                  <div className="px-2 flex flex-col items-center">
                    <span className="text-lg sm:text-xl font-semibold text-[#12100E] tabular-nums leading-none">
                      {room.maxAdults}
                    </span>
                    <span className="mt-1.5 text-[9px] sm:text-[10px] tracking-[0.08em] uppercase text-[#5C5146] leading-tight">
                      Max
                      <br />
                      Adults
                    </span>
                  </div>

                  <div className="px-2 flex flex-col items-center">
                    <span className="text-lg sm:text-xl font-semibold text-[#12100E] tabular-nums leading-none">
                      {room.maxChildren}
                    </span>
                    <span className="mt-1.5 text-[9px] sm:text-[10px] tracking-[0.08em] uppercase text-[#5C5146] leading-tight">
                      Max
                      <br />
                      Children
                    </span>
                  </div>
                </div>

                {/* Underlined Book Now From BDT CTA */}
                <button
                  type="button"
                  onClick={() => onBookRoom(room)}
                  className="mt-4 pb-1 border-b border-[#12100E]/75 hover:border-[#9B7330] text-[11px] font-semibold tracking-[0.14em] uppercase text-[#12100E] hover:text-[#9B7330] transition-colors tabular-nums cursor-pointer"
                >
                  Book Now From {formatBDT(room.ratePerNight)}
                </button>
              </article>
            );
          })}
        </div>

        {/* Full Suite Comparison Strip on dedicated Rooms view */}
        {!isPreview && (
          <div className="mt-14 bg-[#FAF8F5] border border-[#12100E]/10 rounded-[2px] p-5 sm:p-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b border-[#12100E]/10">
              <div>
                <h3 className="font-serif text-lg sm:text-xl font-semibold text-[#12100E]">
                  Standard Suite Rates &amp; Specifications
                </h3>
                <p className="text-xs text-[#6A5E52] mt-0.5">
                  All tariffs include complimentary high-speed Wi-Fi, 24/7 room service, climate AC,
                  and daily housekeeping.
                </p>
              </div>
              <span className="text-xs text-[#7A1C1C] font-medium">
                Check-in 2:00 PM · Check-out 12:00 PM
              </span>
            </div>

            <div className="mt-3 overflow-x-auto">
              <table className="w-full text-left text-xs sm:text-sm border-collapse min-w-[560px]">
                <thead>
                  <tr className="border-b border-[#12100E]/10 text-xs text-[#6A5E52]">
                    <th className="py-2.5 pr-4 font-semibold">Suite Category</th>
                    <th className="py-2.5 px-4 font-semibold">Bed Configuration</th>
                    <th className="py-2.5 px-4 font-semibold">Size</th>
                    <th className="py-2.5 px-4 font-semibold">Occupancy</th>
                    <th className="py-2.5 pl-4 font-semibold text-right">Nightly Rate</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#12100E]/8">
                  {ROOMS_DATA.map((room) => (
                    <tr key={room.id} className="hover:bg-white/80 transition-colors">
                      <td className="py-2.5 pr-4 font-semibold text-[#12100E]">{room.name}</td>
                      <td className="py-2.5 px-4 text-[#4A4036]">{room.bedConfig}</td>
                      <td className="py-2.5 px-4 text-[#4A4036] tabular-nums">
                        {room.sizeSqM} m² ({room.sizeSqFt} sq ft)
                      </td>
                      <td className="py-2.5 px-4 text-[#4A4036]">{room.capacityLabel}</td>
                      <td className="py-2.5 pl-4 text-right font-semibold text-[#12100E] tabular-nums">
                        {formatBDT(room.ratePerNight)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
