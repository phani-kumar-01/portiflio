import React from 'react'

export function HeroWorkstationArt({ className = '' }: { className?: string }) {
  return (
    <div className={`relative w-full h-full overflow-hidden select-none pointer-events-none ${className}`}>
      <svg
        viewBox="0 0 1440 900"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full object-cover"
        preserveAspectRatio="xMidYMid slice"
      >
        <defs>
          {/* Gradients */}
          <linearGradient id="skyGrad" x1="720" y1="0" x2="720" y2="900" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#050C24" />
            <stop offset="35%" stopColor="#0B1A48" />
            <stop offset="65%" stopColor="#1E2A6A" />
            <stop offset="85%" stopColor="#4A2A6B" />
            <stop offset="100%" stopColor="#FF7A85" stopOpacity="0.4" />
          </linearGradient>

          <linearGradient id="sunsetGlow" x1="720" y1="500" x2="720" y2="850" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FF7EB3" stopOpacity="0.3" />
            <stop offset="60%" stopColor="#FF758C" stopOpacity="0.15" />
            <stop offset="100%" stopColor="#071A4A" stopOpacity="0.8" />
          </linearGradient>

          <linearGradient id="monitorGlowLeft" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#3D82FF" stopOpacity="0.8" />
            <stop offset="100%" stopColor="#7B6CFF" stopOpacity="0.4" />
          </linearGradient>

          <linearGradient id="monitorGlowRight" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#F24EAF" stopOpacity="0.8" />
            <stop offset="100%" stopColor="#FF79B7" stopOpacity="0.3" />
          </linearGradient>

          <filter id="glowEffect" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="16" result="blur" />
            <feComposite in="SourceGraphic" in2="blur" operator="over" />
          </filter>
        </defs>

        {/* Sky Background */}
        <rect width="1440" height="900" fill="url(#skyGrad)" />

        {/* Stars */}
        <g opacity="0.6">
          <circle cx="120" cy="80" r="1.5" fill="#FFFFFF" />
          <circle cx="280" cy="140" r="1" fill="#FFFFFF" />
          <circle cx="450" cy="60" r="2" fill="#FFD166" />
          <circle cx="680" cy="110" r="1.5" fill="#FFFFFF" />
          <circle cx="890" cy="75" r="1.2" fill="#FFFFFF" />
          <circle cx="1120" cy="130" r="2" fill="#FF8FC7" />
          <circle cx="1340" cy="90" r="1.5" fill="#FFFFFF" />
          <circle cx="980" cy="220" r="1" fill="#FFFFFF" />
          <circle cx="340" cy="210" r="1.5" fill="#FFFFFF" />
        </g>

        {/* Distant Anime City Skyline (Silhouette) */}
        <path
          d="M0 620 L40 620 L40 540 L90 540 L90 620 L160 620 L160 510 L210 510 L210 620 L300 620 L300 480 L350 480 L350 620 L440 620 L440 560 L500 560 L500 620 L620 620 L620 460 L680 460 L680 620 L760 620 L760 520 L810 520 L810 620 L920 620 L920 450 L980 450 L980 620 L1080 620 L1080 500 L1140 500 L1140 620 L1260 620 L1260 550 L1320 550 L1320 620 L1440 620 L1440 900 L0 900 Z"
          fill="#061233"
          opacity="0.7"
        />

        {/* Distant City Glowing Windows */}
        <g fill="#FFD166" opacity="0.6">
          <rect x="310" y="500" width="4" height="6" />
          <rect x="320" y="520" width="4" height="6" />
          <rect x="330" y="540" width="4" height="6" />
          <rect x="635" y="480" width="6" height="8" fill="#3D82FF" />
          <rect x="650" y="500" width="6" height="8" />
          <rect x="660" y="530" width="6" height="8" />
          <rect x="935" y="470" width="6" height="8" fill="#F24EAF" />
          <rect x="950" y="490" width="6" height="8" />
          <rect x="960" y="520" width="6" height="8" />
        </g>

        {/* Ambient Room Lighting Glow */}
        <circle cx="720" cy="650" r="350" fill="url(#sunsetGlow)" filter="url(#glowEffect)" />

        {/* Desk Surface */}
        <path d="M0 720 L1440 720 L1440 900 L0 900 Z" fill="#07153D" />
        <line x1="0" y1="720" x2="1440" y2="720" stroke="#1C3575" strokeWidth="2" />

        {/* Left Monitor */}
        <g transform="translate(380, 480)">
          <rect x="0" y="0" width="310" height="200" rx="10" fill="#0A1840" stroke="#254388" strokeWidth="2" />
          <rect x="8" y="8" width="294" height="184" rx="6" fill="url(#monitorGlowLeft)" opacity="0.85" />
          {/* Code Lines on Screen */}
          <rect x="24" y="28" width="80" height="6" rx="3" fill="#FFFFFF" opacity="0.8" />
          <rect x="24" y="44" width="140" height="5" rx="2.5" fill="#93C5FD" opacity="0.7" />
          <rect x="40" y="58" width="180" height="5" rx="2.5" fill="#BFDBFE" opacity="0.6" />
          <rect x="40" y="72" width="110" height="5" rx="2.5" fill="#F472B6" opacity="0.7" />
          <rect x="24" y="90" width="70" height="5" rx="2.5" fill="#FFFFFF" opacity="0.8" />
          <rect x="40" y="104" width="190" height="5" rx="2.5" fill="#93C5FD" opacity="0.6" />
          <rect x="40" y="118" width="150" height="5" rx="2.5" fill="#C084FC" opacity="0.7" />
          {/* Monitor Stand */}
          <rect x="145" y="200" width="20" height="40" fill="#0A1840" />
          <path d="M120 240 L190 240 L180 245 L130 245 Z" fill="#1C3575" />
        </g>

        {/* Right Monitor */}
        <g transform="translate(750, 480)">
          <rect x="0" y="0" width="310" height="200" rx="10" fill="#0A1840" stroke="#254388" strokeWidth="2" />
          <rect x="8" y="8" width="294" height="184" rx="6" fill="url(#monitorGlowRight)" opacity="0.85" />
          {/* Waveform / Visualizer on Screen */}
          <path
            d="M24 100 Q 60 40, 100 100 T 170 100 T 240 100 T 290 100"
            stroke="#FFFFFF"
            strokeWidth="3"
            fill="none"
            opacity="0.8"
          />
          <path
            d="M24 100 Q 60 140, 100 100 T 170 100 T 240 100 T 290 100"
            stroke="#FFD166"
            strokeWidth="2"
            fill="none"
            opacity="0.6"
          />
          {/* UI Window Badges */}
          <rect x="24" y="24" width="70" height="18" rx="4" fill="#071A4A" opacity="0.6" />
          <text x="32" y="37" fill="#FFFFFF" fontSize="9" fontWeight="bold" fontFamily="monospace">VAANI.AI</text>
          {/* Monitor Stand */}
          <rect x="145" y="200" width="20" height="40" fill="#0A1840" />
          <path d="M120 240 L190 240 L180 245 L130 245 Z" fill="#1C3575" />
        </g>

        {/* Mechanical Keyboard & Desk Items */}
        <rect x="560" y="740" width="320" height="55" rx="8" fill="#0A1840" stroke="#254388" strokeWidth="1.5" />
        {/* RGB Underglow */}
        <rect x="565" y="792" width="310" height="4" rx="2" fill="#F24EAF" opacity="0.7" />
        {/* Mousepad & Mouse */}
        <rect x="910" y="745" width="90" height="50" rx="6" fill="#102454" />
        <rect x="940" y="755" width="28" height="35" rx="12" fill="#3D82FF" opacity="0.8" />

        {/* Coffee Mug */}
        <g transform="translate(480, 745)">
          <rect x="0" y="0" width="28" height="36" rx="4" fill="#E2E8F0" />
          <path d="M28 6 C36 6 36 28 28 28" stroke="#E2E8F0" strokeWidth="3" fill="none" />
          {/* Steam Doodle */}
          <path d="M8 -4 Q 14 -12 8 -20" stroke="#FF79B7" strokeWidth="1.5" strokeLinecap="round" fill="none" opacity="0.7" />
          <path d="M18 -2 Q 24 -10 18 -18" stroke="#FF79B7" strokeWidth="1.5" strokeLinecap="round" fill="none" opacity="0.7" />
        </g>

        {/* Desk Plant (Bonsai / Succulent) */}
        <g transform="translate(260, 680)">
          <path d="M20 45 L50 45 L45 70 L25 70 Z" fill="#FF8A5B" />
          <circle cx="28" cy="35" r="14" fill="#10B981" opacity="0.85" />
          <circle cx="42" cy="30" r="16" fill="#059669" opacity="0.9" />
          <circle cx="35" cy="18" r="12" fill="#34D399" opacity="0.8" />
        </g>
      </svg>
    </div>
  )
}

