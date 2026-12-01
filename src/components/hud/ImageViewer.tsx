import { useEffect } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ChevronLeft, ChevronRight } from 'lucide-react'

import { HudButton } from '@/components/hud/HudButton'
import { projects } from '@/data/projects'
import { useHud } from '@/hooks/useHud'
import { galleryOf, shortTitle } from '@/lib/gallery'
import { sfx } from '@/lib/sound'

/**
 * The full-screen image viewer: "previewing images from", the project name in the accent,
 * the image in a framed box with arrows either side, then view live / n of n / close.
 */
export function ImageViewer() {
  const { viewer, closeViewer, setViewerIndex } = useHud()
  const project = viewer ? projects.find((p) => p.slug === viewer.slug) : undefined
  const images = project ? galleryOf(project) : []
  const index = viewer ? Math.min(viewer.index, Math.max(0, images.length - 1)) : 0
  const open = Boolean(viewer && project && images.length > 0)

  const go = (delta: number) => {
    if (images.length < 2) return
    sfx.click()
    setViewerIndex((index + delta + images.length) % images.length)
  }

  useEffect(() => {
    if (!open) return
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') closeViewer()
      else if (event.key === 'ArrowRight') go(1)
      else if (event.key === 'ArrowLeft') go(-1)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
    // go changes with index, so re-subscribe when it does
    // oxlint-disable-next-line react-hooks/exhaustive-deps
  }, [open, index, images.length, closeViewer])

  return (
    <AnimatePresence>
      {open && project && (
        <motion.div
          className="fixed inset-0 z-[80] flex flex-col items-center overflow-y-auto bg-base/85 px-4 pb-6 pt-8 backdrop-blur-[2px] md:px-10 xl:pt-[84px]"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          role="dialog"
          aria-modal="true"
          aria-label={`Images from ${shortTitle(project)}`}
        >
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-base via-transparent to-base" aria-hidden />

          <p className="relative text-sm leading-[14px] tracking-hud text-ink">Previewing images from</p>
          <h2 className="relative mt-[8px] text-center font-display text-[2.625rem] font-bold leading-[50px] tracking-[0.075em] text-red">
            {shortTitle(project)}
          </h2>

          <div className="relative mt-[28px] flex w-full max-w-[1240px] items-center">
            {images.length > 1 && (
              <button
                type="button"
                onClick={() => go(-1)}
                aria-label="Previous image"
                className="absolute -left-1 top-1/2 z-10 -translate-y-1/2 text-ink/80 transition-colors hover:text-red xl:-left-[64px]"
              >
                <ChevronLeft className="h-10 w-10 md:h-14 md:w-14" strokeWidth={1} />
              </button>
            )}
            <div className="hud-card relative flex aspect-[1240/777] max-h-[calc(100dvh-340px)] min-h-[200px] w-full items-center justify-center p-[6px]">
              <AnimatePresence mode="wait">
                <motion.img
                  key={images[index]}
                  src={images[index]}
                  alt={`${shortTitle(project)} preview ${index + 1}`}
                  initial={{ opacity: 0, scale: 0.985 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.2 }}
                  className="h-full w-full object-contain"
                />
              </AnimatePresence>
            </div>
            {images.length > 1 && (
              <button
                type="button"
                onClick={() => go(1)}
                aria-label="Next image"
                className="absolute -right-1 top-1/2 z-10 -translate-y-1/2 text-ink/80 transition-colors hover:text-red xl:-right-[64px]"
              >
                <ChevronRight className="h-10 w-10 md:h-14 md:w-14" strokeWidth={1} />
              </button>
            )}
          </div>

          <div className="relative mt-[33px] grid w-full max-w-[1240px] grid-cols-[1fr_auto_1fr] items-center gap-4">
            {project.liveUrl ? (
              <HudButton href={project.liveUrl} target="_blank" rel="noreferrer" variant="solid" className="w-full max-w-[227px] max-md:px-2 max-md:text-base">
                View project live
              </HudButton>
            ) : (
              <span />
            )}
            <p className="font-display text-sm font-bold leading-[17px] tracking-hud text-ink">
              {index + 1} of {images.length}
            </p>
            <HudButton variant="quiet" className="w-full max-w-[227px] justify-self-end max-md:px-2 max-md:text-base" onClick={closeViewer}>
              Close [esc]
            </HudButton>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
