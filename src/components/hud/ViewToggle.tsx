import { LayoutGrid, StretchHorizontal } from 'lucide-react'

import { sfx } from '@/lib/sound'
import { cn } from '@/lib/utils'

interface ViewToggleProps {
  value: 'list' | 'grid'
  onChange: (value: 'list' | 'grid') => void
  listLabel: string
  gridLabel: string
  className?: string
}

/** Two small square buttons that switch a screen between its list (or archive) view and its grid view. */
export function ViewToggle({ value, onChange, listLabel, gridLabel, className }: ViewToggleProps) {
  const options = [
    { id: 'list' as const, label: listLabel, Icon: StretchHorizontal },
    { id: 'grid' as const, label: gridLabel, Icon: LayoutGrid },
  ]
  return (
    <div className={cn('flex gap-[5px]', className)} role="group" aria-label="View">
      {options.map(({ id, label, Icon }) => (
        <button
          key={id}
          type="button"
          aria-label={label}
          aria-pressed={value === id}
          title={label}
          onClick={() => {
            sfx.click()
            onChange(id)
          }}
          className={cn(
            'flex h-[33px] w-[33px] items-center justify-center border transition-colors',
            value === id ? 'border-red bg-red/15 text-red' : 'border-ink/15 text-ink-faint hover:border-red hover:text-red',
          )}
        >
          <Icon className="h-4 w-4" strokeWidth={1.6} />
        </button>
      ))}
    </div>
  )
}
