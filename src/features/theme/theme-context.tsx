'use client'

import { createContext, useContext, useState, type ReactNode } from 'react'

type Theme = 'light' | 'dark'

type ThemeContextValue = {
  theme: Theme
  toggleTheme: () => void
}

// 1. The context
const ThemeContext = createContext<ThemeContextValue | null>(null)

// 2. The Provider
export function ThemeProvider({ children }: { children: ReactNode }) {
  // 3. The state
  const [theme, setTheme] = useState<Theme>('light')

  // 4. The toggle. The updater form always gets the latest value.
  function toggleTheme() {
    setTheme((current) => (current === 'dark' ? 'light' : 'dark'))
  }

  return (
    <ThemeContext value={{ theme, toggleTheme }}>{children}</ThemeContext>
  )
}

export function useTheme() {
  const context = useContext(ThemeContext)
  if (context === null) {
    throw new Error('useTheme must be used within <ThemeProvider>')
  }
  return context
}
