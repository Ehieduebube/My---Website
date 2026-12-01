import type { ReactNode } from 'react'

import { cn } from '@/lib/utils'

interface ScreenTitleProps {
  children: ReactNode
  className?: string
}

/** The small centred title at the top of every screen: Iceland 18px, 39px below the panel's top edge. */
export function ScreenTitle({ children, className }: ScreenTitleProps) {
  return <h1 className={cn('hud-title pt-5 font-sans font-normal xl:pt-[39px]', className)}>{children}</h1>
}
