import { useEffect } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Link, useLocation } from 'react-router-dom'
import { X } from 'lucide-react'

import { Tab, useActiveTab } from '@/components/hud/BottomNav'
import { SettingsRows } from '@/components/hud/QuestPanel'
import { level } from '@/components/hud/StatusBar'
import { navItems } from '@/components/navigation/navItems'
import { useHud } from '@/hooks/useHud'
import { cn } from '@/lib/utils'

/** The two buttons pinned to the foot of the phone and tablet screens: NAVIGATION and ABOUT. */
export function MobileBar() {
  const { overlay, openOverlay, closeOverlay } = useHud()
  const { pathname } = useLocation()
  const menuOpen = overlay === 'menu'

  return (
    <div className="fixed inset-x-2 bottom-2 z-[60] grid grid-cols-2 gap-[7px] xl:hidden">
      <button
        type="button"
        onClick={() => (menuOpen ? closeOverlay() : openOverlay('menu'))}
        aria-expanded={menuOpen}
        className="relative h-[33px] bg-red font-display text-[1.125rem] font-bold leading-none tracking-hud text-accent-ink"
      >
        Navigation
        {menuOpen && <span aria-hidden className="absolute -top-[9px] left-[88px] h-[9px] w-[9px] bg-red [clip-path:polygon(50%_0,0_100%,100%_100%)]" />}
      </button>
      <Link
        to="/about"
        onClick={closeOverlay}
        aria-current={pathname === '/about' ? 'page' : undefined}
        className={cn(
          'flex h-[33px] items-center justify-center border bg-card/70 font-display text-[1.125rem] font-bold leading-none tracking-hud text-red',
          pathname === '/about' ? 'border-red' : 'border-ink/15',
        )}
      >
        About
      </Link>
    </div>
  )
}

/** The phone menu: a bordered full-screen box with the tabs, the counters and the settings rows. */
export function MobileMenu() {
  const { overlay, closeOverlay, coins } = useHud()
  const active = useActiveTab()
  const open = overlay === 'menu'

  useEffect(() => {
    if (!open) return
    const onKey = (event: KeyboardEvent) => event.key === 'Escape' && closeOverlay()
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, closeOverlay])

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-50 bg-base px-2 pb-[52px] pt-[9px] xl:hidden"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
        >
          <div className="hud-glow pointer-events-none absolute inset-x-0 top-0 h-[309px]" aria-hidden />
          <div role="dialog" aria-modal="true" aria-label="Navigation" className="relative flex h-full flex-col border border-line bg-card">
            <div className="flex items-center justify-between border-b border-line px-[21px] py-3">
              <h2 className="font-display text-[1.75rem] font-bold leading-[1.1] tracking-hud text-ink">Navigation</h2>
              <button type="button" onClick={closeOverlay} aria-label="Close navigation" className="text-ink">
                <X className="h-6 w-6" strokeWidth={1.8} />
              </button>
            </div>

            <div className="flex items-center justify-between px-[21px] pt-5 pr-6">
              <div className="flex items-baseline gap-1.5">
                <span className="font-display text-[1.625rem] font-bold leading-[31px] tracking-hud text-signal-green">{level}</span>
                <span className="font-display text-base font-bold tracking-[0.075em] text-ink/60">Level</span>
              </div>
              <div className="flex items-baseline gap-1.5">
                <span className="font-display text-[1.625rem] font-bold leading-[31px] tracking-hud text-signal-green">{coins.toLocaleString('en-US')}</span>
                <span className="font-display text-base font-bold tracking-[0.075em] text-ink/60">Coins awarded</span>
              </div>
            </div>

            <ul className="mt-6 space-y-[21px] px-[21px]">
              {navItems.map((item) => (
                <li key={item.href}>
                  <Link to={item.href} onClick={closeOverlay} aria-current={active === item.href ? 'page' : undefined} className="block">
                    <Tab label={item.label} caption={item.caption} active={active === item.href} captionWidth="w-[151px]" />
                  </Link>
                </li>
              ))}
            </ul>

            <div className="mt-auto px-[21px] pb-[21px]">
              <SettingsRows />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
