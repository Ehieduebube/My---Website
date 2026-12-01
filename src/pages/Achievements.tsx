import { useMemo, useState } from 'react'
import { motion } from 'framer-motion'

import { HudButton } from '@/components/hud/HudButton'
import { ScreenTitle } from '@/components/hud/ScreenTitle'
import { ViewToggle } from '@/components/hud/ViewToggle'
import { achievements, rarityStyle } from '@/data/achievements'
import type { Achievement, AchievementStatus, Rarity } from '@/data/achievements'
import badgeEpic from '@/assets/figma/badge-epic.png'
import badgeLegendary from '@/assets/figma/badge-legendary.png'
import badgeRare from '@/assets/figma/badge-rare.png'
import badgeUncommon from '@/assets/figma/badge-uncommon.png'
import { useHud } from '@/hooks/useHud'
import { useSeo } from '@/lib/seo'
import { sfx } from '@/lib/sound'
import { cn } from '@/lib/utils'

const badges: Record<Rarity, string> = {
  legendary: badgeLegendary,
  epic: badgeEpic,
  rare: badgeRare,
  uncommon: badgeUncommon,
}

/** Title colours from the file: gold, the accent, blue and green. */
const titleColor: Record<Rarity, string> = {
  legendary: 'rgb(232 187 74)',
  epic: 'rgb(var(--color-red))',
  rare: 'rgb(66 157 209)',
  uncommon: 'rgb(83 204 96)',
}

type Filters = Record<AchievementStatus, boolean>

/** A check box from the file: an 18px outlined square with a 12px fill inside when ticked. */
function Check({ checked, label, onChange }: { checked: boolean; label: string; onChange: () => void }) {
  return (
    <button
      type="button"
      role="checkbox"
      aria-checked={checked}
      onClick={() => {
        sfx.toggle(!checked)
        onChange()
      }}
      className="group flex items-center gap-[8px] text-left"
    >
      <span className="flex h-[18px] w-[18px] items-center justify-center border border-red">
        {checked && <span className="h-3 w-3 bg-red" />}
      </span>
      <span className="font-accent text-sm leading-[17px] tracking-hud text-red group-hover:text-ink">{label}</span>
    </button>
  )
}

function Legend({ filters, toggle, className }: { filters: Filters; toggle: (key: AchievementStatus) => void; className?: string }) {
  return (
    <div className={cn('flex gap-x-6 gap-y-[8px] 2xl:flex-col', className)}>
      <Check checked={filters.achieved} label="achieved" onChange={() => toggle('achieved')} />
      <Check checked={filters.progress} label="in progress" onChange={() => toggle('progress')} />
      <Check checked={filters.todo} label="todo" onChange={() => toggle('todo')} />
    </div>
  )
}

/** The progress ring: an 89px open circle in the accent with "13/22" inside and "progress" below. */
function ProgressRing({ done, total }: { done: number; total: number }) {
  const radius = 40
  const circumference = 2 * Math.PI * radius
  const dash = total > 0 ? (done / total) * circumference : 0
  return (
    <div className="hud-card flex h-[166px] w-full flex-col items-center justify-center">
      <div className="relative h-[89px] w-[89px]">
        <svg viewBox="0 0 100 100" className="absolute inset-0 h-full w-full -rotate-90" aria-hidden>
          <circle cx="50" cy="50" r={radius} fill="none" stroke="rgb(var(--color-ink) / 0.08)" strokeWidth="9" />
          <circle
            cx="50"
            cy="50"
            r={radius}
            fill="none"
            stroke="rgb(var(--color-red))"
            strokeWidth="9"
            strokeDasharray={`${dash} ${circumference}`}
          />
        </svg>
        <span className="absolute inset-0 flex items-center justify-center font-display text-[1.375rem] font-bold leading-[26px] text-red">
          {done}/{total}
        </span>
      </div>
      <span className="mt-[11px] font-accent text-xs leading-[15px] text-ink-faint">progress</span>
    </div>
  )
}

