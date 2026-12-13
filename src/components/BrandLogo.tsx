import React from 'react';

interface BrandLogoProps {
  variant?: 'dark' | 'light' | 'header-editorial';
  logoUrl?: string;
  compact?: boolean;
}

const GrandMafiCrestSvg: React.FC<{ className?: string; idSuffix: string }> = ({
  className = 'w-11 h-11',
  idSuffix,
}) => {
  const gradId = `gm-amber-gold-${idSuffix}`;
  return (
    <svg
      viewBox="0 0 100 100"
      className={className}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={gradId} x1="15" y1="8" x2="85" y2="92" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FCD34D" />
          <stop offset="48%" stopColor="#F59E0B" />
          <stop offset="100%" stopColor="#D97706" />
        </linearGradient>
      </defs>

      {/* Royal 3-Point Crown with Jewels */}
      <path
        d="M36 24L33 13L43 18.5L50 10L57 18.5L67 13L64 24H36Z"
        fill={`url(#${gradId})`}
      />
      <circle cx="33" cy="11.5" r="1.8" fill="#FCD34D" />
      <circle cx="50" cy="8.5" r="2.2" fill="#FCD34D" />
      <circle cx="67" cy="11.5" r="1.8" fill="#FCD34D" />
      <rect x="35.5" y="25" width="29" height="2.4" rx="1.2" fill={`url(#${gradId})`} />

      {/* Left Laurel Branch */}
      <path
        d="M27 79C16 66 15 44 26 27"
        stroke={`url(#${gradId})`}
        strokeWidth="2.1"
        strokeLinecap="round"
      />
      <path d="M23 32C18 30 16 25 20 22C24 24 25 28 23 32Z" fill={`url(#${gradId})`} />
      <path d="M19 43C13 41 11 36 15 33C19 35 20 39 19 43Z" fill={`url(#${gradId})`} />
      <path d="M18 55C12 54 10 49 14 45C18 47 19 51 18 55Z" fill={`url(#${gradId})`} />
      <path d="M20 67C14 67 13 62 17 58C20 60 21 63 20 67Z" fill={`url(#${gradId})`} />
      <path d="M25 76C20 77 18 73 22 69C25 71 26 73 25 76Z" fill={`url(#${gradId})`} />

      {/* Right Laurel Branch */}
      <path
        d="M73 79C84 66 85 44 74 27"
        stroke={`url(#${gradId})`}
        strokeWidth="2.1"
        strokeLinecap="round"
      />
      <path d="M77 32C82 30 84 25 80 22C76 24 75 28 77 32Z" fill={`url(#${gradId})`} />
      <path d="M81 43C87 41 89 36 85 33C81 35 80 39 81 43Z" fill={`url(#${gradId})`} />
      <path d="M82 55C88 54 90 49 86 45C82 47 81 51 82 55Z" fill={`url(#${gradId})`} />
      <path d="M80 67C86 67 87 62 83 58C80 60 79 63 80 67Z" fill={`url(#${gradId})`} />
      <path d="M75 76C80 77 82 73 78 69C75 71 74 73 75 76Z" fill={`url(#${gradId})`} />

      {/* Outer Crest Ring + Bottom Ornamental Scrolls */}
      <circle cx="50" cy="56" r="24" stroke={`url(#${gradId})`} strokeWidth="2.4" />
      <circle cx="50" cy="56" r="20.5" stroke={`url(#${gradId})`} strokeWidth="1.2" />
      <path
        d="M36 80C30 85 22 86 20 81C19 78 23 76 26 78"
        stroke={`url(#${gradId})`}
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      <path
        d="M64 80C70 85 78 86 80 81C81 78 77 76 74 78"
        stroke={`url(#${gradId})`}
        strokeWidth="1.8"
        strokeLinecap="round"
      />

      {/* Geometric Circular GM Monogram matching original crest */}
      {/* G arc on left */}
      <path
        d="M48 41C40.5 41 34.5 47.7 34.5 56C34.5 64.3 40.5 71 48 71V55.5H41.5"
        stroke={`url(#${gradId})`}
        strokeWidth="4.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* M pillars & curved right shoulder */}
      <path
        d="M52.5 71V41C60.5 41.8 66 48 66 56V71"
        stroke={`url(#${gradId})`}
        strokeWidth="4.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M59.2 46V71"
        stroke={`url(#${gradId})`}
        strokeWidth="3.8"
        strokeLinecap="round"
      />
    </svg>
  );
};

