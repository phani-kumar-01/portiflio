import React, { createContext, useContext, useState } from 'react'

interface AppContextType {
  loadingComplete: boolean
  setLoadingComplete: (v: boolean) => void
  activeSection: string
  setActiveSection: (s: string) => void
}

const AppContext = createContext<AppContextType | null>(null)

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [loadingComplete, setLoadingComplete] = useState(false)
  const [activeSection, setActiveSection] = useState('home')

  return (
    <AppContext.Provider value={{
      loadingComplete, setLoadingComplete,
      activeSection, setActiveSection,
    }}>
      {children}
    </AppContext.Provider>
  )
}

export const useApp = () => {
  const ctx = useContext(AppContext)
  if (!ctx) throw new Error('useApp must be used within AppProvider')
  return ctx
}
