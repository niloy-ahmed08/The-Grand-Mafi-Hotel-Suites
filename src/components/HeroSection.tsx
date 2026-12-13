import React, { useEffect, useRef, useState } from 'react';
import { HERO_SLIDES } from '../data/hotelData';
import { LuxuryImage } from './LuxuryImage';

export const HeroSection: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const touchStartX = useRef<number | null>(null);

  useEffect(() => {
    if (isPaused) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 4500);
    return () => window.clearInterval(timer);
  }, [isPaused]);

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const diff = touchStartX.current - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 40) {
      if (diff > 0) {
        setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length);
      } else {
        setActiveIndex((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
      }
    }
    touchStartX.current = null;
  };

  return (
    <section
      aria-label="The Grand Mafi Photo Showcase"
      className="bg-[#12100E] overflow-hidden"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      {/* Pure Photo-Only Sliding Carousel (Full-Width Edge-to-Edge on Mobile & Desktop) */}
      <div
        className="relative w-full h-[390px] sm:h-[450px] md:h-[510px] lg:h-[550px] xl:h-[600px] overflow-hidden select-none"
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        <div
          className="flex h-full w-full transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]"
          style={{ transform: `translateX(-${activeIndex * 100}%)` }}
        >
          {HERO_SLIDES.map((slide) => (
            <div key={slide.id} className="w-full h-full shrink-0 relative">
              <LuxuryImage
                src={slide.image.url}
                alt={slide.image.alt}
                caption={slide.image.caption}
                objectPosition={slide.image.objectPosition}
                className="w-full h-full"
              />
              <div className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#12100E]/65 to-transparent" />
            </div>
          ))}
        </div>

        {/* 3 Small Centered Border Indicators */}
        <div
          className="absolute left-1/2 -translate-x-1/2 bottom-4 sm:bottom-6 z-20 flex items-center justify-center gap-2.5"
          role="tablist"
          aria-label="Hero slide indicators"
        >
          {HERO_SLIDES.map((slide, idx) => {
            const isActive = idx === activeIndex;
            return (
              <button
                key={slide.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveIndex(idx)}
                aria-label={`View photo ${idx + 1}: ${slide.image.caption}`}
                className={`h-[3px] transition-all duration-300 cursor-pointer rounded-none ${
                  isActive
                    ? 'w-9 bg-[#E2B969]'
                    : 'w-6 bg-white/55 hover:bg-white/90'
                }`}
              />
            );
          })}
        </div>
      </div>
    </section>
  );
};
