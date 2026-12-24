import React from 'react';

export default function Logo({ className = 'h-8 w-8' }) {
  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="El Twassol Logo"
    >
      <defs>
        <linearGradient id="twassolGlobe" x1="4" y1="4" x2="36" y2="36" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#2563EB" />
          <stop offset="100%" stopColor="#1E3A8A" />
        </linearGradient>
      </defs>

      {/* Blue Globe Sphere */}
      <circle cx="20" cy="20" r="18" fill="url(#twassolGlobe)" />

      {/* Subtle Globe Latitude & Longitude */}
      <ellipse
        cx="20"
        cy="20"
        rx="8.5"
        ry="17.5"
        stroke="white"
        strokeOpacity="0.28"
        strokeWidth="1.25"
      />
      <path
        d="M3.5 20H36.5"
        stroke="white"
        strokeOpacity="0.28"
        strokeWidth="1.25"
      />
      <path
        d="M6.5 11.5H33.5"
        stroke="white"
        strokeOpacity="0.22"
        strokeWidth="1.1"
      />
      <path
        d="M6.5 28.5H33.5"
        stroke="white"
        strokeOpacity="0.22"
        strokeWidth="1.1"
      />

      {/* Stylized Business Card inside the Globe */}
      <rect
        x="10.5"
        y="13.5"
        width="19"
        height="13"
        rx="2.4"
        fill="white"
      />
      {/* Card accent line & contact lines */}
      <rect x="13" y="16.5" width="6" height="2" rx="1" fill="#1D4ED8" />
      <rect x="13" y="20.5" width="12" height="1.5" rx="0.75" fill="#09090B" fillOpacity="0.75" />
      <rect x="13" y="23.2" width="8.5" height="1.4" rx="0.7" fill="#71717A" />
    </svg>
  );
}
