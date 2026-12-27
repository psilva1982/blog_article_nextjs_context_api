'use client'

import { useTheme } from './theme-context'

export function ThemeToggle() {
  const { toggleTheme } = useTheme()

  return (
    <button type="button" onClick={toggleTheme} aria-label="Alternar tema">
      {/* Both icons are in the HTML; CSS decides which one shows */}
      <span className="only-light" aria-hidden="true">🌙</span>
      <span className="only-dark" aria-hidden="true">☀️</span>
    </button>
  )
}
