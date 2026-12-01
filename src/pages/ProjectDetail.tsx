import { useEffect, useState } from 'react'
import type { ReactNode } from 'react'
import { motion } from 'framer-motion'
import { Link as LinkIcon, ImageIcon, X } from 'lucide-react'
import { Link, Navigate, useParams } from 'react-router-dom'

import { HexMark } from '@/components/hud/HexMark'
import { HudButton } from '@/components/hud/HudButton'
import { ScreenTitle } from '@/components/hud/ScreenTitle'
import { TechIcon } from '@/components/hud/TechIcon'
import { projects } from '@/data/projects'
import { useHud } from '@/hooks/useHud'
import { fileNameOf, galleryOf, shortTitle } from '@/lib/gallery'
import { useSeo } from '@/lib/seo'
import { sfx } from '@/lib/sound'

/** A boxed block with the file's red header bar: Iceland 14px label, the accent at 70%, hexagons cut out of the end. */
function Box({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="hud-card p-[11px]">
      <div className="flex h-[23px] items-center justify-between overflow-hidden bg-red/70 pl-2">
        <h2 className="font-sans text-sm font-normal leading-[14px] tracking-hud text-white">{title}</h2>
        <HexMark className="text-black/60" />
      </div>
      {children}
    </section>
  )
}

/** Natural size of an image, read once it loads, shown where the file explorer lists a file size. */
function useDimensions(src?: string) {
  const [dims, setDims] = useState('')
  useEffect(() => {
    if (!src) return
    const img = new Image()
    img.onload = () => setDims(`${img.naturalWidth} x ${img.naturalHeight} px`)
    img.src = src
  }, [src])
  return dims
}

function FileRow({ icon, name, detail, onClick, href }: { icon: ReactNode; name: string; detail: string; onClick?: () => void; href?: string }) {
  const content = (
    <>
      <span className="flex h-12 w-12 shrink-0 items-center justify-center bg-red/30 text-red transition-colors group-hover:bg-red group-hover:text-accent-ink">{icon}</span>
      <span className="min-w-0 text-left">
        <span className="block truncate text-base leading-4 tracking-normal text-ink-faint transition-colors group-hover:text-ink">{name}</span>
        <span className="mt-1 block truncate text-base leading-4 tracking-normal text-ink-faint">{detail}</span>
      </span>
    </>
  )
  const classes = 'group flex w-full items-center gap-[12px]'
  return href ? (
    <a href={href} target="_blank" rel="noreferrer" className={classes}>
      {content}
    </a>
  ) : (
    <button type="button" onClick={onClick} className={classes}>
      {content}
    </button>
  )
}

function ImageFile({ src, onOpen }: { src: string; onOpen: () => void }) {
  const dims = useDimensions(src)
  return <FileRow icon={<ImageIcon className="h-6 w-6" strokeWidth={1.4} />} name={fileNameOf(src)} detail={dims || '...'} onClick={onOpen} />
}

