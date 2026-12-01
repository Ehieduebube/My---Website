import { useLayoutEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { ImageIcon } from 'lucide-react'

import { HudButton } from '@/components/hud/HudButton'
import { ScreenTitle } from '@/components/hud/ScreenTitle'
import { logs } from '@/data/logs'
import type { LogCard } from '@/data/logs'
import { useHud } from '@/hooks/useHud'
import { useSeo } from '@/lib/seo'
import { sfx } from '@/lib/sound'

/** One of the four boxes under a log entry: a notched card with a title and four lines, expandable. */
function LogBox({ card }: { card: LogCard }) {
  const [open, setOpen] = useState(false)
  const [overflowing, setOverflowing] = useState(false)
  const text = useRef<HTMLParagraphElement>(null)

  useLayoutEffect(() => {
    const el = text.current
    if (el && !open) setOverflowing(el.scrollHeight > el.clientHeight + 1)
  }, [card.text, open])

  return (
    <div className="hud-card hud-notch relative px-[18px] pb-[14px] pt-[12px]">
      <h3 className="font-display text-[1.125rem] font-bold leading-[22px] tracking-hud text-red">{card.title}</h3>
      <p ref={text} className={`hud-desc mt-[4px] text-pretty leading-[14px] ${open ? '' : 'line-clamp-4'}`}>
        {card.text}
      </p>
      {(overflowing || open) && (
        <button
          type="button"
          onClick={() => {
            sfx.click()
            setOpen((value) => !value)
          }}
          className="mt-[10px] text-sm leading-[14px] tracking-normal text-red transition-colors hover:text-ink"
        >
          {open ? '- collapse' : '+ expand'}
        </button>
      )}
    </div>
  )
}

/** "Logs": the data log dump. The newest entry is open; the rest are listed below and swap in when chosen. */
export function Logs() {
  const [currentId, setCurrentId] = useState(logs[0]?.id)
  const { openViewer } = useHud()

  useSeo({
    title: 'Logs',
    description: 'Case studies and work history, written up as log entries.',
  })

  const current = logs.find((entry) => entry.id === currentId) ?? logs[0]
  if (!current) return <ScreenTitle>No logs recorded</ScreenTitle>
  const older = logs.filter((entry) => entry.id !== current.id)

  return (
    <div className="pb-24">
      <ScreenTitle>Data log dump initialized.</ScreenTitle>

      <motion.div
        key={current.id}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
        className="mx-auto mt-[34px] max-w-[953px] px-4 md:px-8 xl:px-0"
      >
        <div className="flex flex-col gap-0.5 bg-red px-1 py-[1px] text-accent-ink md:flex-row md:items-center md:justify-between md:gap-6">
          <h2 className="font-display text-[1.125rem] font-bold leading-[22px] tracking-hud">Log entry: {current.title}</h2>
          <span className="font-accent text-sm leading-[17px] tracking-hud">Date: {current.date}</span>
        </div>

        <div className="mt-[6px] space-y-[5px] text-base leading-4 tracking-[0.075em]">
          {current.meta.map(([label, value]) => (
            <p key={label}>
              <span className="text-ink">{label}: </span>
              <span className="text-ink-faint">{value}</span>
            </p>
          ))}
        </div>

        <div className="mt-[23px] grid grid-cols-1 gap-[15px] md:grid-cols-2">
          {current.cards.map((card) => (
            <LogBox key={card.title} card={card} />
          ))}
        </div>

        {(current.images.length > 0 || current.slug) && (
          <div className="mt-[17px] flex flex-wrap justify-center gap-3">
            {current.images.length > 0 && current.slug && (
              <HudButton
                variant="outline"
                className="h-[33px] w-[246px] justify-between px-[6px]"
                icon={<ImageIcon className="h-6 w-6" strokeWidth={1.4} />}
                onClick={() => openViewer(current.slug!, 0)}
              >
                Preview visual records
              </HudButton>
            )}
            {current.slug && (
              <HudButton to={`/projects/${current.slug}`} variant="quiet" className="h-[33px]">
                Open project file
              </HudButton>
            )}
          </div>
        )}

        {older.length > 0 && (
          <section className="mt-[48px]" aria-label="Older logs">
            <h2 className="font-sans text-[1.125rem] font-normal leading-[17px] tracking-hud text-ink">Older logs:</h2>
            <ul className="mt-[7px] space-y-[6px]">
              {older.map((entry) => (
                <li key={entry.id}>
                  <button
                    type="button"
                    onClick={() => {
                      sfx.click()
                      setCurrentId(entry.id)
                    }}
                    className="flex w-full flex-col gap-0 border border-red/70 px-1 py-[1px] text-left transition-colors hover:bg-red/10 md:h-[23px] md:flex-row md:items-center md:justify-between md:gap-6 md:py-0"
                  >
                    <span className="font-display text-[1.125rem] font-bold leading-[22px] tracking-hud text-red">Log entry: {entry.title}</span>
                    <span className="font-accent text-sm leading-[17px] tracking-hud text-red">Date: {entry.date}</span>
                  </button>
                </li>
              ))}
            </ul>
          </section>
        )}
      </motion.div>
    </div>
  )
}
