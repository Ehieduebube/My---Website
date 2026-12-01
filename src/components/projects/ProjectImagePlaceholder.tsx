import { FileCode } from 'lucide-react'

interface ProjectImagePlaceholderProps {
  title: string
}

export function ProjectImagePlaceholder({ title }: ProjectImagePlaceholderProps) {
  return (
    <div className="relative flex h-full w-full flex-col items-center justify-center gap-3 border border-line bg-card text-red">
      <FileCode className="h-8 w-8" strokeWidth={1.5} />
      <span className="text-sm text-ink-faint">Preview pending</span>
      <span className="sr-only">{title} - preview image not yet available</span>
    </div>
  )
}
