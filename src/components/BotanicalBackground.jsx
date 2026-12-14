import React from 'react';

export function BotanicalCornerLeaves({ className = '' }) {
  return (
    <svg
      viewBox="0 0 240 240"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M28 210C34 134 78 66 184 26C164 114 118 176 28 210Z"
        fill="currentColor"
        fillOpacity="0.16"
      />
      <path
        d="M32 206C82 146 130 96 182 28"
        stroke="currentColor"
        strokeOpacity="0.28"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      <path
        d="M84 188C116 146 164 128 220 132C188 180 144 202 84 188Z"
        fill="currentColor"
        fillOpacity="0.12"
      />
      <path
        d="M38 148C22 104 34 54 74 20C96 68 82 114 38 148Z"
        fill="currentColor"
        fillOpacity="0.14"
      />
    </svg>
  );
}

export function MandalaWatermark({ className = '' }) {
  return (
    <svg
      viewBox="0 0 400 400"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <circle cx="200" cy="200" r="180" stroke="currentColor" strokeOpacity="0.12" strokeWidth="1.5" strokeDasharray="6 8" />
      <circle cx="200" cy="200" r="140" stroke="currentColor" strokeOpacity="0.16" strokeWidth="1.5" />
      <circle cx="200" cy="200" r="95" stroke="currentColor" strokeOpacity="0.14" strokeWidth="1.2" strokeDasharray="4 6" />
      {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((deg) => (
        <g key={deg} transform={`rotate(${deg} 200 200)`}>
          <path
            d="M200 44C214 78 214 114 200 148C186 114 186 78 200 44Z"
            stroke="currentColor"
            strokeOpacity="0.14"
            strokeWidth="1.2"
            fill="currentColor"
            fillOpacity="0.04"
          />
        </g>
      ))}
    </svg>
  );
}
