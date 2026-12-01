import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import type { ReactNode } from 'react'

import { setEffectsEnabled, sfx, startMusic, stopMusic } from '@/lib/sound'

/** Panels that slide over the HUD (the HUD tilts back behind the left-hand ones). */
export type Overlay = 'hire' | 'connect' | 'credits' | 'settings' | 'menu' | 'palette' | null

export interface ViewerState {
  slug: string
  index: number
}

interface HudContextValue {
  overlay: Overlay
  openOverlay: (overlay: Exclude<Overlay, null>) => void
  closeOverlay: () => void
  viewer: ViewerState | null
  openViewer: (slug: string, index?: number) => void
  setViewerIndex: (index: number) => void
  closeViewer: () => void
  /** True while something is open over the HUD, which tips the HUD back in 3D. */
  tilted: boolean
  coins: number
  awardCoin: () => void
  effects: boolean
  music: boolean
  toggleEffects: () => void
  toggleMusic: () => void
}

const HudContext = createContext<HudContextValue | null>(null)

function readJson<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key)
    return raw === null ? fallback : (JSON.parse(raw) as T)
  } catch {
    return fallback
  }
}

function writeJson(key: string, value: unknown) {
  try {
    window.localStorage.setItem(key, JSON.stringify(value))
  } catch {
    /* ignore */
  }
}

/** "Coins can be added as users visit the site": one coin per visit (browser session), counted when the page first loads. */
function initialCoins(): number {
  const stored = readJson<number>('hud-coins', 0)
  try {
    if (!window.sessionStorage.getItem('hud-visit')) {
      window.sessionStorage.setItem('hud-visit', '1')
      writeJson('hud-coins', stored + 1)
      return stored + 1
    }
  } catch {
    /* ignore */
  }
  return stored
}

export function HudProvider({ children }: { children: ReactNode }) {
  const [overlay, setOverlay] = useState<Overlay>(null)
  const [viewer, setViewer] = useState<ViewerState | null>(null)
  const [coins, setCoins] = useState<number>(initialCoins)
  const [effects, setEffects] = useState<boolean>(() => readJson<boolean>('hud-sfx', true))
  const [music, setMusic] = useState<boolean>(() => readJson<boolean>('hud-music', false))

  useEffect(() => {
    setEffectsEnabled(effects)
    writeJson('hud-sfx', effects)
  }, [effects])

  // Music needs a user gesture before the browser lets it start, so wait for the first one.
  useEffect(() => {
    writeJson('hud-music', music)
    if (!music) {
      stopMusic()
      return
    }
    const begin = () => startMusic()
    window.addEventListener('pointerdown', begin, { once: true })
    window.addEventListener('keydown', begin, { once: true })
    // If a gesture already happened (the toggle itself), start straight away.
    if (document.hasFocus()) startMusic()
    return () => {
      window.removeEventListener('pointerdown', begin)
      window.removeEventListener('keydown', begin)
    }
  }, [music])

  const openOverlay = useCallback((next: Exclude<Overlay, null>) => {
    sfx.open()
    setOverlay(next)
  }, [])
  const closeOverlay = useCallback(() => setOverlay(null), [])

  const openViewer = useCallback((slug: string, index = 0) => {
    sfx.open()
    setViewer({ slug, index })
  }, [])
  const setViewerIndex = useCallback((index: number) => setViewer((current) => (current ? { ...current, index } : current)), [])
  const closeViewer = useCallback(() => setViewer(null), [])

  const awardCoin = useCallback(() => {
    sfx.confirm()
    setCoins((current) => {
      const next = current + 1
      writeJson('hud-coins', next)
      return next
    })
  }, [])

  const toggleEffects = useCallback(() => setEffects((on) => !on), [])
  const toggleMusic = useCallback(() => setMusic((on) => !on), [])

  const value = useMemo<HudContextValue>(
    () => ({
      overlay,
      openOverlay,
      closeOverlay,
      viewer,
      openViewer,
      setViewerIndex,
      closeViewer,
      tilted: (overlay !== null && overlay !== 'menu' && overlay !== 'palette') || viewer !== null,
      coins,
      awardCoin,
      effects,
      music,
      toggleEffects,
      toggleMusic,
    }),
    [overlay, openOverlay, closeOverlay, viewer, openViewer, setViewerIndex, closeViewer, coins, awardCoin, effects, music, toggleEffects, toggleMusic],
  )

  return <HudContext.Provider value={value}>{children}</HudContext.Provider>
}

export function useHud(): HudContextValue {
  const context = useContext(HudContext)
  if (!context) {
    throw new Error('useHud must be used within a HudProvider')
  }
  return context
}
