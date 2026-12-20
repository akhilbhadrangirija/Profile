'use client'

import { createContext, useCallback, useContext, useEffect, useState } from 'react'

type ThemeContextValue = {
  light: boolean
  toggle: () => void
  accent: string
  setAccent: (color: string) => void
}

const ThemeContext = createContext<ThemeContextValue>({
  light: false,
  toggle: () => {},
  accent: '#ff4d1f',
  setAccent: () => {},
})

export const ACCENTS = ['#ff4d1f', '#ffc83d', '#5be36b', '#7c8cff', '#ff5fa2']

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [light, setLight] = useState(false)
  const [accent, setAccentState] = useState(ACCENTS[0])

  useEffect(() => {
    setLight(document.documentElement.classList.contains('light'))
    try {
      const saved = localStorage.getItem('accent')
      if (saved) setAccentState(saved)
    } catch {
      /* private mode */
    }
  }, [])

  const toggle = useCallback(() => {
    setLight((prev) => {
      const next = !prev
      document.documentElement.classList.toggle('light', next)
      try {
        localStorage.setItem('theme', next ? 'light' : 'dark')
      } catch {
        /* private mode */
      }
      return next
    })
  }, [])

  const setAccent = useCallback((color: string) => {
    setAccentState(color)
    document.documentElement.style.setProperty('--accent', color)
    try {
      localStorage.setItem('accent', color)
    } catch {
      /* private mode */
    }
  }, [])

  return (
    <ThemeContext.Provider value={{ light, toggle, accent, setAccent }}>
      {children}
    </ThemeContext.Provider>
  )
}

export function useTheme() {
  return useContext(ThemeContext)
}
