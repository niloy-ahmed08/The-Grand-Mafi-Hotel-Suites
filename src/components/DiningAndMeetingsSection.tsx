import React, { useState } from 'react';
import { ArrowRight, Check, Clock, Expand, Users } from 'lucide-react';
import { DINING_ITEMS, EVENT_VENUES, formatBDT } from '../data/hotelData';
import { DiningItem, EventVenueItem, PhotoAsset } from '../types/hotel';
import { LuxuryImage } from './LuxuryImage';

interface DiningAndMeetingsSectionProps {
  isPreview?: boolean;
  onViewAll?: () => void;
  onBookDining: (dining: DiningItem) => void;
  onBookEvent: (venue: EventVenueItem) => void;
  onOpenLightbox: (photos: PhotoAsset[], initialIndex: number, title: string) => void;
}

type FocusTab = 'all' | 'dining' | 'wedding' | 'corporate';

export const DiningAndMeetingsSection: React.FC<DiningAndMeetingsSectionProps> = ({
  isPreview = false,
  onViewAll,
  onBookDining,
  onBookEvent,
  onOpenLightbox,
}) => {
  const [activeTab, setActiveTab] = useState<FocusTab>('all');
  const [selectedDiningPhotos, setSelectedDiningPhotos] = useState<Record<string, number>>({});
  const [selectedVenuePhotos, setSelectedVenuePhotos] = useState<Record<string, number>>({});

  const showDining = isPreview || activeTab === 'all' || activeTab === 'dining';
  const showWedding = !isPreview && (activeTab === 'all' || activeTab === 'wedding');
  const showCorporate = isPreview || activeTab === 'all' || activeTab === 'corporate';

  const weddingVenue = EVENT_VENUES.find((v) => v.kind === 'wedding');
  const corporateVenue = EVENT_VENUES.find((v) => v.kind === 'corporate');

  return (
    <section
      aria-labelledby="dining-meetings-heading"
      className="py-10 sm:py-14 lg:py-16 bg-[#FFFFFF] text-[#12100E] border-t border-[#12100E]/8 animate-section-reveal"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 pb-6 border-b border-[#12100E]/10">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.14em] text-[#9B7330]">
              Culinary Arts · Banquet Hall · Executive Summits
            </p>
            <h2
              id="dining-meetings-heading"
              className="mt-1.5 font-serif text-2xl sm:text-3xl lg:text-4xl font-semibold text-[#12100E] [text-wrap:balance]"
            >
              Fine Dining &amp; Corporate Meetings
            </h2>
            <p className="mt-2 text-[#4A4036] text-sm sm:text-base leading-relaxed">
              From authentic Sylheti and Mughlai feasts beneath architectural medallions to
              soundproof executive boardrooms equipped for modern strategy summits.
            </p>
          </div>

          {!isPreview ? (
            <div
              role="tablist"
              aria-label="Filter dining and meeting venues"
              className="flex flex-wrap items-center gap-1 p-1 bg-[#FAF8F5] border border-[#12100E]/10 rounded-[2px] self-start lg:self-auto"
            >
              {(
                [
                  { id: 'all', label: 'All Venues' },
                  { id: 'dining', label: 'Fine Dining' },
                  { id: 'wedding', label: 'Banquet Hall' },
                  { id: 'corporate', label: 'Corporate Meetings' },
                ] as { id: FocusTab; label: string }[]
              ).map((tab) => {
                const isActive = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveTab(tab.id)}
                    className={`px-3 py-1.5 text-xs font-semibold rounded-[2px] transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      isActive
                        ? 'bg-[#12100E] text-[#E2B969]'
                        : 'text-[#4A4036] hover:text-[#12100E]'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          ) : (
            onViewAll && (
              <button
                type="button"
                onClick={onViewAll}
                className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#12100E] hover:text-[#9B7330] transition-colors whitespace-nowrap shrink-0 cursor-pointer self-start lg:self-auto"
              >
                <span>Explore Dining &amp; Boardrooms</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            )
          )}
        </div>

        {/* 1. Fine Dining Showcase */}
        {showDining && (
          <div className="mt-8">
            <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 mb-4">
              <h3 className="font-serif text-xl sm:text-2xl font-semibold text-[#12100E]">
                Fine Dining &amp; Tea Conservatory
              </h3>
              <span className="text-xs text-[#6A5E52]">
                In-room dining 24 hours · Buffet breakfast from 6:30 AM
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
              {(isPreview ? DINING_ITEMS.slice(0, 1) : DINING_ITEMS).map((dining) => {
                const photoIdx = selectedDiningPhotos[dining.id] ?? 0;
                const currentPhoto = dining.photos[photoIdx] || dining.photos[0];

                return (
                  <article
                    key={dining.id}
                    className={`bg-[#FAF8F5] border border-[#12100E]/10 rounded-[2px] overflow-hidden flex flex-col ${
                      isPreview ? 'md:col-span-2 md:grid md:grid-cols-12' : ''
                    }`}
                  >
                    <div
                      className={`relative overflow-hidden bg-[#1E1915] ${
                        isPreview
                          ? 'md:col-span-5 h-48 sm:h-56 md:h-full md:min-h-[240px]'
                          : 'h-44 sm:h-48 lg:h-52'
                      }`}
                    >
                      <LuxuryImage
                        src={currentPhoto.url}
                        alt={currentPhoto.alt}
                        caption={currentPhoto.caption}
                        objectPosition={currentPhoto.objectPosition}
                        onClick={() => onOpenLightbox(dining.photos, photoIdx, dining.name)}
                        className="w-full h-full cursor-pointer transition-transform duration-500 hover:scale-105"
                      />
                      <button
                        type="button"
                        onClick={() => onOpenLightbox(dining.photos, photoIdx, dining.name)}
                        aria-label={`Open gallery for ${dining.name}`}
                        className="absolute top-2.5 right-2.5 w-8 h-8 flex items-center justify-center rounded-[2px] bg-[#12100E]/75 hover:bg-[#C89D54] text-[#FAF8F5] hover:text-[#12100E] transition-colors cursor-pointer"
                      >
                        <Expand className="w-3.5 h-3.5" />
                      </button>

                      {/* Overlaid Photo Switcher */}
                      <div className="absolute bottom-2.5 left-2.5 flex items-center gap-1.5 bg-[#12100E]/75 backdrop-blur-sm p-1 rounded-[2px]">
                        {dining.photos.map((photo, idx) => (
                          <button
                            key={photo.id}
                            type="button"
                            onClick={() =>
                              setSelectedDiningPhotos((prev) => ({
                                ...prev,
                                [dining.id]: idx,
                              }))
                            }
                            aria-label={`View dining photo ${idx + 1}`}
                            className={`w-9 h-6 rounded-[1px] overflow-hidden border transition-all cursor-pointer ${
                              idx === photoIdx
                                ? 'border-[#E2B969] ring-1 ring-[#E2B969]'
                                : 'border-white/25 opacity-70 hover:opacity-100'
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
                    </div>

                    <div
                      className={`p-4 sm:p-5 flex flex-col justify-between ${
                        isPreview ? 'md:col-span-7' : ''
                      }`}
                    >
                      <div>
                        <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] text-[#6A5E52]">
                          <span>{dining.cuisineStyle}</span>
                          <span className="inline-flex items-center gap-1">
                            <Clock className="w-3 h-3 text-[#C89D54]" />
                            {dining.timings}
                          </span>
                        </div>

                        <h4 className="mt-1 font-serif text-lg sm:text-xl font-semibold text-[#12100E]">
                          {dining.name}
                        </h4>
                        <p className="text-[11px] font-medium text-[#9B7330]">{dining.subtitle}</p>

                        <p className="mt-2 text-xs sm:text-sm text-[#4A4036] leading-relaxed line-clamp-2">
                          {dining.description}
                        </p>

                        <ul className="mt-3 space-y-1 text-xs text-[#3A322B]">
                          {dining.highlights.slice(0, 3).map((item) => (
                            <li key={item} className="flex items-start gap-1.5">
                              <Check className="w-3.5 h-3.5 text-[#C89D54] shrink-0 mt-0.5" />
                              <span className="line-clamp-1">{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="mt-4 pt-3 border-t border-[#12100E]/10 flex items-center justify-between gap-3">
                        <div className="tabular-nums">
                          <span className="text-[11px] text-[#6A5E52] block">Tasting / Buffet</span>
                          <span className="text-base font-bold text-[#12100E]">
                            {formatBDT(dining.pricePerGuest)}
                          </span>
                          <span className="text-[11px] text-[#6A5E52]"> / guest</span>
                        </div>

                        <button
                          type="button"
                          onClick={() => onBookDining(dining)}
                          className="px-4 py-2 bg-gradient-to-r from-[#F59E0B] to-[#D97706] hover:from-[#B45309] hover:to-[#92400E] text-white font-semibold text-xs rounded-[2px] shadow-sm transition-all duration-200 whitespace-nowrap shrink-0 cursor-pointer"
                        >
                          Reserve Table
                        </button>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        )}

        {/* 2. Banquet Hall & Corporate Meetings */}
        {(showWedding || showCorporate) && (
          <div className="mt-8 space-y-6">
            {[weddingVenue, corporateVenue]
              .filter((venue): venue is EventVenueItem => Boolean(venue))
              .filter(
                (venue) =>
                  (venue.kind === 'wedding' && showWedding) ||
                  (venue.kind === 'corporate' && showCorporate)
              )
              .map((venue, index) => {
                const photoIdx = selectedVenuePhotos[venue.id] ?? 0;
                const activePhoto = venue.photos[photoIdx] || venue.photos[0];
                const isWedding = venue.kind === 'wedding';

                return (
                  <article
                    key={venue.id}
                    className="rounded-[2px] overflow-hidden border grid grid-cols-1 md:grid-cols-12 items-stretch bg-[#FAF8F5] text-[#12100E] border-[#12100E]/12"
                  >
                    <div
                      className={`md:col-span-5 relative h-48 sm:h-56 md:h-auto md:min-h-[260px] overflow-hidden ${
                        index % 2 === 1 ? 'md:order-2' : ''
                      }`}
                    >
                      <LuxuryImage
                        src={activePhoto.url}
                        alt={activePhoto.alt}
                        caption={activePhoto.caption}
                        objectPosition={activePhoto.objectPosition}
                        onClick={() => onOpenLightbox(venue.photos, photoIdx, venue.name)}
                        className="w-full h-full cursor-pointer transition-transform duration-500 hover:scale-105"
                      />
                      <button
                        type="button"
                        onClick={() => onOpenLightbox(venue.photos, photoIdx, venue.name)}
                        aria-label={`Zoom gallery for ${venue.name}`}
                        className="absolute top-2.5 right-2.5 w-8 h-8 flex items-center justify-center rounded-[2px] bg-white/90 hover:bg-[#D97706] text-[#12100E] hover:text-white transition-colors cursor-pointer"
                      >
                        <Expand className="w-3.5 h-3.5" />
                      </button>

                      <div className="absolute bottom-2.5 left-2.5 flex items-center gap-1.5 bg-white/90 backdrop-blur-sm p-1 rounded-[2px] shadow-sm">
                        {venue.photos.map((photo, idx) => (
                          <button
                            key={photo.id}
                            type="button"
                            onClick={() =>
                              setSelectedVenuePhotos((prev) => ({
                                ...prev,
                                [venue.id]: idx,
                              }))
                            }
                            aria-label={`View venue photo ${idx + 1}`}
                            className={`w-9 h-6 rounded-[1px] overflow-hidden border transition-all cursor-pointer ${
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
                    </div>

                    <div
                      className={`md:col-span-7 p-4 sm:p-6 flex flex-col justify-between ${
                        index % 2 === 1 ? 'md:order-1' : ''
                      }`}
                    >
                      <div>
                        <p className="text-[11px] font-semibold tracking-[0.12em] text-[#7A1C1C]">
                          {isWedding
                            ? 'Royal Banquet Hall'
                            : 'Corporate Meetings & Executive Conferences'}
                        </p>

                        <h3 className="mt-1 font-serif text-xl sm:text-2xl font-semibold text-[#12100E] [text-wrap:balance]">
                          {venue.headline}
                        </h3>

                        <div className="mt-2 flex flex-wrap items-center gap-1.5 text-xs text-[#5C5146]">
                          <span className="font-semibold">{venue.name}</span>
                          <span aria-hidden="true">·</span>
                          <span className="inline-flex items-center gap-1">
                            <Users className="w-3.5 h-3.5 text-[#D97706]" />
                            {venue.capacityRange}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span className="tabular-nums">{venue.areaSqFt.toLocaleString()} sq ft</span>
                        </div>

                        <p className="mt-2.5 text-xs sm:text-sm leading-relaxed line-clamp-2 text-[#4A4036]">
                          {venue.description}
                        </p>

                        <ul className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-xs text-[#3A322B]">
                          {venue.inclusions.map((inc) => (
                            <li key={inc} className="flex items-start gap-1.5">
                              <Check className="w-3.5 h-3.5 text-[#D97706] shrink-0 mt-0.5" />
                              <span className="line-clamp-1">{inc}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="mt-4 pt-3 border-t border-[#12100E]/10 flex flex-wrap items-center justify-between gap-3">
                        <div className="tabular-nums">
                          <span className="text-[11px] block text-[#6A5E52]">
                            Venue Package From
                          </span>
                          <span className="text-base sm:text-lg font-bold text-[#B45309]">
                            {formatBDT(venue.startingRate)}
                          </span>
                        </div>

                        <button
                          type="button"
                          onClick={() => onBookEvent(venue)}
                          className="px-4 py-2 bg-gradient-to-r from-[#F59E0B] to-[#D97706] hover:from-[#B45309] hover:to-[#92400E] text-white font-semibold text-xs rounded-[2px] shadow-sm transition-all duration-200 whitespace-nowrap shrink-0 cursor-pointer"
                        >
                          {isWedding ? 'Inquire for Banquet' : 'Book Meeting Suite'}
                        </button>
                      </div>
                    </div>
                  </article>
                );
              })}
          </div>
        )}
      </div>
    </section>
  );
};
