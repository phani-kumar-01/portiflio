import React from 'react'

interface IconProps {
  size?: number
  className?: string
}

export function PythonIcon({ size = 28, className = '' }: IconProps) {
  return (
    <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" className={className}>
      <path d="M11.9 2C8.6 2 6.7 3.5 6.7 5.6V7.4H12V8.3H4.5C2.4 8.3 1 10.2 1 12.3C1 14.4 2.4 16.3 4.5 16.3H6.3V14.1C6.3 11.9 8.2 10.1 10.3 10.1H15.6C16.8 10.1 17.8 9.1 17.8 7.9V4.8C17.8 3.3 15.6 2 11.9 2ZM9.3 3.8C9.9 3.8 10.3 4.3 10.3 4.8C10.3 5.4 9.9 5.8 9.3 5.8C8.8 5.8 8.3 5.4 8.3 4.8C8.3 4.3 8.8 3.8 9.3 3.8Z" fill="#387EB8"/>
      <path d="M12.1 22C15.4 22 17.3 20.5 17.3 18.4V16.6H12V15.7H19.5C21.6 15.7 23 13.8 23 11.7C23 9.6 21.6 7.7 19.5 7.7H17.7V9.9C17.7 12.1 15.8 13.9 13.7 13.9H8.4C7.2 13.9 6.2 14.9 6.2 16.1V19.2C6.2 20.7 8.4 22 12.1 22ZM14.7 20.2C14.1 20.2 13.7 19.7 13.7 19.2C13.7 18.6 14.1 18.2 14.7 18.2C15.2 18.2 15.7 18.6 15.7 19.2C15.7 19.7 15.2 20.2 14.7 20.2Z" fill="#FFE052"/>
    </svg>
  )
}

export function JavaIcon({ size = 28, className = '' }: IconProps) {
  return (
    <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" className={className}>
      <path d="M8.8 17.8C8.8 17.8 9.7 18.5 11.8 18.5C14.4 18.5 15.9 17.2 15.9 17.2C15.9 17.2 15.1 17.8 13.5 18C12 18.2 9.9 18.2 8.8 17.8ZM8 19.8C8 19.8 9.4 20.7 12.2 20.7C15.2 20.7 17.2 19.3 17.2 19.3C17.2 19.3 16.1 20.1 14 20.3C11.6 20.5 9.2 20.3 8 19.8ZM13.8 2.5C14.7 3.6 14.7 4.7 13.9 5.8C12.7 7.4 10.8 8.6 12.5 10.8C10.7 9.8 10.3 8.3 11 7.2C11.8 6 14.1 5.3 13.8 2.5ZM17.1 8C18.1 9.4 17.2 11.1 15.3 12.4C13.8 13.4 11.3 14 13.7 15.8C10.8 14.7 10.7 12.7 12.2 11.5C13.8 10.1 17.4 9.9 17.1 8Z" fill="#EA2D2E"/>
      <path d="M5.5 22C5.5 22 8.8 23.5 13.6 23.5C18.9 23.5 21.5 22 21.5 22C21.5 22 18.8 23.1 13.6 23.1C8.7 23.1 5.5 22 5.5 22Z" fill="#5382A1"/>
    </svg>
  )
}

export function CppIcon({ size = 28, className = '' }: IconProps) {
  return (
    <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" className={className}>
      <path d="M11.5 3.5L3.8 8V16.9L11.5 21.4L19.2 16.9V8L11.5 3.5Z" fill="#00599C"/>
      <path d="M11.5 6.2L6.1 9.3V15.6L11.5 18.7L16.9 15.6V9.3L11.5 6.2Z" fill="#004482"/>
      <path d="M11.5 8.5C9.8 8.5 8.5 9.8 8.5 11.5C8.5 13.2 9.8 14.5 11.5 14.5C12.7 14.5 13.7 13.8 14.2 12.8H12.7C12.4 13.2 12 13.4 11.5 13.4C10.4 13.4 9.6 12.6 9.6 11.5C9.6 10.4 10.4 9.6 11.5 9.6C12 9.6 12.4 9.8 12.7 10.2H14.2C13.7 9.2 12.7 8.5 11.5 8.5ZM16.5 10.5V11.5H15.5V12.5H16.5V13.5H17.5V12.5H18.5V11.5H17.5V10.5H16.5ZM19.5 10.5V11.5H18.5V12.5H19.5V13.5H20.5V12.5H21.5V11.5H20.5V10.5H19.5Z" fill="#FFFFFF"/>
    </svg>
  )
}

