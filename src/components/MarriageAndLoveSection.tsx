import React, { useState } from 'react';
import { ArrowRight, Check, Expand, Heart, Users } from 'lucide-react';
import { MARRIAGE_LOVE_EVENTS, formatBDT } from '../data/hotelData';
import { CelebrationEventItem, PhotoAsset } from '../types/hotel';
import { LuxuryImage } from './LuxuryImage';

interface MarriageAndLoveSectionProps {
  isPreview?: boolean;
  onViewAll?: () => void;
  onBookCelebration: (celebration: CelebrationEventItem) => void;
  onOpenLightbox: (photos: PhotoAsset[], initialIndex: number, title: string) => void;
}

export const MarriageAndLoveSection: React.FC<MarriageAndLoveSectionProps> = ({
  isPreview = false,
  onViewAll,
  onBookCelebration,
  onOpenLightbox,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [activePhotoByEvent, setActivePhotoByEvent] = useState<Record<string, number>>({});

  const categories = ['All', 'Wedding & Akht', 'Mehedi & Holud', 'Love & Anniversary', 'Birthday & Gala'];

  const visibleEvents = isPreview
    ? MARRIAGE_LOVE_EVENTS.slice(0, 2)
    : selectedCategory === 'All'
      ? MARRIAGE_LOVE_EVENTS
      : MARRIAGE_LOVE_EVENTS.filter((item) => item.category === selectedCategory);

  return (
    <section
      aria-labelledby="marriage-love-heading"
      className="py-10 sm:py-14 lg:py-16 bg-[#FFFFFF] text-[#12100E] border-t border-[#12100E]/8 animate-section-reveal"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 pb-6 border-b border-[#12100E]/12">
          <div className="max-w-2xl">
            <p className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.14em] text-[#7A1C1C]">
              <Heart className="w-3.5 h-3.5 text-[#7A1C1C]" />
              <span>Marriage &amp; Love Events · Celebrate Moments, Create Memories</span>
            </p>
            <h2
              id="marriage-love-heading"
              className="mt-1.5 font-serif text-2xl sm:text-3xl lg:text-4xl font-semibold text-[#12100E] [text-wrap:balance]"
            >
              Royal Weddings, Mehedi Nights &amp; Couple Celebrations
            </h2>
            <p className="mt-2 text-[#5C544B] text-sm sm:text-base leading-relaxed">
              Crafted around Bangladeshi wedding traditions and intimate couple escapes—from
              floral Holud pavilions and Akht banquets to rose-petal anniversary suites.
            </p>
          </div>

          {!isPreview ? (
            <div
              role="tablist"
              aria-label="Filter Marriage and Love celebrations"
              className="flex flex-wrap items-center gap-1 p-1 bg-white border border-[#12100E]/12 rounded-[2px] self-start lg:self-auto"
            >
              {categories.map((cat) => {
                const isActive = selectedCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setSelectedCategory(cat)}
                    className={`px-3 py-1.5 text-xs font-semibold rounded-[2px] transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      isActive
                        ? 'bg-[#7A1C1C] text-white'
                        : 'text-[#4A4036] hover:text-[#12100E]'
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>
          ) : (
            onViewAll && (
              <button
                type="button"
                onClick={onViewAll}
                className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#B45309] hover:text-[#12100E] transition-colors whitespace-nowrap shrink-0 cursor-pointer self-start lg:self-auto"
              >
                <span>Explore All Marriage &amp; Love Packages</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            )
          )}
        </div>

        {/* Clean White Luxury Celebration Cards */}
        <div className="mt-7 grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
          {visibleEvents.map((eventItem) => {
            const photoIdx = activePhotoByEvent[eventItem.id] ?? 0;
            const currentPhoto = eventItem.photos[photoIdx] || eventItem.photos[0];

            return (
              <article
                key={eventItem.id}
                className="bg-[#FAF8F5] border border-[#12100E]/10 hover:border-[#D97706]/50 rounded-[2px] overflow-hidden flex flex-col transition-colors"
              >
                {/* Photo Stage with Overlaid Switcher */}
                <div className="relative h-48 sm:h-52 lg:h-56 bg-[#EFECE6] overflow-hidden">
                  <LuxuryImage
                    src={currentPhoto.url}
                    alt={currentPhoto.alt}
                    caption={currentPhoto.caption}
                    objectPosition={currentPhoto.objectPosition}
                    onClick={() => onOpenLightbox(eventItem.photos, photoIdx, eventItem.title)}
                    className="w-full h-full cursor-pointer transition-transform duration-500 hover:scale-105"
                  />

                  <button
                    type="button"
                    onClick={() => onOpenLightbox(eventItem.photos, photoIdx, eventItem.title)}
                    aria-label={`Zoom gallery for ${eventItem.title}`}
                    className="absolute top-2.5 right-2.5 w-8 h-8 flex items-center justify-center rounded-[2px] bg-white/90 hover:bg-[#D97706] text-[#12100E] hover:text-white border border-[#12100E]/10 transition-colors cursor-pointer"
                  >
                    <Expand className="w-3.5 h-3.5" />
                  </button>

                  <div className="absolute bottom-2.5 left-2.5 right-2.5 flex items-center justify-between gap-2">
                    <div className="flex items-center gap-1.5 bg-white/90 backdrop-blur-sm p-1 rounded-[2px] shadow-sm">
                      {eventItem.photos.map((photo, idx) => (
                        <button
                          key={photo.id}
                          type="button"
                          onClick={() =>
                            setActivePhotoByEvent((prev) => ({
                              ...prev,
                              [eventItem.id]: idx,
                            }))
                          }
                          aria-label={`View photo ${idx + 1} for ${eventItem.title}`}
                          className={`w-10 h-6 rounded-[1px] overflow-hidden border transition-all cursor-pointer ${
                            idx === photoIdx
                              ? 'border-[#D97706] ring-1 ring-[#D97706]'
                              : 'border-[#12100E]/20 opacity-70 hover:opacity-100'
                          }`}
                        >
                          <LuxuryImage
                            src={photo.url}
                            alt={photo.alt}
                            objectPosition={photo.objectPosition}
                            className="w-full h-full"
                          />
                        </button>
                      ))}
                    </div>

                    <span className="px-2 py-1 bg-white/92 text-[11px] font-medium text-[#12100E] flex items-center gap-1.5 rounded-[2px] shadow-sm">
                      <Users className="w-3 h-3 text-[#B45309]" />
                      {eventItem.capacityLabel}
                    </span>
                  </div>
                </div>

                {/* Clean Light Card Body */}
                <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex flex-wrap items-center gap-1.5 text-[11px] font-semibold">
                      <span className="text-[#7A1C1C]">{eventItem.category}</span>
                      <span className="text-[#12100E]/25" aria-hidden="true">
                        ·
                      </span>
                      <span className="text-[#6A5E52]">{eventItem.tagline}</span>
                    </div>

                    <h3 className="mt-1.5 font-serif text-lg sm:text-xl font-semibold text-[#12100E]">
                      {eventItem.title}
                    </h3>

                    <p className="mt-2 text-xs sm:text-sm text-[#5C544B] leading-relaxed line-clamp-2">
                      {eventItem.description}
                    </p>

                    <ul className="mt-3 space-y-1.5 text-xs text-[#2E2720]">
                      {eventItem.highlights.slice(0, 3).map((highlight) => (
                        <li key={highlight} className="flex items-start gap-2">
                          <Check className="w-3.5 h-3.5 text-[#D97706] shrink-0 mt-0.5" />
                          <span className="line-clamp-1">{highlight}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-4 pt-3 border-t border-[#12100E]/10 flex flex-wrap items-center justify-between gap-3">
                    <div className="tabular-nums">
                      <span className="text-[11px] text-[#6A5E52] block">Starting From</span>
                      <span className="text-base sm:text-lg font-bold text-[#B45309]">
                        {formatBDT(eventItem.startingRate)}
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={() => onBookCelebration(eventItem)}
                      className="px-4 py-2 bg-gradient-to-r from-[#F59E0B] to-[#D97706] hover:from-[#B45309] hover:to-[#92400E] text-white font-semibold text-xs rounded-[2px] shadow-sm transition-all duration-200 whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      {eventItem.bookingType === 'room'
                        ? 'Book Couple Celebration'
                        : 'Reserve Event Date'}
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