export function DeveloperScrapbookPortrait({ className = '' }: { className?: string }) {
  return (
    <div className={`relative inline-block ${className}`}>
      {/* Tape Strips */}
      <div className="tape-corner-tl" />
      <div className="tape-corner-tr" />

      {/* Polaroid Frame */}
      <div
        style={{
          background: '#FFFFFF',
          padding: '16px 16px 48px 16px',
          borderRadius: '8px',
          boxShadow: '0 12px 36px rgba(7, 26, 74, 0.12), 0 2px 6px rgba(7, 26, 74, 0.06)',
          transform: 'rotate(-2deg)',
          transition: 'transform 0.3s ease',
        }}
      >
        <svg
          width="280"
          height="280"
          viewBox="0 0 280 280"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="rounded-md"
        >
          <defs>
            <linearGradient id="portraitBg" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#3D82FF" />
              <stop offset="60%" stopColor="#7B6CFF" />
              <stop offset="100%" stopColor="#F24EAF" />
            </linearGradient>
          </defs>

          <rect width="280" height="280" rx="6" fill="url(#portraitBg)" />

          {/* Sparkles on portrait background */}
          <circle cx="40" cy="40" r="3" fill="#FFFFFF" opacity="0.8" />
          <circle cx="240" cy="60" r="4" fill="#FFD166" opacity="0.9" />
          <circle cx="230" cy="220" r="2.5" fill="#FFFFFF" opacity="0.7" />

          {/* Anime Character Illustration */}
          {/* Hoodie / Body */}
          <path
            d="M50 280 C60 210, 110 190, 140 190 C170 190, 220 210, 230 280 Z"
            fill="#071A4A"
          />
          {/* Inner Shirt / Collar */}
          <path d="M120 195 L140 230 L160 195 Z" fill="#F24EAF" />

          {/* Neck */}
          <rect x="126" y="150" width="28" height="45" rx="6" fill="#FDE68A" />

          {/* Headphones Band */}
          <path
            d="M80 120 C80 60, 200 60, 200 120"
            stroke="#1E293B"
            strokeWidth="12"
            fill="none"
            strokeLinecap="round"
          />
          {/* Headphone Earcups */}
          <rect x="70" y="105" width="20" height="35" rx="8" fill="#F24EAF" />
          <rect x="190" y="105" width="20" height="35" rx="8" fill="#F24EAF" />

          {/* Face */}
          <path
            d="M95 110 C95 165, 140 185, 140 185 C140 185, 185 165, 185 110 C185 75, 95 75, 95 110 Z"
            fill="#FEF3C7"
          />

          {/* Hair (Anime spiky bangs) */}
          <path
            d="M85 110 C80 60, 110 35, 140 35 C175 35, 200 60, 195 110 C185 85, 175 75, 160 85 C148 70, 132 70, 120 85 C110 75, 95 85, 85 110 Z"
            fill="#07153D"
          />
          {/* Side bangs */}
          <path d="M92 100 L88 135 L102 115 Z" fill="#07153D" />
          <path d="M188 100 L192 135 L178 115 Z" fill="#07153D" />

          {/* Eyes (Anime expressive style) */}
          <ellipse cx="120" cy="125" rx="7" ry="9" fill="#071A4A" />
          <ellipse cx="160" cy="125" rx="7" ry="9" fill="#071A4A" />
          <circle cx="118" cy="122" r="3" fill="#FFFFFF" />
          <circle cx="158" cy="122" r="3" fill="#FFFFFF" />
          <circle cx="122" cy="128" r="1.5" fill="#38BDF8" />
          <circle cx="162" cy="128" r="1.5" fill="#38BDF8" />

          {/* Blush */}
          <ellipse cx="108" cy="138" rx="8" ry="4" fill="#FDA4AF" opacity="0.6" />
          <ellipse cx="172" cy="138" rx="8" ry="4" fill="#FDA4AF" opacity="0.6" />

          {/* Smile */}
          <path
            d="M132 148 Q 140 156 148 148"
            stroke="#071A4A"
            strokeWidth="2.5"
            strokeLinecap="round"
            fill="none"
          />
        </svg>

        {/* Polaroid Handwritten Caption */}
        <div className="mt-3 text-center">
          <span className="font-handwritten text-xl font-bold text-[#071A4A]">
            Phani Kumar ✏️ 2026
          </span>
        </div>
      </div>
    </div>
  )
}

