import { motion } from 'framer-motion'

import { ProfileInfo } from '@/components/hud/ProfilePanel'
import { artwork } from '@/data/artwork'
import { profile } from '@/data/profile'
import { useSeo } from '@/lib/seo'

/**
 * "Beginning": the hero artwork fills the screen with the tagline across the top. On tablet and
 * phone the artwork sits in a bracketed frame with the profile fields underneath.
 */
export function Home() {
  useSeo({
    title: `${profile.name} - ${profile.role}`,
    description: profile.tagline,
  })

  return (
    <div className="relative xl:h-full">
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        className="px-2 pt-6 text-center md:px-6 md:pt-5 xl:absolute xl:inset-x-0 xl:top-[39px] xl:z-10 xl:px-0 xl:pt-0"
      >
        <h1 className="mx-auto max-w-[623px] font-sans text-[1.125rem] font-normal leading-[17px] tracking-hud text-ink [text-shadow:0_0_14px_rgb(var(--color-base))]">
          {profile.tagline}
        </h1>
      </motion.div>

      <motion.figure
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.7 }}
        className="relative mx-2 mt-[26px] aspect-[370/256] border border-ink/[0.13] bg-black max-xl:hud-corners md:mx-6 md:aspect-[755/738] xl:absolute xl:inset-0 xl:m-0 xl:aspect-auto xl:border-0"
      >
        <img src={artwork.hero.src} alt={artwork.hero.alt} className="h-full w-full object-cover" />
      </motion.figure>

      <div className="mt-6 pb-4 xl:hidden">
        <ProfileInfo />
      </div>
    </div>
  )
}
