import React, { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, X, ZoomIn, ZoomOut } from 'lucide-react';
import { PhotoAsset } from '../types/hotel';
import { LuxuryImage } from './LuxuryImage';

interface ImageLightboxProps {
  isOpen: boolean;
  photos: PhotoAsset[];
  initialIndex: number;
  title: string;
  onClose: () => void;
}

export const ImageLightbox: React.FC<ImageLightboxProps> = ({
  isOpen,
  photos,
  initialIndex,
  title,
  onClose,
}) => {
  const [currentIndex, setCurrentIndex] = useState(initialIndex);
  const [isZoomed, setIsZoomed] = useState(false);

  useEffect(() => {
    setCurrentIndex(initialIndex);
    setIsZoomed(false);
  }, [initialIndex, isOpen]);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') {
        setCurrentIndex((prev) => (prev - 1 + photos.length) % photos.length);
        setIsZoomed(false);
      }
      if (e.key === 'ArrowRight') {
        setCurrentIndex((prev) => (prev + 1) % photos.length);
        setIsZoomed(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, photos.length, onClose]);

  if (!isOpen || photos.length === 0) return null;

  const activePhoto = photos[currentIndex] || photos[0];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`${title} photo gallery`}
      className="fixed inset-0 z-50 bg-[#12100E]/95 backdrop-blur-sm flex flex-col justify-between p-4 sm:p-6 animate-modal-in"
    >
      {/* Top Toolbar */}
      <div className="flex items-center justify-between gap-4 text-[#FAF8F5]">
        <div>
          <h3 className="font-serif text-lg sm:text-xl font-semibold text-[#E2B969]">
            {title}
          </h3>
          <p className="text-xs text-[#FAF8F5]/75 mt-0.5">{activePhoto.caption}</p>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => setIsZoomed((z) => !z)}
            aria-label={isZoomed ? 'Zoom out image' : 'Zoom in image'}
            className="w-9 h-9 flex items-center justify-center rounded-sm border border-white/20 hover:bg-[#C89D54] hover:text-[#12100E] transition-colors cursor-pointer"
          >
            {isZoomed ? <ZoomOut className="w-4 h-4" /> : <ZoomIn className="w-4 h-4" />}
          </button>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close gallery"
            className="w-9 h-9 flex items-center justify-center rounded-sm border border-white/20 hover:bg-[#C89D54] hover:text-[#12100E] transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Main Viewport */}
      <div className="relative flex-1 flex items-center justify-center my-4 overflow-hidden">
        {photos.length > 1 && (
          <button
            type="button"
            onClick={() => {
              setCurrentIndex((prev) => (prev - 1 + photos.length) % photos.length);
              setIsZoomed(false);
            }}
            aria-label="Previous photo"
            className="absolute left-2 sm:left-4 z-10 w-10 h-10 flex items-center justify-center rounded-sm bg-[#12100E]/80 hover:bg-[#C89D54] text-white hover:text-[#12100E] border border-white/20 transition-colors cursor-pointer"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
        )}

        <div className="w-full max-w-5xl max-h-[72vh] aspect-[16/10] overflow-hidden rounded-sm border border-[#C89D54]/25 bg-[#1E1915]">
          <LuxuryImage
            src={activePhoto.url}
            alt={activePhoto.alt}
            caption={activePhoto.caption}
            objectPosition={activePhoto.objectPosition}
            onClick={() => setIsZoomed((z) => !z)}
            className={`w-full h-full transition-transform duration-300 cursor-pointer ${
              isZoomed ? 'scale-125' : 'scale-100'
            }`}
          />
        </div>

        {photos.length > 1 && (
          <button
            type="button"
            onClick={() => {
              setCurrentIndex((prev) => (prev + 1) % photos.length);
              setIsZoomed(false);
            }}
            aria-label="Next photo"
            className="absolute right-2 sm:right-4 z-10 w-10 h-10 flex items-center justify-center rounded-sm bg-[#12100E]/80 hover:bg-[#C89D54] text-white hover:text-[#12100E] border border-white/20 transition-colors cursor-pointer"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        )}
      </div>

      {/* Bottom Thumbnail Strip */}
      <div className="flex items-center justify-center gap-2.5 overflow-x-auto py-1">
        {photos.map((photo, idx) => (
          <button
            key={photo.id}
            type="button"
            onClick={() => {
              setCurrentIndex(idx);
              setIsZoomed(false);
            }}
            className={`w-16 h-11 rounded-sm overflow-hidden border transition-all shrink-0 cursor-pointer ${
              idx === currentIndex
                ? 'border-[#E2B969] ring-1 ring-[#E2B969]'
                : 'border-white/20 opacity-60 hover:opacity-100'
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
        <span className="ml-3 text-xs text-[#FAF8F5]/70 tabular-nums shrink-0">
          {currentIndex + 1} / {photos.length}
        </span>
      </div>
    </div>
  );
};
