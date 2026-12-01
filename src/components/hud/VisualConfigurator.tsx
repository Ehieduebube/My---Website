import { useEffect, useRef } from 'react'
import type { KeyboardEvent, PointerEvent, ReactNode } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { CircleAlert } from 'lucide-react'

import { HudButton } from '@/components/hud/HudButton'
import { useHud } from '@/hooks/useHud'
import { HUD_SIZE, TEXT_SIZE, accentContrast, useTheme } from '@/hooks/useTheme'
import type { Theme } from '@/hooks/useTheme'
import { cn } from '@/lib/utils'

interface HudSliderProps {
  value: number
  min: number
  max: number
  step: number
  label: string
  valueText: string
  onChange: (value: number) => void
  thumb: ReactNode
}

/** A 29px bar with a 38px block handle that can carry text, like the file's sliders. */
function HudSlider({ value, min, max, step, label, valueText, onChange, thumb }: HudSliderProps) {
  const track = useRef<HTMLDivElement>(null)
  const pct = (value - min) / (max - min)

  const setFromPointer = (event: PointerEvent) => {
    const el = track.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    const usable = rect.width - 38
    const ratio = Math.min(1, Math.max(0, (event.clientX - rect.left - 19) / usable))
    const raw = min + ratio * (max - min)
    onChange(Math.min(max, Math.max(min, Math.round(raw / step) * step)))
  }

  const handleKey = (event: KeyboardEvent) => {
    const bigStep = (max - min) / 10
    const delta =
      event.key === 'ArrowRight' || event.key === 'ArrowUp' ? step : event.key === 'ArrowLeft' || event.key === 'ArrowDown' ? -step : event.key === 'PageUp' ? bigStep : event.key === 'PageDown' ? -bigStep : 0
    if (event.key === 'Home') onChange(min)
    else if (event.key === 'End') onChange(max)
    else if (delta) onChange(Math.min(max, Math.max(min, +(value + delta).toFixed(4))))
    else return
    event.preventDefault()
  }

  return (
    <div
      ref={track}
      role="slider"
      tabIndex={0}
      aria-label={label}
      aria-valuemin={min}
      aria-valuemax={max}
      aria-valuenow={value}
      aria-valuetext={valueText}
      onKeyDown={handleKey}
      onPointerDown={(event) => {
        event.currentTarget.setPointerCapture(event.pointerId)
        setFromPointer(event)
      }}
      onPointerMove={(event) => event.buttons === 1 && setFromPointer(event)}
      className="relative h-[29px] cursor-pointer touch-none select-none border border-line bg-card"
    >
      <div className="absolute inset-y-0 left-0 bg-red/50" style={{ width: `calc(${pct} * (100% - 38px) + 19px)` }} />
      <div
        className="absolute inset-y-[-1px] flex w-[38px] items-center justify-center bg-red font-display text-[1.125rem] font-bold leading-none tracking-hud"
        style={{ left: `calc(${pct} * (100% - 38px))` }}
      >
        {thumb}
      </div>
    </div>
  )
}

const THEMES: { value: Theme; label: string }[] = [
  { value: 'dark', label: 'Black' },
  { value: 'light', label: 'White' },
]

/**
 * The design's "Visual configurator". HUD hue recolours the whole interface and reports how well
 * black and white text read on the new colour. Changes preview live; "Write to disk" keeps them
 * and "Discard" puts back what was set when the dialog opened.
 */
