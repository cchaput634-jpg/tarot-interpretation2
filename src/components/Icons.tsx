import React from 'react';
import type { DeckId, FilterKey } from '../types';

interface IconProps {
  className?: string;
  size?: number;
}

/** 8-spoked Wheel of the Year emblem from the Tarot de la Sorcière card back */
export const WheelOfYearIcon: React.FC<IconProps> = ({ className, size = 20 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.55"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    aria-hidden="true"
  >
    <circle cx="12" cy="12" r="9.2" />
    <circle cx="12" cy="12" r="2.3" />
    <path d="M12 2.8v6.9M12 14.3v6.9M2.8 12h6.9M14.3 12h6.9" />
    <path d="M5.5 5.5l4.85 4.85M13.65 13.65l4.85 4.85M18.5 5.5l-4.85 4.85M10.35 13.65L5.5 18.5" />
    <circle cx="12" cy="12" r="0.8" fill="currentColor" stroke="none" />
  </svg>
);

/** Rosicrucian Hexagram & Mystical Rose emblem from the Tarot Hermétique card back */
export const HexagramRoseIcon: React.FC<IconProps> = ({ className, size = 20 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.45"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    aria-hidden="true"
  >
    <polygon points="12,2.4 20.3,16.8 3.7,16.8" />
    <polygon points="12,21.6 3.7,7.2 20.3,7.2" />
    <circle cx="12" cy="12" r="3.1" />
    <circle cx="12" cy="12" r="1.1" fill="currentColor" stroke="none" />
  </svg>
);

/** Decorative Triple-Moon & Radiant Sun arch for Tarot de la Sorcière detail header */
export const SorciereFiligree: React.FC<{ className?: string }> = ({ className }) => (
  <svg
    viewBox="0 0 260 28"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    aria-hidden="true"
  >
    <path d="M12 14H86M174 14H248" opacity="0.5" />
    <path d="M108 7.5a7 7 0 0 0 0 13 5.2 5.2 0 0 1 0-13Z" />
    <path d="M152 7.5a7 7 0 0 1 0 13 5.2 5.2 0 0 0 0-13Z" />
    <circle cx="130" cy="14" r="6.2" />
    <circle cx="130" cy="14" r="2.2" />
    <path d="M130 3.5v2.2M130 22.3v2.2M119.5 14h2.2M138.3 14h2.2" />
    <path d="M122.6 6.6l1.5 1.5M135.9 19.9l1.5 1.5M137.4 6.6l-1.5 1.5M124.1 19.9l-1.5 1.5" opacity="0.8" />
    <circle cx="64" cy="14" r="1.6" fill="currentColor" stroke="none" />
    <circle cx="196" cy="14" r="1.6" fill="currentColor" stroke="none" />
  </svg>
);

/** Decorative engraved Rosicrucian chain & diamond links for Tarot Hermétique detail header */
export const HermeticFiligree: React.FC<{ className?: string }> = ({ className }) => (
  <svg
    viewBox="0 0 260 22"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    aria-hidden="true"
  >
    <path d="M10 11H76M184 11H250" opacity="0.45" />
    <polygon points="92,11 102,5 112,11 102,17" opacity="0.8" />
    <polygon points="148,11 158,5 168,11 158,17" opacity="0.8" />
    <polygon points="130,3 140,11 130,19 120,11" />
    <circle cx="130" cy="11" r="2.1" fill="currentColor" stroke="none" />
    <rect x="76" y="8" width="12" height="6" opacity="0.65" />
    <rect x="172" y="8" width="12" height="6" opacity="0.65" />
  </svg>
);

export const Star8Icon: React.FC<IconProps> = ({ className, size = 18 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="currentColor"
    className={className}
    aria-hidden="true"
  >
    <path d="M12 1.5L13.9 8.2L19.4 4.6L15.8 10.1L22.5 12L15.8 13.9L19.4 19.4L13.9 15.8L12 22.5L10.1 15.8L4.6 19.4L8.2 13.9L1.5 12L8.2 10.1L4.6 4.6L10.1 8.2L12 1.5Z" />
  </svg>
);

export const CrescentMoonIcon: React.FC<IconProps> = ({ className, size = 18 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.7"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    aria-hidden="true"
  >
    <path d="M20.5 14.5A8.5 8.5 0 1 1 9.5 3.5a6.8 6.8 0 0 0 11 11Z" />
  </svg>
);

/** Alchemical Air triangle (upward triangle with horizontal bar) */
export const AirTriangleIcon: React.FC<IconProps> = ({ className, size = 16 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    aria-hidden="true"
  >
    <polygon points="12,4 20,19 4,19" />
    <path d="M6.8 10.5h10.4" />
  </svg>
);

/** Alchemical Water triangle (downward triangle) */
export const WaterTriangleIcon: React.FC<IconProps> = ({ className, size = 16 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    aria-hidden="true"
  >
    <polygon points="12,20 20,5 4,5" />
  </svg>
);

/** Alchemical Fire triangle (upward triangle) */
export const FireTriangleIcon: React.FC<IconProps> = ({ className, size = 16 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    aria-hidden="true"
  >
    <polygon points="12,4 20,19 4,19" />
  </svg>
);

/** Alchemical Earth triangle (downward triangle with horizontal bar) */
export const EarthTriangleIcon: React.FC<IconProps> = ({ className, size = 16 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    aria-hidden="true"
  >
    <polygon points="12,20 20,5 4,5" />
    <path d="M6.8 13.5h10.4" />
  </svg>
);

export const SearchIcon: React.FC<IconProps> = ({ className, size = 18 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.9"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    aria-hidden="true"
  >
    <circle cx="11" cy="11" r="7" />
    <path d="M20 20l-3.8-3.8" />
  </svg>
);

export const ClearIcon: React.FC<IconProps> = ({ className, size = 16 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    className={className}
    aria-hidden="true"
  >
    <path d="M18 6L6 18M6 6l12 12" />
  </svg>
);

export const BackIcon: React.FC<IconProps> = ({ className, size = 20 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    aria-hidden="true"
  >
    <path d="M15 18l-6-6 6-6" />
  </svg>
);

export const ChevronRightIcon: React.FC<IconProps> = ({ className, size = 18 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    aria-hidden="true"
  >
    <path d="M9 18l6-6-6-6" />
  </svg>
);

export const BookmarkIcon: React.FC<IconProps & { filled?: boolean }> = ({
  className,
  size = 17,
  filled = false,
}) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill={filled ? 'currentColor' : 'none'}
    stroke="currentColor"
    strokeWidth="1.85"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    aria-hidden="true"
  >
    <path d="M6 4.5A2.5 2.5 0 0 1 8.5 2h7A2.5 2.5 0 0 1 18 4.5V21l-6-3.8L6 21V4.5Z" />
  </svg>
);

export const SpreadCardsIcon: React.FC<IconProps> = ({ className, size = 18 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.7"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    aria-hidden="true"
  >
    <rect x="7" y="3.5" width="10" height="15" rx="2" />
    <path d="M5 7.5l-2.2 1.2a1.8 1.8 0 0 0-.8 2.4l3.8 8.3" />
    <path d="M19 7.5l2.2 1.2a1.8 1.8 0 0 1 .8 2.4l-3.8 8.3" />
  </svg>
);

export const TrashIcon: React.FC<IconProps> = ({ className, size = 15 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    aria-hidden="true"
  >
    <path d="M4 7h16M10 11v6M14 11v6M6 7l1 13a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2l1-13M9 7V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v3" />
  </svg>
);

export const DeckIcon: React.FC<{ deck: DeckId; size?: number; className?: string }> = ({
  deck,
  size = 20,
  className,
}) => {
  switch (deck) {
    case 'hermetique':
      return <HexagramRoseIcon size={size} className={className} />;
    default:
      return <WheelOfYearIcon size={size} className={className} />;
  }
};

export const SuitIcon: React.FC<{ suit: FilterKey; size?: number; className?: string }> = ({
  suit,
  size = 15,
  className,
}) => {
  switch (suit) {
    case 'air':
      return <AirTriangleIcon size={size} className={className} />;
    case 'eau':
      return <WaterTriangleIcon size={size} className={className} />;
    case 'feu':
      return <FireTriangleIcon size={size} className={className} />;
    case 'terre':
      return <EarthTriangleIcon size={size} className={className} />;
    case 'majeur':
      return <WheelOfYearIcon size={size} className={className} />;
    default:
      return <CrescentMoonIcon size={size} className={className} />;
  }
};
