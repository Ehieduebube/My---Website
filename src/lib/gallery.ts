import type { Project } from '@/types/project'

/** Every image a project has, main one first, with no duplicates. */
export function galleryOf(project: Project): string[] {
  return [project.image, ...(project.images ?? [])].filter((src, index, all): src is string => Boolean(src) && all.indexOf(src) === index)
}

/** The project name without its tagline: "PulseOps - Incident Dashboard" becomes "PulseOps". */
export function shortTitle(project: Project): string {
  return project.title.split(' - ')[0]
}

/** A readable file name for a bundled image path, e.g. "/assets/pulseops-Bd3x.png" becomes "pulseops.png". */
export function fileNameOf(src: string): string {
  const base = decodeURIComponent(src.split('/').pop() ?? 'image').split('?')[0]
  return base.replace(/-[A-Za-z0-9_]{6,10}(\.[a-z0-9]+)$/i, '$1')
}
