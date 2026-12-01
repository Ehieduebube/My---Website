import { useEffect, useRef, useState } from 'react'
import { AnimatePresence } from 'framer-motion'
import { Outlet, useLocation } from 'react-router-dom'

import { BottomNav } from '@/components/hud/BottomNav'
import { ImageViewer } from '@/components/hud/ImageViewer'
import { Intro } from '@/components/hud/Intro'
import { MobileBar, MobileMenu } from '@/components/hud/MobileNav'
import { ProfilePanel } from '@/components/hud/ProfilePanel'
import { QuestPanel } from '@/components/hud/QuestPanel'
import { SidePanels } from '@/components/hud/SidePanels'
import { StatusBar } from '@/components/hud/StatusBar'
import { VisualConfigurator } from '@/components/hud/VisualConfigurator'
import { CommandPalette } from '@/components/terminal/CommandPalette'
import { BackgroundGrid } from '@/components/ui/BackgroundGrid'
import { useHud } from '@/hooks/useHud'
import { sfx } from '@/lib/sound'

const INTRO_KEY = 'hud-intro-seen'

function introAlreadySeen(pathname: string) {
  if (pathname !== '/') return true
  try {
    return window.sessionStorage.getItem(INTRO_KEY) === '1'
  } catch {
    return false
  }
}

/**
 * The HUD from the design. On desktop it is one fixed screen: status bar on top, the profile column,
 * the centre panel (which scrolls inside itself), the quest column, and the tabs along the bottom.
 * On tablet and phone the same pieces stack and the page scrolls. Anything opened over the HUD
 * (forms, credits, settings, the image viewer) tips the whole screen back in 3D on desktop.
 */
export function RootLayout() {
  const { overlay, openOverlay, closeOverlay, tilted } = useHud()
  const { pathname } = useLocation()
  const scrollRef = useRef<HTMLDivElement>(null)
  const [introDone, setIntroDone] = useState(() => introAlreadySeen(pathname))

  const finishIntro = () => {
    try {
      window.sessionStorage.setItem(INTRO_KEY, '1')
    } catch {
      /* ignore */
    }
    setIntroDone(true)
  }

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: 0 })
    window.scrollTo({ top: 0 })
  }, [pathname])

  // Ctrl/Cmd+K opens the command palette.
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault()
        if (overlay === 'palette') closeOverlay()
        else openOverlay('palette')
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [overlay, openOverlay, closeOverlay])

  // Interface sounds by delegation: a tick when the pointer reaches something clickable, a click
  // on press, a key tick while typing in a field.
  useEffect(() => {
    let last: Element | null = null
    let lastTime = 0
    const clickable = 'a, button, [role="button"], [role="link"], [role="switch"], [role="checkbox"], [role="radio"], [role="slider"]'
    const onOver = (event: PointerEvent) => {
      const target = (event.target as Element | null)?.closest(clickable) ?? null
      if (target && target !== last && performance.now() - lastTime > 60) {
        sfx.hover()
        lastTime = performance.now()
      }
      last = target
    }
    const onKey = (event: KeyboardEvent) => {
      if (event.target instanceof HTMLInputElement || event.target instanceof HTMLTextAreaElement) {
        if (event.key.length === 1 || event.key === 'Backspace') sfx.key()
      }
    }
    window.addEventListener('pointerover', onOver)
    window.addEventListener('keydown', onKey)
    return () => {
      window.removeEventListener('pointerover', onOver)
      window.removeEventListener('keydown', onKey)
    }
  }, [])

  return (
    <div className="hud-stage">
      <BackgroundGrid />

      <div className="hud-shell" data-tilted={tilted}>
        <StatusBar />

        <div className="hud-body">
          <aside className="hidden min-h-0 xl:block">
            <ProfilePanel />
          </aside>

          <main className="relative min-h-0 min-w-0 pb-[56px] xl:hud-panel xl:hud-corners xl:pb-0">
            <div ref={scrollRef} className="hud-scroll relative xl:h-full xl:overflow-y-auto xl:overflow-x-hidden">
              <Outlet />
            </div>
          </main>

          <aside className="hidden min-h-0 xl:block">
            <QuestPanel />
          </aside>

          {pathname === '/about' && (
            <div aria-hidden className="pointer-events-none absolute left-[175px] right-[calc(50%+135px)] top-[49px] hidden items-center xl:flex">
              <svg viewBox="0 0 10 10" className="h-[10px] w-[10px] -translate-x-1/2 text-ink/40" fill="currentColor">
                <path d="M10 0 0 5l10 5Z" />
              </svg>
              <span className="h-px flex-1 bg-ink/30" />
              <span className="h-[9px] w-[9px] rounded-full bg-ink/60" />
            </div>
          )}
        </div>

        <BottomNav />
      </div>

      <MobileBar />
      <MobileMenu />
      <SidePanels />
      <VisualConfigurator />
      <ImageViewer />
      <CommandPalette open={overlay === 'palette'} onClose={closeOverlay} />

      <AnimatePresence>{!introDone && <Intro key="intro" onEnter={finishIntro} />}</AnimatePresence>
    </div>
  )
}
