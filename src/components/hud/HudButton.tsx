import type { ButtonHTMLAttributes, ReactNode } from 'react'
import { Link } from 'react-router-dom'

import { cn } from '@/lib/utils'

export type HudButtonVariant = 'solid' | 'outline' | 'quiet'

/** The file's buttons: 33px boxes, Big Shoulders 18px caps. Solid is the accent with dark text. */
const variants: Record<HudButtonVariant, string> = {
  solid: 'bg-red text-accent-ink hover:bg-red-deep hover:text-white',
  outline: 'border border-red text-red hover:bg-red hover:text-accent-ink',
  quiet: 'border border-ink/15 text-red hover:border-red hover:bg-red/10',
}

const base =
  'uppercase inline-flex h-[33px] items-center whitespace-nowrap justify-center gap-2 px-4 font-display text-[1.125rem] font-bold leading-none tracking-hud transition-colors duration-150 disabled:pointer-events-none disabled:opacity-50'

interface HudButtonProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children'> {
  variant?: HudButtonVariant
  icon?: ReactNode
  children: ReactNode
  /** Renders a router link. */
  to?: string
  /** Renders a plain anchor (external links). */
  href?: string
  target?: string
  rel?: string
}

export function HudButton({ variant = 'outline', icon, className, children, to, href, target, rel, ...button }: HudButtonProps) {
  const classes = cn(base, variants[variant], className)
  const content = (
    <>
      <span>{children}</span>
      {icon && <span className="shrink-0">{icon}</span>}
    </>
  )

  if (to !== undefined) {
    return (
      <Link to={to} onClick={button.onClick as (() => void) | undefined} className={classes}>
        {content}
      </Link>
    )
  }
  if (href !== undefined) {
    return (
      <a href={href} target={target} rel={rel} className={classes}>
        {content}
      </a>
    )
  }
  return (
    <button type="button" {...button} className={classes}>
      {content}
    </button>
  )
}
