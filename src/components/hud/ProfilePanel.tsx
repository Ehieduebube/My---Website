import { Link } from 'react-router-dom'
import { Radio } from 'lucide-react'

import { HexMark } from '@/components/hud/HexMark'
import { artwork } from '@/data/artwork'
import { profile } from '@/data/profile'
import { useHud } from '@/hooks/useHud'
import { cn } from '@/lib/utils'

function Field({ label, value, className }: { label: string; value: string; className?: string }) {
  return (
    <div className={className}>
      <p className="hud-label">{label}</p>
      <p className="hud-value mt-1">{value}</p>
    </div>
  )
}

/** The availability bar: the accent at 70% with two hexagons cut out of its end. Opens the hire form. */
export function AvailabilityBar() {
  const { openOverlay } = useHud()
  if (!profile.availableForWork) {
    return (
      <div className="mt-[4px] flex h-[23px] items-center border border-red/70 px-1">
        <span className="font-display text-[1.125rem] font-bold leading-none tracking-hud text-red">Not available</span>
      </div>
    )
  }
  return (
    <button
      type="button"
      onClick={() => openOverlay('hire')}
      className="group mt-[4px] flex h-[23px] w-full items-center justify-between overflow-hidden bg-red/70 pl-1 text-left text-[rgb(0_0_3)] transition-colors duration-150 hover:bg-red"
    >
      <span className="font-display text-[1.125rem] font-bold leading-none tracking-hud text-[rgb(0_0_3)]">Open for hire</span>
      <HexMark className="h-full text-black/60" />
    </button>
  )
}

/** The social button. Opens the "connect with me" form. */
export function ConnectionButton() {
  const { openOverlay } = useHud()
  return (
    <button
      type="button"
      onClick={() => openOverlay('connect')}
      className="group mt-[4px] flex h-[33px] w-full items-center justify-between border border-red px-[7px] text-left transition-colors duration-150 hover:bg-red/10"
    >
      <span className="font-display text-[1.125rem] font-bold leading-none tracking-hud text-red">Open connection</span>
      <Radio className="h-5 w-5 text-red" strokeWidth={1.8} />
    </button>
  )
}

/** The portrait frame: 194 x 175 with the image inset and a vignette. */
export function Portrait({ className }: { className?: string }) {
  return (
    <Link
      to="/about"
      aria-label={`About ${profile.name}`}
      className={cn('hud-corners relative block border border-transparent bg-card', className)}
    >
      <div className="absolute inset-[14px_15px] overflow-hidden bg-black">
        <img src={artwork.portrait} alt={`Portrait of ${profile.name}`} className="h-full w-full object-cover" />
        <div
          aria-hidden
          className="absolute inset-0"
          style={{ background: 'radial-gradient(circle, rgb(0 0 0 / 0) 0%, rgb(0 0 0 / 0.54) 100%)' }}
        />
      </div>
    </Link>
  )
}

/** The left column on desktop: portrait, identity fields, availability, social, and the motto at the foot. */
export function ProfilePanel() {
  return (
    <div className="flex h-full flex-col justify-between overflow-y-auto no-scrollbar">
      <div>
        <Portrait className="h-[175px] w-[194px]" />
        <div className="mt-[20px] space-y-[22px]">
          <Field label="Name" value={profile.name} />
          <Field label="Occupation" value={profile.role} />
          <div>
            <p className="hud-label">Availability</p>
            <AvailabilityBar />
          </div>
          <div>
            <p className="hud-label">Social</p>
            <ConnectionButton />
          </div>
        </div>
      </div>

      <div className="hud-hide-short pt-6">
        <p className="font-sans text-[1.125rem] leading-[17px] tracking-hud text-red">Motto:</p>
        <p className="mt-[6px] text-base leading-4 tracking-[0.075em] text-ink-muted">{profile.motto}</p>
      </div>
    </div>
  )
}

/** The same fields laid out for the tablet and phone frames: a grid under the hero image. */
export function ProfileInfo() {
  return (
    <div className="space-y-[18px] px-4 md:px-6">
      <div className="grid grid-cols-2 gap-x-4 gap-y-[18px] md:grid-cols-[auto_1fr_1fr] md:items-start md:gap-x-8">
        <Portrait className="hidden h-[130px] w-[130px] md:block md:row-span-2 md:w-[152px] md:h-[152px]" />
        <Field label="Name" value={profile.name} className="md:col-start-2 md:row-start-1" />
        <Field label="Occupation" value={profile.role} className="md:col-start-2 md:row-start-2" />
        <div className="col-span-2 md:col-span-1 md:col-start-3 md:row-start-1">
          <p className="hud-label">Availability</p>
          <AvailabilityBar />
        </div>
        <div className="col-span-2 md:col-span-1 md:col-start-3 md:row-start-2">
          <p className="hud-label">Social</p>
          <ConnectionButton />
        </div>
      </div>
    </div>
  )
}
