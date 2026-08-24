import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './styles/globals.css'
import App from './App'
import { initRandomTheme } from './utils/theme'

// Initialize a random theme color (Yellow, Blue, Green, Red, Orange, Purple) on load
initRandomTheme()

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
