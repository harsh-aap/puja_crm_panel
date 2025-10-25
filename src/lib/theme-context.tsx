'use client'

import { createContext, useContext, useState, useEffect, ReactNode } from 'react'

type Theme = 'github-dark' | 'github-light'

interface ThemeContextType {
  theme: Theme
  setTheme: (theme: Theme) => void
  toggleTheme: () => void
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined)

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState<Theme>('github-dark')

  useEffect(() => {
    // Apply theme to document
    document.documentElement.className = theme
  }, [theme])

  const toggleTheme = () => {
    setTheme(theme === 'github-dark' ? 'github-light' : 'github-dark')
  }

  return (
    <ThemeContext.Provider value={{ theme, setTheme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  )
}

export function useTheme() {
  const context = useContext(ThemeContext)
  if (context === undefined) {
    throw new Error('useTheme must be used within a ThemeProvider')
  }
  return context
}