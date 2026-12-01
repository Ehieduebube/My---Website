import { useEffect } from 'react'
import { motion } from 'framer-motion'

import { sfx } from '@/lib/sound'

interface IntroProps {
  onEnter: () => void
}

/**
 * The design's opening screen: a giant red "HI!" beside a welcome note and an ENTER THE SYSTEM
 * button. Shown once per visit on the home page; Enter or a click opens the HUD.
 */
export function Intro({ onEnter }: IntroProps) {
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Enter') onEnter()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onEnter])

  return (
    <motion.div
      className="fixed inset-0 z-[90] overflow-y-auto bg-base"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.04 }}
      transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
    >
      <div aria-hidden className="hud-glow pointer-events-none fixed right-0 top-0 h-[309px] w-[583px] max-w-full" />

      <div className="relative mx-auto flex min-h-full max-w-[1300px] flex-col items-center justify-center gap-6 px-8 py-10 lg:flex-row lg:gap-[5.5vw]">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          aria-hidden
          className="shrink-0 select-none font-display font-extrabold leading-[0.8] tracking-[-0.06em] text-red [font-size:min(38vw,300px)] lg:[font-size:min(49.8vh,26vw)]"
        >
          Hi!
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-[734px] text-ink"
        >
          <h1 className="font-sans text-[1.625rem] font-normal leading-[25px] tracking-[0.075em] text-ink">Welcome to my personal website.</h1>
          <p className="mt-10 text-[1.25rem] leading-[26px] tracking-[0.075em]">
            I have created this website to feel like a game/sci-fi interface. All text inside tries to reflect this.
          </p>
          <p className="mt-[26px] text-[1.25rem] leading-[26px] tracking-[0.075em]">
            You will find 'achievements' or 'quests' that show the progress in my professional life and are related to what I am working
            on.
          </p>
          <button
            type="button"
            autoFocus
            onClick={() => {
              sfx.open()
              onEnter()
            }}
            className="mt-[45px] flex h-[55px] w-[266px] max-w-full items-center justify-center border border-red font-display text-[1.375rem] font-bold leading-[26px] tracking-[0.075em] text-red transition-colors duration-150 hover:bg-red hover:text-accent-ink"
          >
            Enter the system
          </button>
        </motion.div>
      </div>
    </motion.div>
  )
}
