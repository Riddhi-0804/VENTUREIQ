import { useId } from 'react';

interface BrandMarkProps {
  className?: string;
  tone?: 'dark' | 'light';
}

/** Shared geometric VENTUREIQ prism emblem aligned with the 3D card mark */
export function BrandMark({ className = 'w-6 h-6', tone = 'dark' }: BrandMarkProps) {
  const uid = useId().replace(/:/g, '');
  const accentId = `viq-nav-accent-${uid}`;
  const mainId = `viq-nav-main-${uid}`;

  return (
    <svg viewBox="0 0 36 36" fill="none" aria-hidden="true" className={className}>
      <defs>
        <linearGradient id={mainId} x1="4" y1="6" x2="24" y2="30" gradientUnits="userSpaceOnUse">
          {tone === 'dark' ? (
            <>
              <stop offset="0%" stopColor="#1B1F27" />
              <stop offset="100%" stopColor="#3B4250" />
            </>
          ) : (
            <>
              <stop offset="0%" stopColor="#F4F6F9" />
              <stop offset="100%" stopColor="#C1C7D2" />
            </>
          )}
        </linearGradient>
        <linearGradient id={accentId} x1="18" y1="6" x2="32" y2="28" gradientUnits="userSpaceOnUse">
          {tone === 'dark' ? (
            <>
              <stop offset="0%" stopColor="#2B4C7E" />
              <stop offset="100%" stopColor="#4F73A6" />
            </>
          ) : (
            <>
              <stop offset="0%" stopColor="#F6E3AB" />
              <stop offset="100%" stopColor="#C99B3E" />
            </>
          )}
        </linearGradient>
      </defs>
      <path
        d="M5.5 7.5L15.4 29.2C15.9 30.3 17.5 30.3 18 29.2L22.2 19.6L16.7 7.5H5.5Z"
        fill={`url(#${mainId})`}
      />
      <path d="M20.4 7.5L24.5 16.5L30.5 7.5H20.4Z" fill={`url(#${accentId})`} />
      <path
        d="M17.2 28.6L28.6 11.4"
        stroke={`url(#${accentId})`}
        strokeWidth="1.7"
        strokeLinecap="round"
        opacity="0.9"
      />
    </svg>
  );
}