export const BrandLogo: React.FC<BrandLogoProps> = ({
  variant = 'dark',
  logoUrl,
  compact = false,
}) => {
  if (logoUrl) {
    return (
      <div className="flex items-center gap-3 shrink-0">
        <img
          src={logoUrl}
          alt="The Grand Mafi Hotel & Suites Logo"
          referrerPolicy="no-referrer"
          className="h-10 w-auto object-contain"
        />
      </div>
    );
  }

  if (variant === 'header-editorial') {
    return (
      <div className="flex items-center gap-3 select-none shrink-0">
        <GrandMafiCrestSvg className="w-12 h-12 sm:w-14 sm:h-14 shrink-0" idSuffix="hdr" />

        <div className="flex flex-col items-center">
          {/* Editorial Wide-Tracked Wordmark with Vertical Divider & Warm Amber-Gold Accent */}
          <div className="flex items-center gap-2 sm:gap-2.5 font-serif text-base sm:text-[21px] tracking-[0.15em] text-[#D97706] leading-none whitespace-nowrap">
            <span>THE GRAND</span>
            <span className="inline-block w-[1px] h-5 bg-[#F59E0B]/85" aria-hidden="true" />
            <span>MAFI</span>
          </div>

          {/* Ornamental Scrolled Line + HOTEL & SUITES */}
          <div className="mt-1.5 flex items-center gap-2 w-full justify-center">
            <span className="h-[1px] w-4 bg-[#9CA3AF]" aria-hidden="true" />
            <span className="font-sans text-[10px] sm:text-[11px] tracking-[0.26em] text-[#4B5563] uppercase whitespace-nowrap font-medium">
              HOTEL &amp; SUITES
            </span>
            <span className="h-[1px] w-4 bg-[#9CA3AF]" aria-hidden="true" />
          </div>
        </div>
      </div>
    );
  }

  if (variant === 'light') {
    // Dark background authentic crest + white serif wordmark + silver scrolled divider
    return (
      <div className="flex flex-col items-start select-none shrink-0">
        <div className="flex items-center gap-3.5">
          <GrandMafiCrestSvg className="w-14 h-14 shrink-0" idSuffix="ftr" />

          <div className="flex flex-col items-center">
            <span className="font-serif text-lg sm:text-xl font-semibold tracking-[0.14em] text-white uppercase whitespace-nowrap leading-none">
              THE GRAND MAFI
            </span>
            <div className="my-1.5 flex items-center gap-2 w-full">
              <span className="h-[1px] flex-1 bg-[#D1D5DB]/70" aria-hidden="true" />
              <span className="w-1.5 h-1.5 rounded-full bg-[#F59E0B]" aria-hidden="true" />
              <span className="h-[1px] flex-1 bg-[#D1D5DB]/70" aria-hidden="true" />
            </div>
            <span className="font-serif text-[11px] tracking-[0.28em] text-[#E5E7EB] uppercase whitespace-nowrap">
              HOTEL &amp; SUITES
            </span>
          </div>
        </div>
      </div>
    );
  }

  // Compact mobile / light-surface logo
  return (
    <div className="flex items-center gap-2 shrink-0 select-none">
      <GrandMafiCrestSvg
        className={`${compact ? 'w-10 h-10' : 'w-12 h-12'} shrink-0`}
        idSuffix="cmp"
      />

      <div className="flex flex-col leading-none">
        <span
          className={`font-serif font-semibold tracking-[0.1em] whitespace-nowrap text-[#D97706] ${
            compact ? 'text-[13px] sm:text-base' : 'text-base sm:text-lg'
          }`}
        >
          THE GRAND MAFI
        </span>
        <span className="font-sans text-[9px] sm:text-[10px] font-semibold tracking-[0.24em] mt-1 whitespace-nowrap text-[#4B5563] uppercase">
          HOTEL &amp; SUITES
        </span>
      </div>
    </div>
  );
};
