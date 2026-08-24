/**
 * Signature Theme Manager for Phani's Portfolio
 * Signature Aesthetic: Sketchbook Gold & Creamy Textured Paper
 */

export interface ThemeColor {
  name: string
  main: string
  bg: string
  dark: string
  selectionBg: string
  selectionColor: string
}

export const SIGNATURE_THEME: ThemeColor = {
  name: 'Sketchbook Gold',
  main: '#f5c518',
  bg: '#fef9e7',
  dark: '#c9a006',
  selectionBg: '#1a1a1a',
  selectionColor: '#f5c518',
}

export function applyTheme(theme: ThemeColor = SIGNATURE_THEME) {
  if (typeof document === 'undefined') return
  const root = document.documentElement
  root.style.setProperty('--yellow', theme.main)
  root.style.setProperty('--yellow-bg', theme.bg)
  root.style.setProperty('--yellow-dark', theme.dark)
  root.style.setProperty('--selection-bg', theme.selectionBg)
  root.style.setProperty('--selection-color', theme.selectionColor)
}

export function initSignatureTheme(): ThemeColor {
  applyTheme(SIGNATURE_THEME)
  return SIGNATURE_THEME
}