export function JsIcon({ size = 28, className = '' }: IconProps) {
  return (
    <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" className={className}>
      <rect width="24" height="24" rx="4" fill="#F7DF1E"/>
      <path d="M6.5 18.5C7.2 19 8.1 19.3 9.1 19.3C11.2 19.3 12.3 18.2 12.3 16.2V9.5H9.9V16.1C9.9 17.1 9.4 17.5 8.6 17.5C8 17.5 7.4 17.3 6.9 16.9L6.5 18.5ZM14.1 18.6C14.9 19.1 16.1 19.4 17.3 19.4C19.7 19.4 21.1 18.1 21.1 16.1C21.1 14.3 20.1 13.4 18.3 12.6L17.5 12.2C16.4 11.7 15.9 11.2 15.9 10.5C15.9 9.8 16.5 9.2 17.4 9.2C18.3 9.2 19 9.5 19.6 9.9L20.2 8.3C19.5 7.9 18.5 7.6 17.4 7.6C15.1 7.6 13.6 8.9 13.6 10.8C13.6 12.5 14.6 13.4 16.3 14.1L17.1 14.5C18.3 15 18.9 15.6 18.9 16.4C18.9 17.2 18.2 17.8 17.1 17.8C16 17.8 15.1 17.3 14.5 16.8L14.1 18.6Z" fill="#000000"/>
    </svg>
  )
}

export function ReactIcon({ size = 28, className = '' }: IconProps) {
  return (
    <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" className={className}>
      <ellipse cx="12" cy="12" rx="3" ry="3" fill="#61DAFB"/>
      <ellipse cx="12" cy="12" rx="10" ry="4" stroke="#61DAFB" strokeWidth="1.5" transform="rotate(30 12 12)"/>
      <ellipse cx="12" cy="12" rx="10" ry="4" stroke="#61DAFB" strokeWidth="1.5" transform="rotate(90 12 12)"/>
      <ellipse cx="12" cy="12" rx="10" ry="4" stroke="#61DAFB" strokeWidth="1.5" transform="rotate(150 12 12)"/>
    </svg>
  )
}

export function SpringIcon({ size = 28, className = '' }: IconProps) {
  return (
    <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" className={className}>
      <path d="M12 2C6.5 2 2 6.5 2 12C2 17.5 6.5 22 12 22C17.5 22 22 17.5 22 12C22 6.5 17.5 2 12 2Z" fill="#6DB33F"/>
      <path d="M12 6.5C8.9 6.5 6.5 8.9 6.5 12C6.5 14.2 7.7 16.1 9.6 17L10.5 15.5C9.2 14.8 8.3 13.5 8.3 12C8.3 9.9 9.9 8.3 12 8.3C13.2 8.3 14.2 8.8 14.9 9.7L16.2 8.4C15.2 7.2 13.7 6.5 12 6.5ZM14.4 12C14.4 13.3 13.3 14.4 12 14.4C11.5 14.4 11.1 14.2 10.7 14L9.8 15.5C10.5 15.9 11.2 16.2 12 16.2C14.3 16.2 16.2 14.3 16.2 12C16.2 11.2 15.9 10.5 15.5 9.8L14 10.7C14.2 11.1 14.4 11.5 14.4 12Z" fill="#FFFFFF"/>
    </svg>
  )
}

