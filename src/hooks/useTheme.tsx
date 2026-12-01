import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import type { ReactNode } from 'react'

export type Theme = 'light' | 'dark'

const KEYS = { theme: 'hud-theme', hue: 'hud-hue', size: 'hud-size', text: 'text-size' } as const

export const HUE_DEFAULT = 0
export const HUD_SIZE = { min: 0.8, max: 1.2, default: 1 } as const
export const TEXT_SIZE = { min: 12, max: 32, default: 16 } as const

function read(key: string): string | null {
  try {
    return window.localStorage.getItem(key)
  } catch {
    return null
  }
}

function write(key: string, value: string) {
  try {
    window.localStorage.setItem(key, value)
  } catch {
    /* storage can be blocked; settings then last for this visit only */
  }
}

function readNumber(key: string, min: number, max: number, fallback: number): number {
  if (typeof window === 'undefined') return fallback
  const parsed = Number.parseFloat(read(key) ?? '')
  if (Number.isNaN(parsed)) return fallback
  return Math.min(max, Math.max(min, parsed))
}

/** HSL (0-360, 0-1, 0-1) to an [r, g, b] triple in 0-255. */
function hslToRgb(h: number, s: number, l: number): [number, number, number] {
  const c = (1 - Math.abs(2 * l - 1)) * s
  const x = c * (1 - Math.abs(((h / 60) % 2) - 1))
  const m = l - c / 2
  const [r, g, b] = h < 60 ? [c, x, 0] : h < 120 ? [x, c, 0] : h < 180 ? [0, c, x] : h < 240 ? [0, x, c] : h < 300 ? [x, 0, c] : [c, 0, x]
  return [Math.round((r + m) * 255), Math.round((g + m) * 255), Math.round((b + m) * 255)]
}

/** The accent for a hue. Hue 0 on dark is the design's #E84A4A; light uses a deeper tone for contrast. */
export function accentFor(hue: number, theme: Theme): [number, number, number] {
  return theme === 'dark' ? hslToRgb(hue, 0.77, 0.6) : hslToRgb(hue, 0.67, 0.45)
}

function luminance([r, g, b]: [number, number, number]) {
  const lin = (v: number) => {
    const s = v / 255
    return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4
  }
  return 0.2126 * lin(r) + 0.7152 * lin(g) + 0.0722 * lin(b)
}

/** WCAG contrast ratio of black and of white text on the accent, as shown beside the hue slider. */
export function accentContrast(hue: number, theme: Theme) {
  const l = luminance(accentFor(hue, theme))
  return { black: (l + 0.05) / 0.05, white: 1.05 / (l + 0.05) }
}

interface ThemeContextValue {
  theme: Theme
  setTheme: (theme: Theme) => void
  toggleTheme: () => void
  /** Accent hue in degrees. 0 is the design's red. */
  hue: number
  setHue: (hue: number) => void
  /** Scale of the whole desktop HUD (0.8 - 1.2). */
  hudSize: number
  setHudSize: (size: number) => void
  /** Base text size in px (12 - 32). Every rem-based size follows it. */
  textSize: number
  setTextSize: (px: number) => void
}

const ThemeContext = createContext<ThemeContextValue | null>(null)

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState<Theme>(() => (typeof window !== 'undefined' && read(KEYS.theme) === 'light' ? 'light' : 'dark'))
  const [hue, setHue] = useState<number>(() => readNumber(KEYS.hue, 0, 360, HUE_DEFAULT))
  const [hudSize, setHudSize] = useState<number>(() => readNumber(KEYS.size, HUD_SIZE.min, HUD_SIZE.max, HUD_SIZE.default))
  const [textSize, setTextSize] = useState<number>(() => readNumber(KEYS.text, TEXT_SIZE.min, TEXT_SIZE.max, TEXT_SIZE.default))

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark')
    write(KEYS.theme, theme)
  }, [theme])

  useEffect(() => {
    const root = document.documentElement
    const [r, g, b] = accentFor(hue, theme)
    const [dr, dg, db] = hslToRgb(hue, theme === 'dark' ? 0.77 : 0.67, theme === 'dark' ? 0.45 : 0.32)
    const accent = `${r} ${g} ${b}`
    for (const name of ['--color-red', '--color-accent', '--color-line-strong', '--color-signal-blue', '--color-yellow']) {
      root.style.setProperty(name, accent)
    }
    root.style.setProperty('--color-red-deep', `${dr} ${dg} ${db}`)
    write(KEYS.hue, String(hue))
  }, [hue, theme])

  useEffect(() => {
    document.documentElement.style.setProperty('--hud-zoom', String(hudSize))
    write(KEYS.size, String(hudSize))
  }, [hudSize])

  useEffect(() => {
    document.documentElement.style.fontSize = `${textSize}px`
    write(KEYS.text, String(textSize))
  }, [textSize])

  const toggleTheme = useCallback(() => setTheme((current) => (current === 'dark' ? 'light' : 'dark')), [])

  const value = useMemo(
    () => ({ theme, setTheme, toggleTheme, hue, setHue, hudSize, setHudSize, textSize, setTextSize }),
    [theme, toggleTheme, hue, hudSize, textSize],
  )

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
}

export function useTheme(): ThemeContextValue {
  const context = useContext(ThemeContext)
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider')
  }
  return context
}