/** A wide achievement card: badge and rarity strip on the left, title and text, a date strip along the foot. */
function AchievementCard({ item }: { item: Achievement }) {
  const [open, setOpen] = useState(false)
  const style = rarityStyle[item.rarity]
  const rgb = style.rgb
  const done = item.status === 'achieved'

  return (
    <button
      type="button"
      onClick={() => {
        sfx.click()
        setOpen((value) => !value)
      }}
      aria-expanded={open}
      className={cn('group relative grid min-h-[113px] w-full grid-cols-[113px_1fr] overflow-hidden border text-left transition-colors', !done && 'opacity-50 hover:opacity-90')}
      style={{
        background: `linear-gradient(90deg, rgb(${rgb} / ${item.rarity === 'legendary' ? 0.14 : 0.18}), rgb(${rgb} / 0))`,
        borderColor: item.rarity === 'legendary' && done ? 'rgb(125 255 104 / 0.49)' : 'rgb(var(--color-ink) / var(--rule-alpha))',
      }}
    >
      <div className="relative flex flex-col border-r border-[rgb(29_29_32)]">
        <div className="flex flex-1 items-center justify-center px-[17px] pb-[19px] pt-[8px]">
          <img src={badges[item.rarity]} alt="" aria-hidden className="max-h-[75px] w-[84px] object-contain" />
        </div>
        <span
          className="absolute inset-x-0 bottom-0 flex h-[19px] items-center justify-center text-sm leading-[14px] uppercase tracking-hud text-[rgb(0_0_3)]"
          style={{ background: `rgb(${rgb} / 0.9)` }}
        >
          {style.label}
        </span>
      </div>
      <div className="relative flex flex-col pb-[19px] pl-[21px] pr-4 pt-[20px]">
        <h3 className="font-display text-[1.125rem] font-bold leading-[22px] tracking-hud" style={{ color: titleColor[item.rarity] }}>
          {item.title}
        </h3>
        <p className={cn('hud-desc mt-[4px] leading-[16px]', !open && 'line-clamp-2')}>{item.description}</p>
        <span
          className="absolute inset-x-0 bottom-0 flex h-[19px] items-center pl-[21px] font-accent text-xs leading-3 tracking-hud text-ink"
          style={{ background: `rgb(${rgb} / 0.1)` }}
        >
          {item.note}
        </span>
      </div>
    </button>
  )
}

/** A badge tile for the grid view: 113 x 114 with the rarity strip along the bottom and the name under it. */
function AchievementTile({ item, selected, onSelect }: { item: Achievement; selected: boolean; onSelect: () => void }) {
  const style = rarityStyle[item.rarity]
  const done = item.status === 'achieved'
  return (
    <button
      type="button"
      onClick={onSelect}
      aria-pressed={selected}
      title={`${item.title}: ${item.description}`}
      className={cn('group w-[113px] text-center transition-opacity', !done && 'opacity-40 hover:opacity-90')}
    >
      <span
        className={cn('relative block h-[114px] w-[113px] border transition-colors', selected ? 'border-red' : 'group-hover:border-red/60')}
        style={{
          borderColor: !selected && item.rarity === 'legendary' && done ? 'rgb(232 187 74)' : undefined,
          background: 'rgb(var(--color-card))',
        }}
      >
        <span className="flex h-[95px] items-center justify-center">
          <img src={badges[item.rarity]} alt="" aria-hidden className="max-h-[72px] w-[84px] object-contain" />
        </span>
        <span
          className="absolute inset-x-0 bottom-0 flex h-[19px] items-center justify-center text-sm leading-[14px] uppercase tracking-hud text-[rgb(0_0_3)]"
          style={{ background: `rgb(${style.rgb} / 0.9)` }}
        >
          {style.label}
        </span>
      </span>
      <span className="mt-[9px] line-clamp-2 min-h-[34px] font-display text-sm font-bold leading-[17px] tracking-hud" style={{ color: titleColor[item.rarity] }}>
        {item.title}
      </span>
    </button>
  )
}