export function VisualConfigurator() {
  const { overlay, closeOverlay } = useHud()
  const { theme, setTheme, hue, setHue, hudSize, setHudSize, textSize, setTextSize } = useTheme()
  const open = overlay === 'settings'
  const snapshot = useRef({ theme, hue, hudSize, textSize })
  const firstControl = useRef<HTMLButtonElement>(null)
  const contrast = accentContrast(hue, theme)

  const discard = () => {
    setTheme(snapshot.current.theme)
    setHue(snapshot.current.hue)
    setHudSize(snapshot.current.hudSize)
    setTextSize(snapshot.current.textSize)
    closeOverlay()
  }

  useEffect(() => {
    if (!open) return
    snapshot.current = { theme, hue, hudSize, textSize }
    firstControl.current?.focus()
    // Only the moment of opening matters: later changes are the visitor's edits.
    // oxlint-disable-next-line react-hooks/exhaustive-deps
  }, [open])

  useEffect(() => {
    if (!open) return
    const handleKeyDown = (event: globalThis.KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault()
        setTheme(snapshot.current.theme)
        setHue(snapshot.current.hue)
        setHudSize(snapshot.current.hudSize)
        setTextSize(snapshot.current.textSize)
        closeOverlay()
      } else if (event.key === 'Enter' && !(event.target instanceof HTMLButtonElement)) {
        event.preventDefault()
        closeOverlay()
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [open, closeOverlay, setTheme, setHue, setHudSize, setTextSize])

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[75] flex items-start justify-center overflow-y-auto px-4 py-8 xl:items-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
        >
          <div className="absolute inset-0 bg-black/55 backdrop-blur-[3px]" aria-hidden onClick={discard} />

          <div role="dialog" aria-modal="true" aria-labelledby="visual-configurator-title" className="relative w-full max-w-[469px]">
            <h2 id="visual-configurator-title" className="font-display text-[1.125rem] font-bold leading-[22px] tracking-hud text-white">
              Visual configurator
            </h2>
            <p className="mt-[5px] text-base leading-4 tracking-[0.075em] text-white/75">Apply what works best for you</p>

            <div className="hud-notch relative mt-[29px] border border-ink/[0.13] bg-red/[0.09] px-8 pb-8 pt-[30px] backdrop-blur-sm">
              <div className="bg-[rgb(var(--color-card)/0.65)] absolute inset-0 -z-10" aria-hidden />

              <section>
                <div className="flex items-baseline justify-between gap-3">
                  <h3 className="font-display text-[1.125rem] font-bold leading-[22px] tracking-hud text-red">HUD hue</h3>
                  <p className="font-accent text-sm leading-[17px] tracking-[0.075em] text-ink">
                    Black: {contrast.black.toFixed(1)} <span className="ml-2">White: {contrast.white.toFixed(1)}</span>
                  </p>
                </div>
                <div className="mt-[10px]">
                  <HudSlider
                    label="HUD hue"
                    value={hue}
                    min={0}
                    max={360}
                    step={1}
                    valueText={`${hue} degrees`}
                    onChange={setHue}
                    thumb={
                      <>
                        <span className="text-white">A</span>
                        <span className="text-[rgb(0_0_0)]">B</span>
                      </>
                    }
                  />
                </div>
              </section>

              <section className="mt-[47px]">
                <h3 className="font-display text-[1.125rem] font-bold leading-[22px] tracking-hud text-red">HUD size</h3>
                <div className="mt-[10px]">
                  <HudSlider
                    label="HUD size"
                    value={hudSize}
                    min={HUD_SIZE.min}
                    max={HUD_SIZE.max}
                    step={0.05}
                    valueText={`${Math.round(hudSize * 100)} percent`}
                    onChange={setHudSize}
                    thumb={<span className="h-[15px] w-[22px] border border-black/25" />}
                  />
                </div>
              </section>

              <section className="mt-[47px]">
                <div className="flex items-baseline justify-between gap-3">
                  <h3 className="font-display text-[1.125rem] font-bold leading-[22px] tracking-hud text-red">Text scale</h3>
                  <p className="font-accent text-sm leading-[17px] tracking-[0.075em] text-ink-faint">
                    Largest: {TEXT_SIZE.max}px <span className="ml-2">Smallest: {TEXT_SIZE.min}px</span>
                  </p>
                </div>
                <div className="mt-[10px]">
                  <HudSlider
                    label="Text scale"
                    value={textSize}
                    min={TEXT_SIZE.min}
                    max={TEXT_SIZE.max}
                    step={1}
                    valueText={`${textSize} pixels`}
                    onChange={setTextSize}
                    thumb={<span className="text-[1.375rem] text-white">Hi!</span>}
                  />
                </div>
              </section>

              <section className="mt-[47px]">
                <h3 className="font-display text-[1.125rem] font-bold leading-[22px] tracking-hud text-red">Ground</h3>
                <div className="mt-[10px] grid grid-cols-2 border border-line bg-card" role="radiogroup" aria-label="Ground">
                  {THEMES.map((option, index) => {
                    const active = theme === option.value
                    return (
                      <button
                        key={option.value}
                        ref={index === 0 ? firstControl : undefined}
                        type="button"
                        role="radio"
                        aria-checked={active}
                        onClick={() => setTheme(option.value)}
                        className={cn(
                          'h-[29px] font-display text-[1.125rem] font-bold leading-none tracking-hud transition-colors duration-150',
                          active ? 'bg-red text-accent-ink' : 'text-red hover:bg-red/15',
                        )}
                      >
                        {option.label}
                      </button>
                    )
                  })}
                </div>
              </section>

              <div className="mt-[34px] flex gap-3.5 border-t border-red pt-[13px]">
                <CircleAlert className="mt-0.5 h-6 w-6 shrink-0 text-red" strokeWidth={1.6} />
                <p className="text-base leading-4 tracking-[0.075em] text-red">
                  The configuration data is stored in your browser. If you login from a different browser or machine, your settings
                  will not apply.
                </p>
              </div>
            </div>

            <div className="mt-[16px] grid grid-cols-2 gap-[15px]">
              <HudButton variant="solid" className="w-full" onClick={closeOverlay}>
                Write to disk [enter]
              </HudButton>
              <HudButton variant="quiet" className="w-full" onClick={discard}>
                Discard [esc]
              </HudButton>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
