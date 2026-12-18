import React from "react";

/**
 * Custom illustrated cinema poster graphics for each project card and modal header.
 * Gives each project a distinct, colorful film-poster identity.
 */
export default function PosterArtwork({ posterKey, title }) {
  if (posterKey === "brain-tumor") {
    return (
      <svg viewBox="0 0 600 340" className="poster-svg" role="img" aria-label={`${title} visual poster`}>
        <defs>
          <radialGradient id="tumorGlow" cx="50%" cy="48%" r="55%">
            <stop offset="0%" stopColor="#FF5E3A" stopOpacity="0.95" />
            <stop offset="45%" stopColor="#E50914" stopOpacity="0.55" />
            <stop offset="100%" stopColor="#140608" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="scanSweep" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#10B981" stopOpacity="0" />
            <stop offset="50%" stopColor="#10B981" stopOpacity="0.85" />
            <stop offset="100%" stopColor="#FBBF24" stopOpacity="0" />
          </linearGradient>
        </defs>
        <rect width="600" height="340" fill="#140608" />
        <circle cx="310" cy="165" r="145" fill="url(#tumorGlow)" />
        <circle cx="310" cy="165" r="118" fill="none" stroke="#FF5E3A" strokeOpacity="0.35" strokeWidth="1.5" strokeDasharray="8 6" />
        <circle cx="310" cy="165" r="88" fill="none" stroke="#FBBF24" strokeOpacity="0.45" strokeWidth="2" />
        <circle cx="310" cy="165" r="56" fill="none" stroke="#10B981" strokeOpacity="0.7" strokeWidth="2" strokeDasharray="4 4" />
        <path
          d="M235 190 C220 120, 265 78, 315 80 C370 82, 405 128, 392 185 C382 225, 345 245, 305 242 C265 239, 244 218, 235 190 Z"
          fill="rgba(255, 255, 255, 0.06)"
          stroke="#FBBF24"
          strokeWidth="2.5"
        />
        <circle cx="340" cy="144" r="21" fill="#E50914" fillOpacity="0.5" stroke="#10B981" strokeWidth="2.5" />
        <rect x="312" y="116" width="56" height="56" rx="6" fill="none" stroke="#10B981" strokeWidth="2" strokeDasharray="6 4" />
        <rect x="130" y="144" width="360" height="3" fill="url(#scanSweep)" />
        <g stroke="#ffffff" strokeOpacity="0.08" strokeWidth="1">
          <line x1="0" y1="85" x2="600" y2="85" />
          <line x1="0" y1="255" x2="600" y2="255" />
          <line x1="150" y1="0" x2="150" y2="340" />
          <line x1="450" y1="0" x2="450" y2="340" />
        </g>
        <text x="28" y="308" fill="#FBBF24" fontSize="13" fontFamily="JetBrains Mono, monospace" fontWeight="700">
          CNN INFERENCE // MRI CLASSIFICATION
        </text>
        <text x="382" y="308" fill="#10B981" fontSize="12" fontFamily="JetBrains Mono, monospace" fontWeight="600">
          PRECISION + F1 EVALUATED
        </text>
      </svg>
    );
  }

  if (posterKey === "campus-bridge") {
    return (
      <svg viewBox="0 0 600 340" className="poster-svg" role="img" aria-label={`${title} visual poster`}>
        <defs>
          <linearGradient id="campusBg" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#1b1204" />
            <stop offset="55%" stopColor="#2c1d06" />
            <stop offset="100%" stopColor="#071f17" />
          </linearGradient>
          <linearGradient id="barGold" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#FBBF24" />
            <stop offset="100%" stopColor="#FF5E3A" />
          </linearGradient>
        </defs>
        <rect width="600" height="340" fill="url(#campusBg)" />
        <rect x="44" y="64" width="265" height="206" rx="14" fill="#111115" stroke="#F59E0B" strokeWidth="2" strokeOpacity="0.7" />
        <circle cx="68" cy="86" r="5.5" fill="#E50914" />
        <circle cx="88" cy="86" r="5.5" fill="#FBBF24" />
        <circle cx="108" cy="86" r="5.5" fill="#10B981" />
        <rect x="64" y="112" width="135" height="10" rx="5" fill="#F59E0B" fillOpacity="0.85" />
        <rect x="64" y="134" width="195" height="10" rx="5" fill="#10B981" fillOpacity="0.7" />
        <rect x="84" y="156" width="160" height="10" rx="5" fill="#FF5E3A" fillOpacity="0.75" />
        <rect x="84" y="178" width="120" height="10" rx="5" fill="#FDE047" fillOpacity="0.6" />
        <rect x="64" y="214" width="112" height="30" rx="8" fill="#10B981" />
        <text x="80" y="234" fill="#050505" fontSize="12" fontFamily="JetBrains Mono, monospace" fontWeight="700">
          ROLE PORTAL
        </text>
        <rect x="334" y="88" width="222" height="182" rx="14" fill="#121418" stroke="#10B981" strokeWidth="2" strokeOpacity="0.65" />
        <rect x="364" y="196" width="26" height="50" rx="6" fill="url(#barGold)" />
        <rect x="404" y="164" width="26" height="82" rx="6" fill="#10B981" />
        <rect x="444" y="136" width="26" height="110" rx="6" fill="#FF5E3A" />
        <rect x="484" y="116" width="26" height="130" rx="6" fill="#FBBF24" />
        <text x="356" y="114" fill="#FDE047" fontSize="12" fontFamily="JetBrains Mono, monospace" fontWeight="700">
          CAMPUS ANALYTICS
        </text>
        <text x="44" y="308" fill="#10B981" fontSize="13" fontFamily="JetBrains Mono, monospace" fontWeight="700">
          LMS + ACADEMIC WORKFLOWS
        </text>
      </svg>
    );
  }

  if (posterKey === "food-delivery") {
    return (
      <svg viewBox="0 0 600 340" className="poster-svg" role="img" aria-label={`${title} visual poster`}>
        <defs>
          <radialGradient id="foodHeat" cx="55%" cy="46%" r="55%">
            <stop offset="0%" stopColor="#FF5E3A" stopOpacity="0.9" />
            <stop offset="50%" stopColor="#F59E0B" stopOpacity="0.4" />
            <stop offset="100%" stopColor="#190d0a" stopOpacity="0" />
          </radialGradient>
        </defs>
        <rect width="600" height="340" fill="#190d0a" />
        <circle cx="340" cy="160" r="150" fill="url(#foodHeat)" />
        {/* Stylized menu card + order route */}
        <rect x="52" y="72" width="240" height="196" rx="16" fill="#141112" stroke="#FF5E3A" strokeWidth="2" strokeOpacity="0.75" />
        <circle cx="106" cy="134" r="32" fill="#F59E0B" fillOpacity="0.25" stroke="#FBBF24" strokeWidth="2.5" />
        <circle cx="106" cy="134" r="14" fill="#FF5E3A" />
        <rect x="156" y="114" width="108" height="12" rx="6" fill="#FDE047" />
        <rect x="156" y="136" width="84" height="9" rx="4.5" fill="#FF5E3A" fillOpacity="0.75" />
        <rect x="74" y="196" width="196" height="44" rx="10" fill="#E50914" fillOpacity="0.9" />
        <text x="114" y="223" fill="#ffffff" fontSize="13" fontFamily="JetBrains Mono, monospace" fontWeight="700">
          LIVE ORDER FLOW
        </text>
        {/* Express delivery arc */}
        <path
          d="M320 220 C360 110, 445 100, 520 170"
          fill="none"
          stroke="#FBBF24"
          strokeWidth="3.5"
          strokeDasharray="10 6"
        />
        <circle cx="320" cy="220" r="10" fill="#10B981" />
        <circle cx="520" cy="170" r="12" fill="#F43F5E" stroke="#fff" strokeWidth="2" />
        <text x="52" y="308" fill="#FBBF24" fontSize="13" fontFamily="JetBrains Mono, monospace" fontWeight="700">
          NODE.JS + MYSQL // ORDER PIPELINE
        </text>
      </svg>
    );
  }

  if (posterKey === "travel-app") {
    return (
      <svg viewBox="0 0 600 340" className="poster-svg" role="img" aria-label={`${title} visual poster`}>
        <defs>
          <linearGradient id="travelSky" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#072118" />
            <stop offset="55%" stopColor="#12382b" />
            <stop offset="100%" stopColor="#260c18" />
          </linearGradient>
        </defs>
        <rect width="600" height="340" fill="url(#travelSky)" />
        {/* Warm horizon sun */}
        <circle cx="430" cy="135" r="68" fill="#F59E0B" fillOpacity="0.82" />
        <circle cx="430" cy="135" r="95" fill="none" stroke="#F43F5E" strokeOpacity="0.45" strokeWidth="2" strokeDasharray="6 6" />
        {/* Layered mountain silhouettes */}
        <path d="M0 265 L140 155 L270 240 L395 140 L600 255 L600 340 L0 340 Z" fill="#0d2920" />
        <path d="M0 285 L195 190 L355 275 L495 185 L600 265 L600 340 L0 340 Z" fill="#071611" />
        {/* Route pins & flight path */}
        <path d="M92 145 Q235 65 430 135" fill="none" stroke="#34D399" strokeWidth="3" strokeDasharray="8 6" />
        <circle cx="92" cy="145" r="11" fill="#F43F5E" stroke="#ffffff" strokeWidth="2.5" />
        <circle cx="255" cy="96" r="8" fill="#FBBF24" />
        <circle cx="430" cy="135" r="10" fill="#10B981" stroke="#ffffff" strokeWidth="2.5" />
        <text x="36" y="308" fill="#34D399" fontSize="13" fontFamily="JetBrains Mono, monospace" fontWeight="700">
          RESPONSIVE ITINERARY &amp; DESTINATION UI
        </text>
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 600 340" className="poster-svg" role="img" aria-label={`${title} poster`}>
      <rect width="600" height="340" fill="#141414" />
      <circle cx="300" cy="170" r="110" fill="#E50914" fillOpacity="0.3" />
      <circle cx="330" cy="160" r="75" fill="#F59E0B" fillOpacity="0.3" />
    </svg>
  );
}