export function FastApiIcon({ size = 28, className = '' }: IconProps) {
  return (
    <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" className={className}>
      <circle cx="12" cy="12" r="10" fill="#05998B"/>
      <path d="M13 5L7 13H12L11 19L17 11H12L13 5Z" fill="#FFFFFF"/>
    </svg>
  )
}

export function LinuxIcon({ size = 28, className = '' }: IconProps) {
  return (
    <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" className={className}>
      {/* Tux Penguin stylized */}
      <ellipse cx="12" cy="14" rx="7" ry="8" fill="#FFD13B"/>
      <ellipse cx="12" cy="14" rx="5.5" ry="7" fill="#FFFFFF"/>
      <ellipse cx="12" cy="7.5" rx="4.5" ry="4.5" fill="#071A4A"/>
      <ellipse cx="10" cy="7" rx="1" ry="1.3" fill="#FFFFFF"/>
      <ellipse cx="14" cy="7" rx="1" ry="1.3" fill="#FFFFFF"/>
      <circle cx="10.2" cy="7" r="0.6" fill="#000000"/>
      <circle cx="13.8" cy="7" r="0.6" fill="#000000"/>
      <polygon points="10,9 14,9 12,11" fill="#FFA500"/>
      <ellipse cx="8" cy="21" rx="3" ry="1.2" fill="#FFA500"/>
      <ellipse cx="16" cy="21" rx="3" ry="1.2" fill="#FFA500"/>
    </svg>
  )
}

export function BlenderIcon({ size = 28, className = '' }: IconProps) {
  return (
    <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" className={className}>
      <path d="M12 2C6.5 2 2 6.5 2 12C2 17.5 6.5 22 12 22C17.5 22 22 17.5 22 12C22 6.5 17.5 2 12 2Z" fill="#EA7600"/>
      <circle cx="12" cy="12" r="4.5" fill="#265787"/>
      <circle cx="12" cy="12" r="2.2" fill="#FFFFFF"/>
      <path d="M12 4L13.5 9H10.5L12 4Z" fill="#FFFFFF"/>
      <path d="M5 14L9.5 12.5L8.5 15.5L5 14Z" fill="#FFFFFF"/>
    </svg>
  )
}

export function AfterEffectsIcon({ size = 28, className = '' }: IconProps) {
  return (
    <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" className={className}>
      <rect width="24" height="24" rx="5" fill="#00005B"/>
      <text x="5" y="17" fill="#9999FF" fontSize="13" fontWeight="bold" fontFamily="sans-serif">Ae</text>
    </svg>
  )
}

export function PremiereIcon({ size = 28, className = '' }: IconProps) {
  return (
    <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" className={className}>
      <rect width="24" height="24" rx="5" fill="#00005B"/>
      <text x="5" y="17" fill="#EA77FF" fontSize="13" fontWeight="bold" fontFamily="sans-serif">Pr</text>
    </svg>
  )
}

export function FigmaIcon({ size = 28, className = '' }: IconProps) {
  return (
    <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" className={className}>
      <rect x="7" y="3" width="5" height="5" rx="2.5" fill="#F24E1E"/>
      <rect x="12" y="3" width="5" height="5" rx="2.5" fill="#FF7262"/>
      <rect x="7" y="8" width="5" height="5" rx="2.5" fill="#A259FF"/>
      <circle cx="14.5" cy="10.5" r="2.5" fill="#1ABCFE"/>
      <rect x="7" y="13" width="5" height="5" rx="2.5" fill="#0ACF83"/>
    </svg>
  )
}

export function UnrealIcon({ size = 28, className = '' }: IconProps) {
  return (
    <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" className={className}>
      <circle cx="12" cy="12" r="10" fill="#0E1128" stroke="#FFFFFF" strokeWidth="1.5"/>
      <text x="6" y="17" fill="#FFFFFF" fontSize="14" fontWeight="900" fontFamily="sans-serif">U</text>
    </svg>
  )
}

