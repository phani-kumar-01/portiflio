import React from 'react'

export function Sparkle({ size = 24, color = '#F24EAF', className = '' }: { size?: number; color?: string; className?: string }) {
  return (
    <svg aria-hidden="true" width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <path
        d="M12 2C12 7.5 16.5 12 22 12C16.5 12 12 16.5 12 22C12 16.5 7.5 12 2 12C7.5 12 12 7.5 12 2Z"
        fill={color}
      />
    </svg>
  )
}

export function Star4Point({ size = 20, color = '#FFD166', className = '' }: { size?: number; color?: string; className?: string }) {
  return (
    <svg aria-hidden="true" width={size}
      height={size}
      viewBox="0 0 20 20"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <path
        d="M10 0L12.5 7.5L20 10L12.5 12.5L10 20L7.5 12.5L0 10L7.5 7.5L10 0Z"
        fill={color}
      />
    </svg>
  )
}

export function ScribbleArrow({ width = 60, height = 30, color = '#F24EAF', className = '' }: { width?: number; height?: number; color?: string; className?: string }) {
  return (
    <svg aria-hidden="true" width={width}
      height={height}
      viewBox="0 0 70 35"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <path
        d="M5 25C18 28 40 26 55 12C57 10 59 7 60 5"
        stroke={color}
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      <path
        d="M48 5C53 5 61 4 63 6C63 8 61 14 59 18"
        stroke={color}
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

export function CurlyLoopArrow({ width = 50, height = 40, color = '#3D82FF', className = '' }: { width?: number; height?: number; color?: string; className?: string }) {
  return (
    <svg aria-hidden="true" width={width}
      height={height}
      viewBox="0 0 60 50"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <path
        d="M5 40C15 42 35 44 40 28C44 14 28 10 24 20C20 30 38 38 52 24"
        stroke={color}
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      <path
        d="M45 22L53 23L52 32"
        stroke={color}
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

export function TapeStrip({ width = 100, height = 28, color = 'rgba(254, 240, 138, 0.88)', angle = -3, className = '' }: { width?: number; height?: number; color?: string; angle?: number; className?: string }) {
  return (
    <div aria-hidden="true"
      className={className}
      style={{
        width,
        height,
        backgroundColor: color,
        transform: `rotate(${angle}deg)`,
        boxShadow: '0 2px 8px rgba(0,0,0,0.08)',
        borderLeft: '2px dashed rgba(0,0,0,0.12)',
        borderRight: '2px dashed rgba(0,0,0,0.12)',
        backdropFilter: 'blur(3px)',
      }}
    />
  )
}

export function PushPin({ color = '#FF4FA3', size = 24 }: { color?: string; size?: number }) {
  return (
    <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="12" cy="9" r="6" fill={color} />
      <circle cx="10" cy="7" r="2" fill="#FFFFFF" opacity="0.6" />
      <path d="M12 15L12 23" stroke="#94A3B8" strokeWidth="2.5" strokeLinecap="round" />
    </svg>
  )
}

export function CodingCatBadge({ size = 36 }: { size?: number }) {
  return (
    <svg aria-hidden="true" width={size} height={size} viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="20" cy="20" r="18" fill="#102B68" stroke="#F24EAF" strokeWidth="1.5" />
      {/* Cat Ears */}
      <polygon points="12,14 16,8 19,13" fill="#F24EAF" />
      <polygon points="28,14 24,8 21,13" fill="#F24EAF" />
      {/* Cat Face */}
      <circle cx="20" cy="20" r="9" fill="#FFFFFF" />
      {/* Eyes */}
      <ellipse cx="17" cy="19" rx="1.5" ry="2" fill="#071A4A" />
      <ellipse cx="23" cy="19" rx="1.5" ry="2" fill="#071A4A" />
      {/* Nose & Whiskers */}
      <polygon points="20,22 19,21 21,21" fill="#F24EAF" />
      <path d="M14 21L10 20M14 23L10 24M26 21L30 20M26 23L30 24" stroke="#071A4A" strokeWidth="1" strokeLinecap="round" />
    </svg>
  )
}

export function HeartDoodle({ size = 20, color = '#F24EAF' }: { size?: number; color?: string }) {
  return (
    <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path
        d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"
        fill={color}
      />
    </svg>
  )
}
