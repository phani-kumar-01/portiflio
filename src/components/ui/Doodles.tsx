/* Hand-drawn SVG doodle elements for the sketchbook portfolio */

/* ---- Arrow (pointing right, hand-drawn feel) ---- */
export function ArrowRight({ size = 36, color = '#1a1a1a' }: { size?: number; color?: string }) {
  return (
    <svg width={size} height={size * 0.55} viewBox="0 0 64 35" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M2 17.5 C15 16 35 17 52 17.5" stroke={color} strokeWidth="2" strokeLinecap="round" />
      <path d="M44 8 C49 12 54 16 52 17.5 C50 19 45 22 42 27" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

/* ---- Curved arrow (pointing down-right) ---- */
export function ArrowCurved({ size = 48, color = '#1a1a1a' }: { size?: number; color?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M8 8 C10 20 18 32 36 40" stroke={color} strokeWidth="2" strokeLinecap="round" />
      <path d="M30 36 C32 36 36 38 36 40 C36 42 34 44 34 46" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

/* ---- 4-point sparkle star ---- */
export function Star4Point({ size = 24, color = '#1a1a1a' }: { size?: number; color?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M12 2 L13 10 L22 12 L13 14 L12 22 L11 14 L2 12 L11 10 Z" stroke={color} strokeWidth="1.5" strokeLinejoin="round" />
    </svg>
  )
}

/* ---- Code symbols: </> ---- */
export function CodeDoodle({ size = 32, color = '#888888' }: { size?: number; color?: string }) {
  return (
    <svg width={size * 2} height={size} viewBox="0 0 64 32" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M12 8 L4 16 L12 24" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M22 5 L18 27" stroke={color} strokeWidth="2" strokeLinecap="round" />
      <path d="M28 8 L36 16 L28 24" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M44 14 L50 14" stroke={color} strokeWidth="2" strokeLinecap="round" />
      <path d="M56 10 L60 16 L56 22" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

/* ---- Wavy underline ---- */
export function WavyUnderline({ width = 80, color = '#f5c518' }: { width?: number; color?: string }) {
  return (
    <svg width={width} height={8} viewBox={`0 0 ${width} 8`} fill="none" xmlns="http://www.w3.org/2000/svg">
      <path
        d={`M2 5 Q${width * 0.15} 2 ${width * 0.25} 5 Q${width * 0.35} 8 ${width * 0.5} 5 Q${width * 0.65} 2 ${width * 0.75} 5 Q${width * 0.85} 8 ${width - 2} 5`}
        stroke={color}
        strokeWidth="2"
        strokeLinecap="round"
        fill="none"
      />
    </svg>
  )
}

/* ---- Straight underline (hand-drawn) ---- */
export function InkUnderline({ width = 60, color = '#f5c518', thickness = 2.5 }: { width?: number; color?: string; thickness?: number }) {
  return (
    <svg width={width + 4} height={8} viewBox={`0 0 ${width + 4} 8`} fill="none">
      <path d={`M1 5 Q${width * 0.3} 4 ${width * 0.6} 5.5 Q${width * 0.8} 6.5 ${width + 2} 5`} stroke={color} strokeWidth={thickness} strokeLinecap="round" />
    </svg>
  )
}

/* ---- Small circle doodle ---- */
export function CircleDoodle({ size = 20, color = '#888888' }: { size?: number; color?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M10 2 C15.5 2 18 6 18 10 C18 14.5 14 18 10 18 C5.5 18 2 14 2 10 C2 5.5 5 2 10 2 Z" stroke={color} strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  )
}

/* ---- Sparkle (6-ray) ---- */
export function Sparkle({ size = 28, color = '#1a1a1a' }: { size?: number; color?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M14 2 L14 26 M2 14 L26 14 M5 5 L23 23 M23 5 L5 23" stroke={color} strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  )
}

/* ---- Tape strip (horizontal masking tape) ---- */
export function TapeStrip({ width = 90, height = 22, color = 'rgba(254, 240, 138, 0.85)', angle = -3 }: { width?: number; height?: number; color?: string; angle?: number }) {
  return (
    <div
      style={{
        width,
        height,
        background: color,
        transform: `rotate(${angle}deg)`,
        borderLeft: '1.5px dashed rgba(0,0,0,0.12)',
        borderRight: '1.5px dashed rgba(0,0,0,0.12)',
        boxShadow: '0 2px 5px rgba(0,0,0,0.06)',
        pointerEvents: 'none',
      }}
    />
  )
}

/* ---- Asterisk / star mark ---- */
export function AsteriskDoodle({ size = 18, color = '#888888' }: { size?: number; color?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 18 18" fill="none">
      <path d="M9 2 L9 16 M3 5 L15 13 M15 5 L3 13" stroke={color} strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  )
}

/* ---- Corner bracket mark ---- */
export function CornerMark({ size = 14, color = '#888888' }: { size?: number; color?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 14 14" fill="none">
      <path d="M1 8 L1 1 L8 1" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}
