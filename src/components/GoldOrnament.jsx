import React from "react";

export function GoldMandala({ className = "" }) {
  const spokes = Array.from({ length: 16 }, (_, i) => i * 22.5);
  const outerPetals = Array.from({ length: 24 }, (_, i) => i * 15);

  return (
    <svg
      className={className}
      viewBox="0 0 160 160"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <g stroke="#b99347" strokeLinecap="round" strokeLinejoin="round">
        {/* Outer concentric rings */}
        <circle cx="80" cy="80" r="74" strokeWidth="1" opacity="0.7" />
        <circle cx="80" cy="80" r="68" strokeWidth="0.75" opacity="0.65" />
        <circle cx="80" cy="80" r="52" strokeWidth="0.9" opacity="0.75" />
        <circle cx="80" cy="80" r="34" strokeWidth="0.85" opacity="0.75" />
        <circle cx="80" cy="80" r="18" strokeWidth="0.85" opacity="0.8" />
        <circle cx="80" cy="80" r="6" strokeWidth="1" fill="#f7eedb" opacity="0.85" />

        {/* Radial spokes */}
        {spokes.map((deg) => (
          <line
            key={`sp-${deg}`}
            x1="80"
            y1="12"
            x2="80"
            y2="62"
            strokeWidth="0.7"
            opacity="0.55"
            transform={`rotate(${deg} 80 80)`}
          />
        ))}

        {/* Outer scalloped arches */}
        {outerPetals.map((deg) => (
          <path
            key={`op-${deg}`}
            d="M74,12 Q80,5 86,12"
            strokeWidth="0.9"
            opacity="0.7"
            transform={`rotate(${deg} 80 80)`}
          />
        ))}

        {/* Middle lattice petals */}
        {spokes.map((deg) => (
          <path
            key={`mp-${deg}`}
            d="M72,28 Q80,16 88,28 Q80,44 72,28 Z"
            strokeWidth="0.8"
            opacity="0.65"
            transform={`rotate(${deg} 80 80)`}
          />
        ))}

        {/* Inner lotus petals */}
        {spokes
          .filter((_, idx) => idx % 2 === 0)
          .map((deg) => (
            <path
              key={`ip-${deg}`}
              d="M74,62 Q80,47 86,62"
              strokeWidth="0.9"
              opacity="0.8"
              transform={`rotate(${deg} 80 80)`}
            />
          ))}
      </g>
    </svg>
  );
}

export function GoldDivider({ className = "" }) {
  return (
    <svg
      className={className}
      viewBox="0 0 220 18"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <line x1="6" y1="9" x2="82" y2="9" stroke="#b6893b" strokeWidth="1" opacity="0.8" />
      <line x1="138" y1="9" x2="214" y2="9" stroke="#b6893b" strokeWidth="1" opacity="0.8" />
      <path d="M90,9 L96,4.5 L102,9 L96,13.5 Z" stroke="#b6893b" strokeWidth="1.1" fill="none" />
      <circle cx="110" cy="9" r="4.5" stroke="#b6893b" strokeWidth="1.1" fill="none" />
      <path d="M118,9 L124,4.5 L130,9 L124,13.5 Z" stroke="#b6893b" strokeWidth="1.1" fill="none" />
    </svg>
  );
}