/** "Creations - single": details and technologies on the left, a file explorer of the images on the right. */
export function ProjectDetail() {
  const { slug } = useParams<{ slug: string }>()
  const project = projects.find((p) => p.slug === slug)
  const { openViewer } = useHud()
  const [expanded, setExpanded] = useState(false)

  useSeo({
    title: project ? project.title : 'Project not found',
    description: project ? project.summary : 'This project could not be found.',
  })

  useEffect(() => setExpanded(false), [slug])

  if (!project) {
    return <Navigate to="/projects" replace />
  }

  const gallery = galleryOf(project)
  const about = [project.problem, project.solution, ...project.keyFeatures, project.challenges, project.learnings]
  const links = [
    project.githubUrl && { name: 'source-code.url', detail: new URL(project.githubUrl).hostname, href: project.githubUrl },
    project.liveUrl && { name: 'live-demo.url', detail: new URL(project.liveUrl).hostname, href: project.liveUrl },
  ].filter(Boolean) as { name: string; detail: string; href: string }[]

  return (
    <motion.div key={project.id} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35 }} className="pb-24">
      <ScreenTitle>Creations</ScreenTitle>

      <div className="mx-auto mt-[49px] grid max-w-[1168px] grid-cols-1 gap-x-4 gap-y-6 px-4 md:px-6 xl:px-8 2xl:grid-cols-[331px_minmax(0,821px)] 2xl:px-0">
        <div className="space-y-[18px] md:grid md:grid-cols-2 md:gap-x-4 md:space-y-0 2xl:block 2xl:space-y-[18px]">
          <Box title="details">
            <div className="px-[1px] pt-[8px]">
              <p className="hud-label">Project name</p>
              <p className="hud-value mt-[4px]">{shortTitle(project)}</p>
              <div className="my-[15px] h-px bg-line" />
              <p className="hud-label">Brief</p>
              <p className="hud-value mt-[4px] pb-[10px]">{project.summary}</p>
            </div>
          </Box>

          <Box title="technologies">
            <ul className="mt-[23px] flex flex-wrap pb-[11px]">
              {project.technologies.map((tech) => (
                <li key={tech} className="h-[60px] w-[60px]" title={tech}>
                  <svg viewBox="0 0 60 60" className="absolute h-[60px] w-[60px] text-red" fill="none" stroke="currentColor" strokeWidth="1" aria-hidden>
                    <polygon points="30,0.5 59.5,15 59.5,45 30,59.5 0.5,45 0.5,15" />
                  </svg>
                  <span className="relative flex h-[60px] w-[60px] items-center justify-center text-red">
                    <TechIcon name={tech} className="h-6 w-6" />
                  </span>
                </li>
              ))}
            </ul>
          </Box>

          <div className="md:col-span-2 2xl:pt-[3px]">
            <p className="hud-label px-3">About:</p>
            <div className="mt-[10px] space-y-[18px] px-3">
              {(expanded ? about : about.slice(0, 3)).map((paragraph, index) => (
                <p key={index} className={`hud-desc leading-[18px] ${expanded ? '' : 'line-clamp-4'}`}>
                  {paragraph}
                </p>
              ))}
            </div>
            <button
              type="button"
              onClick={() => {
                sfx.click()
                setExpanded((value) => !value)
              }}
              className="mt-[18px] px-3 text-sm leading-[14px] tracking-normal text-red transition-colors hover:text-ink"
            >
              {expanded ? '- collapse' : '+ expand'}
            </button>
          </div>
        </div>

        <div>
          <section className="hud-card hud-corners min-h-[466px]">
            <div className="flex h-9 items-center justify-between bg-red/20 px-[11px]">
              <h2 className="font-sans text-sm font-normal leading-[14px] tracking-normal text-ink">File xplorer</h2>
              <Link to="/projects" aria-label="Close file explorer" onClick={() => sfx.close()} className="text-red transition-colors hover:text-ink">
                <X className="h-6 w-6" strokeWidth={1.6} />
              </Link>
            </div>
            <div className="flex h-9 items-center border-y border-line px-[11px] text-sm leading-[14px] tracking-normal text-ink-faint">
              <span>location:&nbsp;&nbsp;/projects/{project.slug}</span>
            </div>
            <ul className="grid auto-cols-fr grid-flow-row gap-x-[20px] gap-y-4 px-[11px] pb-[11px] pt-[14px] md:grid-flow-col md:[grid-template-rows:repeat(6,auto)]">
              {gallery.map((src, index) => (
                <li key={src}>
                  <ImageFile src={src} onOpen={() => openViewer(project.slug, index)} />
                </li>
              ))}
              {links.map((link) => (
                <li key={link.name}>
                  <FileRow icon={<LinkIcon className="h-6 w-6" strokeWidth={1.4} />} name={link.name} detail={link.detail} href={link.href} />
                </li>
              ))}
            </ul>
          </section>

          <div className="mt-[30px] flex flex-wrap justify-between gap-3">
            {project.liveUrl ? (
              <HudButton href={project.liveUrl} target="_blank" rel="noreferrer" variant="solid" className="w-[169px] px-2">
                View project demo
              </HudButton>
            ) : (
              <span />
            )}
            <HudButton to="/projects" variant="outline" className="min-w-[187px]">
              Back to all projects
            </HudButton>
          </div>
        </div>
      </div>
    </motion.div>
  )
}
