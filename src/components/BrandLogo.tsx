import React from 'react';

interface BrandLogoProps {
  size?: number;
  className?: string;
}

export const BrandLogo: React.FC<BrandLogoProps> = ({ size = 40, className = '' }) => {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="KEYBOARD PRO logo"
    >
      <defs>
        <linearGradient id="kp-outer" x1="6" y1="4" x2="58" y2="60" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#A855F7" />
          <stop offset="52%" stopColor="#7C3AED" />
          <stop offset="100%" stopColor="#3B0764" />
        </linearGradient>
        <linearGradient id="kp-gloss" x1="12" y1="6" x2="48" y2="34" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.52" />
          <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="kp-key" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.96" />
          <stop offset="100%" stopColor="#E9D5FF" stopOpacity="0.82" />
        </linearGradient>
      </defs>
      <rect x="3" y="3" width="58" height="58" rx="18" fill="url(#kp-outer)" />
      <rect x="4" y="4" width="56" height="56" rx="17" stroke="white" strokeOpacity="0.28" strokeWidth="1.5" />
      <path d="M10 21C10 12.163 17.163 5 26 5H38C46.837 5 54 12.163 54 21V24C44 28 20 28 10 24V21Z" fill="url(#kp-gloss)" />

      {/* Glass keycap grid motif */}
      <rect x="13" y="18" width="9" height="8" rx="2.5" fill="url(#kp-key)" />
      <rect x="24" y="18" width="9" height="8" rx="2.5" fill="url(#kp-key)" />
      <rect x="35" y="18" width="9" height="8" rx="2.5" fill="url(#kp-key)" />
      <rect x="46" y="18" width="5" height="8" rx="2.5" fill="white" fillOpacity="0.48" />

      <rect x="15.5" y="29" width="9" height="8" rx="2.5" fill="white" fillOpacity="0.88" />
      <rect x="27" y="29" width="9" height="8" rx="2.5" fill="white" fillOpacity="0.88" />
      <rect x="38.5" y="29" width="9.5" height="8" rx="2.5" fill="white" fillOpacity="0.88" />

      {/* Luminous spacebar */}
      <rect x="18" y="40" width="28" height="7" rx="3.5" fill="white" />
      <rect x="25" y="42.4" width="14" height="2.2" rx="1.1" fill="#7C3AED" fillOpacity="0.45" />
    </svg>
  );
};
