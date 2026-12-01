/**
 * The page ground: the accent glow bleeding in from the top right corner (583 x 309 in the file).
 * The phone frame adds the same glow, turned over, along the bottom.
 */
export function BackgroundGrid() {
  return (
    <>
      <div aria-hidden className="hud-glow pointer-events-none fixed right-0 top-0 h-[309px] w-[583px] max-w-full" />
      <div
        aria-hidden
        className="pointer-events-none fixed bottom-0 left-0 h-[309px] w-full md:hidden"
        style={{ background: 'linear-gradient(to top right, rgb(var(--color-red) / var(--glow-alpha)) 0%, rgb(var(--color-red) / 0) 100%)' }}
      />
    </>
  )
}
