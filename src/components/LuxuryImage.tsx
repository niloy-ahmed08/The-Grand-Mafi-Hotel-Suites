import React, { useState } from 'react';
import { Hotel } from 'lucide-react';

interface LuxuryImageProps {
  src: string;
  alt: string;
  caption?: string;
  className?: string;
  objectPosition?: string;
  onClick?: () => void;
}

export const LuxuryImage: React.FC<LuxuryImageProps> = ({
  src,
  alt,
  caption,
  className = '',
  objectPosition = 'object-center',
  onClick,
}) => {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        onClick={onClick}
        role={onClick ? 'button' : undefined}
        tabIndex={onClick ? 0 : undefined}
        onKeyDown={
          onClick
            ? (e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  onClick();
                }
              }
            : undefined
        }
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#1E1915] via-[#12100E] to-[#2B221A] text-[#FAF8F5] p-6 text-center ${className}`}
      >
        <div className="w-12 h-12 rounded-full border border-[#C89D54]/50 flex items-center justify-center mb-3 text-[#C89D54]">
          <Hotel className="w-5 h-5" />
        </div>
        <span className="font-serif text-base text-[#E2B969] tracking-wide">
          The Grand Mafi Hotel &amp; Suites
        </span>
        <span className="text-xs text-[#FAF8F5]/75 mt-1 max-w-xs line-clamp-2">
          {caption || alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      onClick={onClick}
      className={`object-cover ${objectPosition} ${className}`}
    />
  );
};