export function VaaniCardArt() {
  return (
    <svg viewBox="0 0 400 220" fill="none" className="w-full h-full object-cover">
      <rect width="400" height="220" fill="#071A4A" />
      <circle cx="200" cy="110" r="60" fill="#3B82F6" opacity="0.15" />
      <circle cx="200" cy="110" r="35" fill="#3B82F6" opacity="0.3" />
      {/* Sound Waves */}
      <path d="M40 110 Q 80 40, 120 110 T 200 110 T 280 110 T 360 110" stroke="#3B82F6" strokeWidth="3" fill="none" />
      <path d="M40 110 Q 80 160, 120 110 T 200 110 T 280 110 T 360 110" stroke="#9B8CFF" strokeWidth="2" fill="none" opacity="0.7" />
      {/* Glowing Mic Core */}
      <circle cx="200" cy="110" r="20" fill="#3B82F6" />
      <circle cx="200" cy="110" r="10" fill="#FFFFFF" />
    </svg>
  )
}

export function AIExamCardArt() {
  return (
    <svg viewBox="0 0 400 220" fill="none" className="w-full h-full object-cover">
      <rect width="400" height="220" fill="#140A28" />
      {/* Paper Sheet HUD */}
      <rect x="130" y="30" width="140" height="160" rx="6" fill="#FFFFFF" opacity="0.9" />
      <line x1="150" y1="60" x2="250" y2="60" stroke="#CBD5E1" strokeWidth="4" strokeLinecap="round" />
      <line x1="150" y1="80" x2="230" y2="80" stroke="#CBD5E1" strokeWidth="4" strokeLinecap="round" />
      <line x1="150" y1="100" x2="245" y2="100" stroke="#CBD5E1" strokeWidth="4" strokeLinecap="round" />
      <line x1="150" y1="120" x2="210" y2="120" stroke="#CBD5E1" strokeWidth="4" strokeLinecap="round" />
      {/* Scan Beam */}
      <rect x="110" y="85" width="180" height="4" rx="2" fill="#FF4FA3" />
      <rect x="110" y="82" width="180" height="10" fill="#FF4FA3" opacity="0.25" />
      {/* Stamp */}
      <circle cx="235" cy="150" r="22" stroke="#FF4FA3" strokeWidth="2.5" fill="none" transform="rotate(-15 235 150)" />
      <text x="218" y="155" fill="#FF4FA3" fontSize="11" fontWeight="bold" fontFamily="monospace" transform="rotate(-15 235 150)">A+</text>
    </svg>
  )
}

