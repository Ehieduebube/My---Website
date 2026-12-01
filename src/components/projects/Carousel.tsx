import { useCallback, useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { ChevronLeft, ChevronRight } from 'lucide-react'

import { ProjectCard } from '@/components/projects/ProjectCard'
import { sfx } from '@/lib/sound'
import type { Project } from '@/types/project'

/** Distance of a side slide from the centre, and how far it is turned away (the file shows about 65 degrees). */
const SIDE_OFFSET = 375
const SIDE_TURN = 52

/**
 * The "archive" carousel: one card face-on in the middle, its neighbours turned away in 3D on
 * either side, arrows and a "1/9" counter. Arrow keys, swipes and clicking a side card all move it.
 */
export function Carousel({ projects }: { projects: Project[] }) {
  const [active, setActive] = useState(0)
  const navigate = useNavigate()
  const total = projects.length
  const dragged = useRef(false)

  const step = useCallback(
    (delta: number) => {
      if (total < 2) return
      sfx.click()
      setActive((current) => (current + delta + total) % total)
    },
    [total],
  )

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.target instanceof HTMLInputElement || event.target instanceof HTMLTextAreaElement) return
      if (event.key === 'ArrowRight') step(1)
      else if (event.key === 'ArrowLeft') step(-1)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [step])

  useEffect(() => setActive((current) => Math.min(current, Math.max(0, total - 1))), [total])

  const offsetOf = (index: number) => {
    let d = index - active
    if (d > total / 2) d -= total
    if (d < -total / 2) d += total
    return d
  }

  return (
    <div className="relative mx-auto w-full max-w-[1100px]">
      <div className="relative mx-auto [perspective:1500px]">
        {/* in-flow copy of the active card keeps the stage as tall as the card plus its caption */}
        <div className="invisible mx-auto w-[min(410px,100%)]" aria-hidden>
          {projects[active] && <ProjectCard project={projects[active]} />}
        </div>

        {projects.map((project, index) => {
          const d = offsetOf(index)
          const visible = Math.abs(d) <= 1
          const side = d !== 0
          return (
            <motion.div
              key={project.id}
              className="absolute inset-x-0 top-0 mx-auto w-[min(410px,100%)] [transform-style:preserve-3d]"
              initial={false}
              animate={{
                x: d * SIDE_OFFSET,
                rotateY: side ? Math.sign(d) * SIDE_TURN : 0,
                scale: side ? 0.94 : 1,
                opacity: !visible ? 0 : side ? 0.72 : 1,
              }}
              transition={{ type: 'spring', stiffness: 150, damping: 22, mass: 0.9 }}
              style={{ zIndex: 10 - Math.abs(d), pointerEvents: visible ? 'auto' : 'none', transformOrigin: 'center center' }}
              aria-hidden={!visible || undefined}
              {...(d === 0 && total > 1
                ? {
                    drag: 'x' as const,
                    dragConstraints: { left: 0, right: 0 },
                    dragElastic: 0.25,
                    onDragStart: () => {
                      dragged.current = true
                    },
                    onDragEnd: (_: unknown, info: { offset: { x: number } }) => {
                      if (info.offset.x < -60) step(1)
                      else if (info.offset.x > 60) step(-1)
                      window.setTimeout(() => (dragged.current = false), 0)
                    },
                  }
                : {})}
            >
              <div
                onClickCapture={(event) => {
                  if (dragged.current) {
                    event.stopPropagation()
                    event.preventDefault()
                  }
                }}
              >
                <ProjectCard project={project} onSelect={side ? () => step(d) : () => navigate(`/projects/${project.slug}`)} />
              </div>
            </motion.div>
          )
        })}

        {total > 1 && (
          <>
            <button
              type="button"
              onClick={() => step(-1)}
              aria-label="Previous project"
              className="absolute left-0 top-[287px] z-20 hidden -translate-y-1/2 text-ink/75 transition-colors hover:text-red md:left-[calc(50%-262px)] md:block"
            >
              <ChevronLeft className="h-10 w-10" strokeWidth={1} />
            </button>
            <button
              type="button"
              onClick={() => step(1)}
              aria-label="Next project"
              className="absolute right-0 top-[287px] z-20 hidden -translate-y-1/2 text-ink/75 transition-colors hover:text-red md:right-[calc(50%-262px)] md:block"
            >
              <ChevronRight className="h-10 w-10" strokeWidth={1} />
            </button>
          </>
        )}
      </div>

      <div className="mt-[24px] flex items-center justify-center gap-6">
        <button type="button" onClick={() => step(-1)} aria-label="Previous project" className="text-ink/75 md:hidden">
          <ChevronLeft className="h-8 w-8" strokeWidth={1} />
        </button>
        <p className="text-center text-sm leading-[14px] tracking-normal text-ink" aria-live="polite">
          {active + 1}/{total}
        </p>
        <button type="button" onClick={() => step(1)} aria-label="Next project" className="text-ink/75 md:hidden">
          <ChevronRight className="h-8 w-8" strokeWidth={1} />
        </button>
      </div>
    </div>
  )
}