/** "Achievements": a list view (with the progress ring beside it) and a grid view of badges with a filter bar. */
export function Achievements() {
  const [view, setView] = useState<'list' | 'grid'>('list')
  const [filters, setFilters] = useState<Filters>({ achieved: true, progress: true, todo: false })
  const [selected, setSelected] = useState<string | null>(null)
  const { openOverlay } = useHud()

  useSeo({
    title: 'Achievements',
    description: 'Milestones reached and skills unlocked, tracked like a game.',
  })

  const toggle = (key: AchievementStatus) => setFilters((current) => ({ ...current, [key]: !current[key] }))
  const done = useMemo(() => achievements.filter((a) => a.status === 'achieved'), [])
  const pending = useMemo(() => achievements.filter((a) => a.status !== 'achieved'), [])
  const shownDone = filters.achieved ? done : []
  const shownPending = pending.filter((a) => filters[a.status])
  const visible = achievements.filter((a) => filters[a.status])
  const focus = achievements.find((a) => a.id === selected)

  return (
    <div className="relative pb-24">
      <ScreenTitle>Achievements</ScreenTitle>
      <ViewToggle
        value={view}
        onChange={setView}
        listLabel="List view"
        gridLabel="Grid view"
        className="absolute right-4 top-3 md:right-6 xl:right-[34px] xl:top-[29px]"
      />

      {view === 'list' ? (
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          className="mx-auto mt-[31px] grid max-w-[1080px] 2xl:-translate-x-[1.7vw] grid-cols-1 gap-x-[18px] gap-y-6 px-4 md:grid-cols-[180px_minmax(0,469px)] md:justify-center md:px-6 xl:px-4 2xl:grid-cols-[180px_469px_130px]"
        >
          <aside className="md:row-span-2 2xl:row-span-1">
            <ProgressRing done={done.length} total={achievements.length} />
            <p className="hud-desc mt-[15px] leading-[14px]">
              I have created a set of achievements for myself and I use this page to track them.
            </p>
            <p className="hud-desc mt-[14px] leading-[14px]">
              If you want to give me a challenge and rate it, please feel free to submit it with the button below!
            </p>
            <HudButton variant="outline" className="mt-[19px] w-full" onClick={() => openOverlay('connect')}>
              Challenge me
            </HudButton>
          </aside>

          <div className="min-w-0">
            <Legend filters={filters} toggle={toggle} className="mb-5 2xl:hidden" />
            {shownDone.length > 0 && (
              <section aria-label="Achieved">
                <h2 className="font-accent text-xs font-normal leading-[15px] tracking-normal text-ink">achieved</h2>
                <ul className="mt-[7px] space-y-[22px]">
                  {shownDone.map((item) => (
                    <li key={item.id}>
                      <AchievementCard item={item} />
                    </li>
                  ))}
                </ul>
              </section>
            )}
            {shownPending.length > 0 && (
              <section aria-label="To be achieved" className={shownDone.length > 0 ? 'mt-[57px]' : ''}>
                <h2 className="font-accent text-xs font-normal leading-[15px] tracking-normal text-ink">to be achieved:</h2>
                <ul className="mt-[14px] space-y-[22px]">
                  {shownPending.map((item) => (
                    <li key={item.id}>
                      <AchievementCard item={item} />
                    </li>
                  ))}
                </ul>
              </section>
            )}
            {shownDone.length === 0 && shownPending.length === 0 && (
              <p className="hud-desc py-10 text-center">Nothing matches the filter.</p>
            )}
          </div>

          <Legend filters={filters} toggle={toggle} className="hidden 2xl:flex" />
        </motion.div>
      ) : (
        <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="mx-auto mt-[35px] max-w-[1276px] px-4 md:px-6 xl:px-8">
          <div className="flex flex-wrap items-center gap-x-[26px] gap-y-2 border-t border-red bg-red/10 px-0 py-[8px] pl-0">
            <span className="font-accent text-sm leading-[17px] tracking-hud text-ink-faint">Filter:</span>
            <Check checked={filters.achieved} label="achieved" onChange={() => toggle('achieved')} />
            <Check checked={filters.progress} label="in progress" onChange={() => toggle('progress')} />
            <Check checked={filters.todo} label="todo" onChange={() => toggle('todo')} />
          </div>

          <ul className="mt-[61px] grid grid-cols-[repeat(auto-fill,113px)] justify-center gap-x-[16px] gap-y-[39px] md:justify-start">
            {visible.map((item) => (
              <li key={item.id}>
                <AchievementTile
                  item={item}
                  selected={selected === item.id}
                  onSelect={() => {
                    sfx.click()
                    setSelected((current) => (current === item.id ? null : item.id))
                  }}
                />
              </li>
            ))}
          </ul>

          {focus && (
            <div className="hud-card mt-8 p-4">
              <p className="font-display text-[1.125rem] font-bold leading-[22px] tracking-hud" style={{ color: titleColor[focus.rarity] }}>
                {focus.title}
              </p>
              <p className="hud-desc mt-1 leading-[16px]">{focus.description}</p>
              <p className="mt-2 font-accent text-xs tracking-hud text-ink">{focus.note}</p>
            </div>
          )}
        </motion.div>
      )}
    </div>
  )
}
