import type { KeyboardEvent, MouseEvent } from 'react'
import { useNavigate } from 'react-router-dom'

import { ProjectImagePlaceholder } from '@/components/projects/ProjectImagePlaceholder'
import { shortTitle } from '@/lib/gallery'
import { sfx } from '@/lib/sound'
import type { Project } from '@/types/project'

interface ProjectCardProps {
  project: Project
  /** Called instead of opening the project, e.g. when a side slide of the carousel is clicked. */
  onSelect?: () => void
}

/**
 * The "creations" card from the design: a 410 x 502 black box with red corner brackets, a blurred
 * glow of the screenshot behind it, a "published" label top left and a VIEW LIVE button bottom right;
 * below it the title on a dotted leader, the type, a short blurb and the red bar with its ticks.
 */
export function ProjectCard({ project, onSelect }: ProjectCardProps) {
  const navigate = useNavigate()
  const open = () => {
    sfx.click()
    if (onSelect) onSelect()
    else navigate(`/projects/${project.slug}`)
  }
  const onKey = (event: KeyboardEvent) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault()
      open()
    }
  }
  const stop = (event: MouseEvent) => event.stopPropagation()

  return (
    <article
      role="link"
      tabIndex={0}
      aria-label={`Open ${shortTitle(project)}`}
      onClick={open}
      onKeyDown={onKey}
      className="group w-full cursor-pointer text-left outline-offset-4"
    >
      <div className="hud-card hud-corners hud-corners-lg relative aspect-[410/502] w-full overflow-hidden bg-card transition-colors duration-200 group-hover:border-red/40">
        {project.image && (
          <img
            src={project.image}
            alt=""
            aria-hidden
            draggable={false}
            className="pointer-events-none absolute inset-[17px] h-[calc(100%-34px)] w-[calc(100%-34px)] object-cover opacity-20 blur-[26px]"
          />
        )}

        <p className="relative z-10 px-[17px] pt-[13px] text-sm leading-[14px] tracking-hud text-ink">Published {project.year}</p>

        <div className="absolute inset-x-[17px] top-1/2 z-10 aspect-[373/261] -translate-y-1/2 overflow-hidden">
          {project.image ? (
            <img
              src={project.image}
              alt={`Screenshot of ${project.title}`}
              loading="lazy"
              draggable={false}
              className="h-full w-full object-cover object-left-top"
            />
          ) : (
            <ProjectImagePlaceholder title={project.title} />
          )}
        </div>

        <div className="absolute bottom-[17px] right-[17px] z-10">
          {project.liveUrl ? (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noreferrer"
              onClick={stop}
              className="flex h-[33px] w-[88px] items-center justify-center border border-red bg-card/70 text-sm leading-[14px] tracking-hud text-ink transition-colors hover:bg-red hover:text-accent-ink"
            >
              View live
            </a>
          ) : (
            <span className="flex h-[33px] w-[88px] items-center justify-center border border-red bg-card/70 text-sm leading-[14px] tracking-hud text-ink">
              View file
            </span>
          )}
        </div>
      </div>

      <div className="mt-[16px] px-[18px]">
        <div className="flex items-baseline gap-0.5">
          <h3 className="shrink font-display text-[1.125rem] font-bold leading-[22px] tracking-hud text-red transition-colors group-hover:text-ink">
            {shortTitle(project)}
          </h3>
          <span aria-hidden className="mb-[3px] min-w-4 flex-1 self-end border-b border-dotted border-red" />
        </div>
        <p className="mt-0 text-sm leading-[14px] tracking-hud text-ink">{project.category.join(' / ')}</p>
        <p className="hud-desc mt-[17px] line-clamp-3 min-h-[4.5rem] leading-[1.45]">{project.description}</p>

        <div className="mt-[16px]" aria-hidden>
          <div className="relative h-[9px]">
            <span className="absolute inset-x-0 bottom-0 h-[3px] bg-red" />
            <span className="absolute bottom-0 left-0 h-[9px] w-[2px] bg-red" />
            <span className="absolute bottom-0 right-0 h-[9px] w-[2px] bg-red" />
          </div>
          <div className="mt-[3px] flex items-center justify-between px-[5px]">
            <span className="h-px w-[28%] bg-red/60" />
            <span className="h-px w-[8%] bg-red/60" />
          </div>
        </div>
      </div>
    </article>
  )
}
