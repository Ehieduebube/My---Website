import { cn } from '@/lib/utils'

/** Small line glyphs for the technology tiles. Anything unknown falls back to its initials. */
const glyphs: Record<string, React.ReactNode> = {
  react: (
    <g fill="none" stroke="currentColor" strokeWidth="1.4">
      <ellipse cx="12" cy="12" rx="9.5" ry="3.8" />
      <ellipse cx="12" cy="12" rx="9.5" ry="3.8" transform="rotate(60 12 12)" />
      <ellipse cx="12" cy="12" rx="9.5" ry="3.8" transform="rotate(120 12 12)" />
      <circle cx="12" cy="12" r="1.6" fill="currentColor" stroke="none" />
    </g>
  ),
  typescript: (
    <g>
      <rect x="3" y="3" width="18" height="18" fill="currentColor" />
      <text x="12.4" y="17.6" textAnchor="middle" fontSize="9.5" fontWeight="800" fill="rgb(var(--color-card))" fontFamily="Arial, sans-serif">TS</text>
    </g>
  ),
  javascript: (
    <g>
      <rect x="3" y="3" width="18" height="18" fill="currentColor" />
      <text x="12.4" y="17.6" textAnchor="middle" fontSize="9.5" fontWeight="800" fill="rgb(var(--color-card))" fontFamily="Arial, sans-serif">JS</text>
    </g>
  ),
  'next.js': (
    <g fill="none" stroke="currentColor" strokeWidth="1.5">
      <circle cx="12" cy="12" r="9.2" />
      <path d="M9.2 8v8M9.2 8l6.2 8.2M15.2 8v4" />
    </g>
  ),
  'tailwind css': (
    <g fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round">
      <path d="M3 10.4c1.2-3.2 3.2-4.6 6-4.2 1.7.3 2.6 1.6 4 2.5 1.2.8 2.7 1 4.2.2" />
      <path d="M3 17c1.2-3.2 3.2-4.6 6-4.2 1.7.3 2.6 1.6 4 2.5 1.2.8 2.7 1 4.2.2" />
    </g>
  ),
  'node.js': (
    <g fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round">
      <path d="M12 2.8 20.2 7.4v9.2L12 21.2 3.8 16.6V7.4Z" />
      <path d="M9 9v6M9 9l6 6M15 9v6" />
    </g>
  ),
  git: (
    <g fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round">
      <path d="M12 2.6 21.4 12 12 21.4 2.6 12Z" />
      <circle cx="9.2" cy="9.2" r="1.3" />
      <circle cx="9.2" cy="15.3" r="1.3" />
      <circle cx="15.2" cy="12.2" r="1.3" />
      <path d="M9.2 10.5v3.5M10.4 9.7l3.5 1.7" />
    </g>
  ),
  docker: (
    <g fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round">
      <path d="M2.8 12.2h17.6c.3-1.6-.4-2.6-1.4-3.2-.7.9-1.7 1.1-2.6.9M4 12.2c.4 3.6 3 5.6 7 5.6 4.2 0 6.4-2.4 7.2-5.6" />
      <path d="M5.2 9.2h2.4v2.4H5.2ZM8 9.2h2.4v2.4H8ZM10.8 9.2h2.4v2.4h-2.4ZM8 6.4h2.4v2.4H8ZM10.8 6.4h2.4v2.4h-2.4Z" />
    </g>
  ),
  graphql: (
    <g fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round">
      <path d="M12 3.4 19.4 7.7v8.6L12 20.6 4.6 16.3V7.7Z" />
      <path d="M12 3.4 4.6 16.3h14.8Z" />
    </g>
  ),
  postgresql: (
    <g fill="none" stroke="currentColor" strokeWidth="1.4">
      <ellipse cx="12" cy="6.4" rx="7" ry="2.8" />
      <path d="M5 6.4v11.2c0 1.6 3.1 2.8 7 2.8s7-1.2 7-2.8V6.4M5 12c0 1.6 3.1 2.8 7 2.8s7-1.2 7-2.8" />
    </g>
  ),
  mongodb: (
    <g fill="none" stroke="currentColor" strokeWidth="1.4">
      <ellipse cx="12" cy="6.4" rx="7" ry="2.8" />
      <path d="M5 6.4v11.2c0 1.6 3.1 2.8 7 2.8s7-1.2 7-2.8V6.4M5 12c0 1.6 3.1 2.8 7 2.8s7-1.2 7-2.8" />
    </g>
  ),
  supabase: (
    <g fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round">
      <path d="M13.4 2.6 4.4 13.6h7l-.8 7.8 9-11h-7Z" />
    </g>
  ),
  figma: (
    <g fill="none" stroke="currentColor" strokeWidth="1.4">
      <path d="M8.4 3h3.6v6H8.4a3 3 0 1 1 0-6ZM12 3h3.6a3 3 0 1 1 0 6H12ZM8.4 9H12v6H8.4a3 3 0 1 1 0-6Z" />
      <circle cx="15.6" cy="12" r="3" />
      <path d="M8.4 15H12v3a3 3 0 1 1-3.6-2.9" />
    </g>
  ),
}

function initials(name: string) {
  const words = name.split(/[\s/.-]+/).filter(Boolean)
  const letters = words.length > 1 ? words.map((w) => w[0]).join('') : name.slice(0, 2)
  return letters.slice(0, 3).toUpperCase()
}

interface TechIconProps {
  name: string
  className?: string
}

export function TechIcon({ name, className }: TechIconProps) {
  const key = name.trim().toLowerCase().replace('postgresql / mongodb', 'postgresql')
  const glyph = glyphs[key]
  return (
    <svg viewBox="0 0 24 24" role="img" aria-label={name} className={cn('h-5 w-5', className)}>
      {glyph ?? (
        <text x="12" y="16" textAnchor="middle" fontSize="9" fontWeight="700" fill="currentColor" fontFamily="'Big Shoulders Display', sans-serif">
          {initials(name)}
        </text>
      )}
    </svg>
  )
}
