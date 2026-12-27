import { DEFAULT_THEME, isTheme, THEME_STORAGE_KEY, type Theme } from './theme'

// Only touched in the browser. On the server, React uses getServerSnapshot.
let current: Theme | null = null
const listeners = new Set<() => void>()

function readTheme(): Theme {
  try {
    const saved = localStorage.getItem(THEME_STORAGE_KEY)
    if (isTheme(saved)) return saved
  } catch {
    // localStorage is blocked: fall back to the system preference
  }
  return matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
}

export function applyTheme(theme: Theme) {
  document.documentElement.dataset.theme = theme
}

function update(theme: Theme) {
  current = theme
  applyTheme(theme)
  listeners.forEach((listener) => listener())
}

export function getSnapshot(): Theme {
  current ??= readTheme()
  return current
}

export function getServerSnapshot(): Theme {
  return DEFAULT_THEME
}

export function setTheme(theme: Theme) {
  try {
    localStorage.setItem(THEME_STORAGE_KEY, theme)
  } catch {
    // Not persisted, but the theme still applies to this visit
  }
  update(theme)
}

export function subscribe(listener: () => void) {
  // The 'storage' event fires in other tabs, never in the one that made the change
  function onStorage(event: StorageEvent) {
    // key === null means localStorage.clear()
    if (event.key === THEME_STORAGE_KEY || event.key === null) {
      update(readTheme())
    }
  }

  listeners.add(listener)
  window.addEventListener('storage', onStorage)

  return () => {
    listeners.delete(listener)
    window.removeEventListener('storage', onStorage)
  }
}
