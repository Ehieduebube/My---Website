import { Link, useLocation } from 'react-router-dom'

import { HexMark } from '@/components/hud/HexMark'
import { navItems } from '@/components/navigation/navItems'
import { cn } from '@/lib/utils'

export function useActiveTab() {
  const { pathname } = useLocation()
  return navItems.find((item) => (item.href === '/' ? pathname === '/' : pathname.startsWith(item.href)))?.href
}

/**
 * One tab: a 23px label bar (the accent at 70% when active, grey when not) with two hexagons cut
 * out of its end, over a 36px caption box with a 2px bar down its left side.
 */
export function Tab({
  label,
  caption,
  active,
  className,
  captionWidth,
}: {
  label: string
  caption: string
  active: boolean
  className?: string
  /** Fixed width for the caption box (the phone menu stretches the bar but not the caption). */
  captionWidth?: string
}) {
  return (
    <div className={cn('flex flex-col', className)}>
      <div className="relative">
        <span aria-hidden className={cn('absolute inset-y-0 left-0 w-[2px]', active ? 'bg-red' : 'bg-line')} />
        <div className={cn('flex h-[23px] items-center justify-between overflow-hidden pl-[10px]', active ? 'bg-red/70' : 'bg-line/70')}>
          <span className="font-display text-[1.125rem] font-bold leading-[22px] tracking-hud text-white">{label}</span>
          <HexMark className="text-black/60" />
        </div>
        <div className={cn('flex h-[36px] items-start pl-[10px] pt-[8px]', captionWidth, active ? 'bg-red/10' : 'bg-line/10')}>
          <span className="max-w-[102px] text-[0.5625rem] leading-[0.6875rem] tracking-[0.05em] text-ink/50">{caption}</span>
        </div>
      </div>
    </div>
  )
}

/** The five tabs along the bottom of the desktop screen. */
export function BottomNav() {
  const active = useActiveTab()

  return (
    <nav
      aria-label="Primary"
      className="absolute bottom-[56px] left-1/2 z-20 hidden -translate-x-1/2 xl:block"
    >
      <ul className="flex gap-[15px]">
        {navItems.map((item) => (
          <li key={item.href} className="w-[151px]">
            <Link to={item.href} aria-current={active === item.href ? 'page' : undefined} className="block">
              <Tab label={item.label} caption={item.caption} active={active === item.href} />
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  )
}
