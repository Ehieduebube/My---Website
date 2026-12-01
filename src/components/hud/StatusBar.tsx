import { useEffect, useState } from 'react'
import { Moon, Settings, Sun } from 'lucide-react'

import { useHud } from '@/hooks/useHud'
import { useTheme } from '@/hooks/useTheme'
import { projects } from '@/data/projects'

function clock(date: Date, utc: boolean) {
  return date.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit', hour12: false, timeZone: utc ? 'UTC' : undefined })
}

/** "Level is set by the developer": here it is the number of projects shipped. */
export const level = projects.length

function Counter({ value, label }: { value: string; label: string }) {
  return (
    <div className="flex items-baseline gap-1.5">
      <span className="font-display text-[1.625rem] font-bold leading-[31px] tracking-hud text-signal-green">{value}</span>
      <span className="font-display text-base font-bold leading-[19px] tracking-[0.075em] text-ink/60">{label}</span>
    </div>
  )
}

/** The top readout: level, coins, credits, the two clocks and a dark/light switch. */
export function StatusBar() {
  const { coins, openOverlay } = useHud()
  const { theme, toggleTheme } = useTheme()
  const [now, setNow] = useState(() => new Date())

  useEffect(() => {
    const timer = window.setInterval(() => setNow(new Date()), 15_000)
    return () => window.clearInterval(timer)
  }, [])

  return (
    <header className="hidden px-6 pt-6 md:flex md:items-start md:justify-between xl:absolute xl:inset-x-0 xl:top-0 xl:z-20 xl:h-[92px] xl:pb-0 xl:pl-[clamp(24px,4.06vw,78px)] xl:pr-[clamp(24px,3.96vw,76px)] xl:pt-[27px]">
      <div className="flex items-center gap-[46px] max-xl:gap-5">
        <Counter value={String(level)} label="Level" />
        <Counter value={coins.toLocaleString('en-US')} label="Coins awarded" />
      </div>

      <div className="flex items-start gap-[27px] pt-[1px] text-sm max-xl:gap-5">
        <p className="pt-[8px] leading-[14px] text-ink/50">
          Server time: <span className="text-ink">{clock(now, true)}</span>
        </p>
        <p className="pt-[8px] leading-[14px] text-ink/50">
          Local time: <span className="text-ink">{clock(now, false)}</span>
        </p>
        <button
          type="button"
          onClick={toggleTheme}
          aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
          title={theme === 'dark' ? 'Light mode' : 'Dark mode'}
          className="-mt-[3px] flex h-[33px] w-[33px] items-center justify-center border border-red text-red transition-colors hover:bg-red hover:text-accent-ink"
        >
          {theme === 'dark' ? <Sun className="h-4 w-4" strokeWidth={1.6} /> : <Moon className="h-4 w-4" strokeWidth={1.6} />}
        </button>
        <button
          type="button"
          onClick={() => openOverlay('settings')}
          aria-label="Open visual settings"
          title="Visual settings"
          className="-mt-[3px] flex h-[33px] w-[33px] items-center justify-center border border-red text-red transition-colors hover:bg-red hover:text-accent-ink"
        >
          <Settings className="h-4 w-4" strokeWidth={1.6} />
        </button>
      </div>
    </header>
  )
}