export function DockerIcon({ size = 28, className = '' }: IconProps) {
  return (
    <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" className={className}>
      <path d="M22 12.5C21.5 12.2 20.3 12.1 19.3 12.7C18.6 11.5 17.2 11 15.6 11.2C15.3 10.2 14.4 9.5 13.3 9.5H6.5V13.8C4.5 14.2 3 15.8 3 17.8C3 20.1 5.2 22 8 22C13.5 22 18.5 19.5 21 15.5C22.2 15.5 23 14.5 23 13.5C23 13.1 22.6 12.7 22 12.5ZM7.5 10.5H9.5V12.5H7.5V10.5ZM10.5 10.5H12.5V12.5H10.5V10.5ZM10.5 7.5H12.5V9.5H10.5V7.5ZM13.5 10.5H15.5V12.5H13.5V10.5Z" fill="#2496ED"/>
    </svg>
  )
}

export function GitIcon({ size = 28, className = '' }: IconProps) {
  return (
    <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" className={className}>
      <path d="M21.6 10.9L13.1 2.4C12.5 1.8 11.5 1.8 10.9 2.4L9.2 4.1L11.4 6.3C12 6.1 12.7 6.3 13.2 6.8C13.7 7.3 13.9 8 13.7 8.7L15.9 10.9C16.6 10.7 17.3 10.9 17.8 11.4C18.6 12.2 18.6 13.4 17.8 14.2C17 15 15.8 15 15 14.2C14.5 13.7 14.3 13 14.5 12.4L12.4 10.3V15.7C12.6 16 12.7 16.3 12.7 16.7C12.7 17.8 11.8 18.7 10.7 18.7C9.6 18.7 8.7 17.8 8.7 16.7C8.7 15.6 9.6 14.7 10.7 14.7C11 14.7 11.3 14.8 11.6 15V9.5C11.3 9.3 11 9.2 10.7 9.2C9.9 9.2 9.2 9.7 8.9 10.4L6.7 8.2L2.4 12.5C1.8 13.1 1.8 14.1 2.4 14.7L10.9 23.2C11.5 23.8 12.5 23.8 13.1 23.2L21.6 14.7C22.2 14.1 22.2 13.1 21.6 12.5V10.9Z" fill="#F05032"/>
    </svg>
  )
}

export function AiModelIcon({ size = 28, className = '' }: IconProps) {
  return (
    <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" className={className}>
      <circle cx="12" cy="12" r="9" fill="#071A4A" stroke="#F24EAF" strokeWidth="1.5"/>
      <circle cx="12" cy="12" r="3" fill="#F24EAF"/>
      <circle cx="7" cy="8" r="1.5" fill="#3D82FF"/>
      <circle cx="17" cy="8" r="1.5" fill="#3D82FF"/>
      <circle cx="7" cy="16" r="1.5" fill="#9B8CFF"/>
      <circle cx="17" cy="16" r="1.5" fill="#9B8CFF"/>
      <path d="M7 8L12 12M17 8L12 12M7 16L12 12M17 16L12 12" stroke="rgba(255,255,255,0.4)" strokeWidth="1"/>
    </svg>
  )
}

export function SqlIcon({ size = 28, className = '' }: IconProps) {
  return (
    <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" className={className}>
      <ellipse cx="12" cy="5" rx="8" ry="3" fill="#336791"/>
      <path d="M4 5V12C4 13.7 7.6 15 12 15C16.4 15 20 13.7 20 12V5" stroke="#336791" strokeWidth="2" fill="none"/>
      <path d="M4 12V19C4 20.7 7.6 22 12 22C16.4 22 20 20.7 20 19V12" stroke="#336791" strokeWidth="2" fill="none"/>
    </svg>
  )
}
