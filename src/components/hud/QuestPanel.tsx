import { Check, Settings, X } from 'lucide-react'
import { Link } from 'react-router-dom'

import { HexMark } from '@/components/hud/HexMark'
import { artwork } from '@/data/artwork'
import { featuredProjects, projects } from '@/data/projects'
import { useHud } from '@/hooks/useHud'
import { useTheme } from '@/hooks/useTheme'
import { sfx } from '@/lib/sound'
import { cn } from '@/lib/utils'

function ToggleRow({ label, on, onToggle }: { label: string; on: boolean; onToggle: () => void }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={on}
      onClick={() => {
        sfx.toggle(!on)
        onToggle()
      }}
      className="group flex w-full items-center justify-between gap-2 text-left"
    >
      <span className={cn('pl-[7px] font-display text-[1.125rem] font-bold leading-[22px] tracking-hud text-red transition-opacity', !on && 'opacity-50')}>
        {label}
      </span>
      <span
        className={cn(
          'flex h-[33px] w-[33px] shrink-0 items-center justify-center border transition-colors group-hover:bg-red/10',
          on ? 'border-red text-red' : 'border-ink/15 text-red opacity-50',
        )}
      >
        {on ? <Check className="h-[17px] w-[17px]" strokeWidth={1.8} /> : <X className="h-[15px] w-[15px]" strokeWidth={1.8} />}
      </span>
    </button>
  )
}

/**
 * Sound effects, music and visual settings: three rows from the foot of the right column.
 * "Sound effects" is a check box, "music" an x, "visual settings" opens the configurator.
 */
export function SettingsRows({ className }: { className?: string }) {
  const { effects, music, toggleEffects, toggleMusic, openOverlay } = useHud()
  const { theme, toggleTheme } = useTheme()

  return (
    <div className={cn('space-y-[5px]', className)}>
      <ToggleRow label="Sound effects" on={effects} onToggle={toggleEffects} />
      <ToggleRow label="Music" on={music} onToggle={toggleMusic} />
      <ToggleRow label="Dark mode" on={theme === 'dark'} onToggle={toggleTheme} />
      <button
        type="button"
        onClick={() => openOverlay('settings')}
        className="flex h-[33px] w-full items-center justify-between border border-ink/15 pl-[7px] pr-[5px] text-left transition-colors hover:border-red hover:bg-red/10"
      >
        <span className="font-display text-[1.125rem] font-bold leading-[22px] tracking-hud text-red">Visual settings</span>
        <Settings className="h-5 w-5 text-red" strokeWidth={1.6} />
      </button>
    </div>
  )
}

/** The right column: the project in focus as an "active quest", with the settings rows below it. */
export function QuestPanel() {
  const quest = featuredProjects[0] ?? projects[0]

  return (
    <div className="flex h-full flex-col justify-between overflow-y-auto no-scrollbar">
      {quest && (
        <div className="border-l-2 border-red pb-1">
          <div className="flex h-[23px] items-center justify-between overflow-hidden bg-red/70 pl-2.5">
            <span className="font-display text-[1.125rem] font-bold leading-[22px] tracking-hud text-white">Active quest</span>
            <HexMark className="text-black/60" />
          </div>
          <p className="bg-red/10 px-2.5 py-[8px] text-sm leading-[14px] tracking-normal text-ink-faint">
            {quest.category.slice(0, 2).join(' / ')}
          </p>

          <div className="px-2.5">
            <div className="mt-[15px]">
              <p className="hud-label">Quest name</p>
              <Link to={`/projects/${quest.slug}`} className="hud-value mt-1 block transition-colors hover:text-ink">
                {quest.title.split(' - ')[0]}
              </Link>
            </div>

            <div className="mt-[23px]">
              <p className="hud-label">Goal</p>
              <p className="hud-desc mt-[4px] line-clamp-5 leading-[14px]">{quest.summary}</p>
            </div>

            <div className="mt-[23px]">
              <p className="hud-label">Rewards</p>
              <ul className="mt-[12px] flex gap-2">
                {[
                  { ...artwork.rewards[0], count: quest.keyFeatures.length, title: 'Key features' },
                  { ...artwork.rewards[1], count: quest.technologies.length, title: 'Technologies' },
                ].map((reward) => (
                  <li key={reward.title} className="w-10 text-center" title={`${reward.count} ${reward.title.toLowerCase()}`}>
                    <img src={reward.src} alt={reward.title} className="h-10 w-10 rounded-[3px] object-cover" />
                    <span className="mt-[6px] block text-sm leading-[14px] tracking-[0.075em] text-ink-faint">+{reward.count}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      )}

      <SettingsRows className="hud-hide-short mt-8 pr-0" />
    </div>
  )
}
