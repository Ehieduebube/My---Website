import { cn } from '@/lib/utils'

/**
 * The pair of hexagons the design cuts out of the end of its bars and tabs.
 * They are cut out of the bar, so they are filled with the colour of whatever is behind it.
 */
export function HexMark({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 54 23"
      fill="none"
      stroke="currentColor"
      strokeWidth="1"
      className={cn('h-full w-auto shrink-0', className)}
    >
      <polygon points="14,1.5 26,1.5 32,11.5 26,21.5 14,21.5 8,11.5" />
      <polygon points="34,1.5 46,1.5 52,11.5 46,21.5 34,21.5 28,11.5" />
    </svg>
  )
}