export function ClipVaultCardArt() {
  return (
    <svg viewBox="0 0 400 220" fill="none" className="w-full h-full object-cover">
      <rect width="400" height="220" fill="#0E1238" />
      {/* Media Window Frames */}
      <rect x="80" y="45" width="140" height="90" rx="8" fill="#1E293B" stroke="#9B8CFF" strokeWidth="1.5" />
      <polygon points="140,80 140,105 165,92.5" fill="#9B8CFF" />
      <rect x="180" y="85" width="140" height="90" rx="8" fill="#102454" stroke="#F24EAF" strokeWidth="1.5" opacity="0.9" />
      <polygon points="240,120 240,145 265,132.5" fill="#F24EAF" />
      {/* Download stream */}
      <circle cx="200" cy="180" r="16" fill="#7B6CFF" />
      <path d="M194 178 L200 184 L206 178 M200 172 L200 184" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export function ComplaintSystemCardArt() {
  return (
    <svg viewBox="0 0 400 220" fill="none" className="w-full h-full object-cover">
      <rect width="400" height="220" fill="#1C1428" />
      {/* Paper Airplane */}
      <path d="M80 130 L320 60 L180 160 L160 125 Z" fill="#FF8A5B" opacity="0.85" />
      <path d="M180 160 L200 120 L160 125 Z" fill="#FFB38A" />
      {/* Dotted Trail */}
      <path d="M60 160 Q 80 140 120 135" stroke="#FF8A5B" strokeWidth="2" strokeDasharray="4 4" fill="none" />
      {/* Dispatch Ticket Badge */}
      <rect x="230" y="120" width="120" height="50" rx="6" fill="#0A1840" stroke="#FF8A5B" strokeWidth="1" />
      <text x="245" y="142" fill="#4ADE80" fontSize="10" fontWeight="bold" fontFamily="monospace">TICKET #1042</text>
      <text x="245" y="158" fill="#FFFFFF" fontSize="9" opacity="0.7">STATUS: RESOLVED</text>
    </svg>
  )
}

export function ExpenseTrackerCardArt() {
  return (
    <svg viewBox="0 0 400 220" fill="none" className="w-full h-full object-cover">
      <rect width="400" height="220" fill="#072024" />
      {/* Analytics Chart Bars */}
      <rect x="90" y="130" width="35" height="55" rx="4" fill="#10B981" opacity="0.8" />
      <rect x="145" y="90" width="35" height="95" rx="4" fill="#34D399" />
      <rect x="200" y="60" width="35" height="125" rx="4" fill="#4ADE80" />
      <rect x="255" y="105" width="35" height="80" rx="4" fill="#2DD4BF" opacity="0.85" />
      {/* Trend line */}
      <path d="M107 125 L162 85 L217 55 L272 100" stroke="#FFD166" strokeWidth="3" fill="none" />
      <circle cx="217" cy="55" r="6" fill="#FFD166" />
    </svg>
  )
}
