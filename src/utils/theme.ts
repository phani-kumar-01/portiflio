/**
 * Dynamic Accent Theme System for Phani's Portfolio
 * Randomly picks a vibrant anime sketchbook theme on open/refresh
 * Options: Yellow, Blue, Green, Red, Orange, Purple
 */

export interface ThemeColor {
  name: string
  main: string
  bg: string
  dark: string
  selectionBg: string
  selectionColor: string
}

export const THEME_PALETTES: ThemeColor[] = [
  {
    name: 'Yellow',
    main: '#f5c518',
    bg: '#fef9e7',
    dark: '#c9a006',
    selectionBg: '#1a1a1a',
    selectionColor: '#f5c518',
  },
  {
    name: 'Blue',
    main: '#2563eb',
    bg: '#eff6ff',
    dark: '#1d4ed8',
    selectionBg: '#1e3a8a',
    selectionColor: '#93c5fd',
  },
  {
    name: 'Green',
    main: '#059669',
    bg: '#ecfdf5',
    dark: '#047857',
    selectionBg: '#064e3b',
    selectionColor: '#6ee7b7',
  },
  {
    name: 'Red',
    main: '#dc2626',
    bg: '#fef2f2',
    dark: '#b91c1c',
    selectionBg: '#7f1d1d',
    selectionColor: '#fca5a5',
  },
  {
    name: 'Orange',
    main: '#ea580c',
    bg: '#fff7ed',
    dark: '#c2410c',
    selectionBg: '#7c2d12',
    selectionColor: '#fdba74',
  },
  {
    name: 'Purple',
    main: '#9333ea',
    bg: '#faf5ff',
    dark: '#7e22ce',
    selectionBg: '#581c87',
    selectionColor: '#d8b4fe',
  },
]

export function applyTheme(theme: ThemeColor) {
  const root = document.documentElement
  root.style.setProperty('--yellow', theme.main)
  root.style.setProperty('--yellow-bg', theme.bg)
  root.style.setProperty('--yellow-dark', theme.dark)
  root.style.setProperty('--selection-bg', theme.selectionBg)
  root.style.setProperty('--selection-color', theme.selectionColor)
}

export function initRandomTheme(): ThemeColor {
  const randomIndex = Math.floor(Math.random() * THEME_PALETTES.length)
  const chosenTheme = THEME_PALETTES[randomIndex]
  applyTheme(chosenTheme)
  return chosenTheme
}
