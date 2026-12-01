import { experience } from '@/data/experience'
import { projects } from '@/data/projects'
import { galleryOf, shortTitle } from '@/lib/gallery'

export interface LogCard {
  title: string
  text: string
}

export interface LogEntry {
  id: string
  title: string
  date: string
  /** The two "LABEL: value" lines under the title bar. */
  meta: [string, string][]
  cards: LogCard[]
  /** The project this log belongs to, for the "preview visual records" button. */
  slug?: string
  images: string[]
}

/**
 * The quest log: each role and each project is a "log entry", newest first. Roles are the work
 * history, projects are the case studies the design describes.
 */
export const logs: LogEntry[] = [
  ...experience.map<LogEntry>((role) => ({
    id: `role-${role.id}`,
    title: `${role.position} at ${role.company}`,
    date: `${role.startDate} - ${role.endDate}`,
    meta: [
      ['Company', role.company],
      ['Status', role.endDate.toLowerCase() === 'present' ? 'In service' : 'Completed'],
    ],
    cards: [
      { title: 'Role overview', text: role.description },
      { title: 'Responsibilities', text: role.responsibilities.join(' / ') },
      { title: 'Technologies', text: role.technologies.join(', ') },
      { title: 'Period', text: `${role.startDate} to ${role.endDate}, as ${role.position} at ${role.company}.` },
    ],
    images: [],
  })),
  ...projects.map<LogEntry>((project) => ({
    id: `project-${project.id}`,
    title: shortTitle(project),
    date: project.year,
    meta: [
      ['Role', project.role],
      ['Project status', project.liveUrl ? 'Published' : 'In development'],
    ],
    cards: [
      { title: 'The problem', text: project.problem },
      { title: 'The solution', text: project.solution },
      { title: 'Challenges', text: project.challenges },
      { title: 'What I learned', text: project.learnings },
    ],
    slug: project.slug,
    images: galleryOf(project),
  })),
]
