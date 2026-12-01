import { useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import { useSearchParams } from 'react-router-dom'
import { Search } from 'lucide-react'

import { ScreenTitle } from '@/components/hud/ScreenTitle'
import { ViewToggle } from '@/components/hud/ViewToggle'
import { Carousel } from '@/components/projects/Carousel'
import { ProjectCard } from '@/components/projects/ProjectCard'
import { projects } from '@/data/projects'
import { useSeo } from '@/lib/seo'
import { sfx } from '@/lib/sound'
import { cn } from '@/lib/utils'
import type { ProjectCategory } from '@/types/project'

const CATEGORIES: (ProjectCategory | 'All')[] = ['All', 'React', 'TypeScript', 'Next.js', 'Full Stack', 'UI/Frontend', 'Game Development', 'E-commerce']

/**
 * "Creations": the archive carousel by default, or a grid of cards. The grid has the file's
 * filter bar (here a category and a search box, as the old projects page had).
 */
export function Projects() {
  const [params, setParams] = useSearchParams()
  const view = params.get('view') === 'grid' ? 'grid' : 'list'
  const [category, setCategory] = useState<ProjectCategory | 'All'>('All')
  const [search, setSearch] = useState('')

  useSeo({
    title: 'Projects',
    description: 'A collection of frontend projects: dashboards, forms, full-stack apps and games built with React, TypeScript and Next.js.',
  })

  const filtered = useMemo(() => {
    const query = search.trim().toLowerCase()
    return projects.filter((project) => {
      const matchesCategory = category === 'All' || project.category.includes(category)
      const matchesSearch =
        !query || project.title.toLowerCase().includes(query) || project.technologies.some((tech) => tech.toLowerCase().includes(query))
      return matchesCategory && matchesSearch
    })
  }, [category, search])

  return (
    <div className="relative pb-24">
      <ScreenTitle>Creations</ScreenTitle>
      <ViewToggle
        value={view}
        onChange={(next) => setParams(next === 'grid' ? { view: 'grid' } : {}, { replace: true })}
        listLabel="Archive view"
        gridLabel="Grid view"
        className="absolute right-4 top-3 md:right-6 xl:right-[34px] xl:top-[29px]"
      />

      {view === 'list' ? (
        <div className="mt-[42px] px-4 md:px-6">
          <Carousel projects={projects} />
        </div>
      ) : (
        <div className="mx-auto mt-[35px] max-w-[1290px] px-4 md:px-6 xl:px-8">
          <div className="flex flex-wrap items-center gap-x-[22px] gap-y-2 border-t border-red bg-red/10 py-[8px]">
            <span className="font-accent text-sm leading-[17px] tracking-hud text-ink-faint">Filter:</span>
            {CATEGORIES.map((name) => {
              const active = category === name
              return (
                <button
                  key={name}
                  type="button"
                  role="radio"
                  aria-checked={active}
                  onClick={() => {
                    sfx.click()
                    setCategory(name)
                  }}
                  className="group flex items-center gap-[8px]"
                >
                  <span className="flex h-[18px] w-[18px] items-center justify-center border border-red">
                    {active && <span className="h-3 w-3 bg-red" />}
                  </span>
                  <span className={cn('font-accent text-sm leading-[17px] tracking-hud group-hover:text-ink', active ? 'text-red' : 'text-red/70')}>{name}</span>
                </button>
              )
            })}
            <label className="relative ml-auto flex w-full items-center md:w-[220px]">
              <Search className="pointer-events-none absolute left-2.5 h-4 w-4 text-red" strokeWidth={1.6} />
              <input
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Search projects"
                aria-label="Search projects"
                className="h-[29px] w-full border border-line bg-card pl-8 pr-2 font-accent text-sm tracking-hud text-ink outline-none placeholder:text-ink-faint focus:border-red"
              />
            </label>
          </div>

          <motion.ul
            layout
            className="mt-[47px] grid grid-cols-1 justify-center gap-x-4 gap-y-[34px] [grid-template-columns:repeat(auto-fill,minmax(min(100%,300px),410px))]"
          >
            {filtered.map((project) => (
              <motion.li key={project.id} layout initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3 }}>
                <ProjectCard project={project} />
              </motion.li>
            ))}
          </motion.ul>

          {filtered.length === 0 && (
            <p className="hud-desc mt-16 text-center">
              No projects match that search.{' '}
              <button
                type="button"
                onClick={() => {
                  setCategory('All')
                  setSearch('')
                }}
                className="text-red underline underline-offset-4"
              >
                reset
              </button>
            </p>
          )}
        </div>
      )}
    </div>
  )
}
