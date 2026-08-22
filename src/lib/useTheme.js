import { useCallback, useEffect, useState } from 'react'

const KEY = 'lm-theme'

/**
 * Three-state appearance control, mirroring iOS Settings:
 * 'system' (default) follows prefers-color-scheme, 'light' and 'dark' pin it.
 * Only an explicit choice writes `data-theme`, so the CSS media query
 * stays in charge whenever the user has not overridden it.
 */
export function useTheme() {
  const [theme, setTheme] = useState('system')

  useEffect(() => {
    try {
      const saved = localStorage.getItem(KEY)
      if (saved === 'light' || saved === 'dark') setTheme(saved)
    } catch {
      // Private mode or blocked storage — 'system' is a fine default.
    }
  }, [])

  useEffect(() => {
    const root = document.documentElement
    if (theme === 'system') root.removeAttribute('data-theme')
    else root.setAttribute('data-theme', theme)

    try {
      if (theme === 'system') localStorage.removeItem(KEY)
      else localStorage.setItem(KEY, theme)
    } catch {
      // Non-fatal: the attribute above already applied the choice.
    }
  }, [theme])

  const cycle = useCallback(() => {
    setTheme((t) => (t === 'system' ? 'light' : t === 'light' ? 'dark' : 'system'))
  }, [])

  return { theme, cycle }
}
