import { HudButton } from '@/components/hud/HudButton'
import { ScreenTitle } from '@/components/hud/ScreenTitle'
import { useSeo } from '@/lib/seo'

export function NotFound() {
  useSeo({
    title: '404',
    description: 'This page could not be found.',
  })

  return (
    <div className="flex min-h-[60vh] flex-col items-center pb-24 xl:min-h-full">
      <ScreenTitle>Signal lost</ScreenTitle>
      <p aria-hidden className="mt-10 select-none font-display font-extrabold leading-[0.8] tracking-[-0.06em] text-red [font-size:clamp(7rem,20vw,16rem)]">
        404
      </p>
      <h2 className="mt-8 font-sans text-[1.125rem] font-normal tracking-hud text-ink">Page not found</h2>
      <p className="mt-3 max-w-sm px-4 text-center text-base leading-4 tracking-hud text-ink-muted">
        The page you're looking for doesn't exist, or has moved.
      </p>
      <HudButton to="/" variant="solid" className="mt-8 px-8">
        Back to the beginning
      </HudButton>
    </div>
  )
}
