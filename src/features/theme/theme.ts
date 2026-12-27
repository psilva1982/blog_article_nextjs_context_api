// No 'use client': imported by both the layout (server) and the Provider (client).
export type Theme = 'light' | 'dark'

export const THEME_STORAGE_KEY = 'theme'
export const DEFAULT_THEME: Theme = 'light'

export function isTheme(value: unknown): value is Theme {
  return value === 'light' || value === 'dark'
}

// Runs in <head>, before first paint and before React hydrates the page.
// Same rule as readTheme() in theme-store.ts: change one, change the other.
export const themeScript = `(function(){
  var t = null;
  try { t = localStorage.getItem('${THEME_STORAGE_KEY}') } catch (e) {}
  if (t !== 'light' && t !== 'dark') {
    t = matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  }
  document.documentElement.dataset.theme = t;
})()`
