import { motion } from 'framer-motion'

import { ScreenTitle } from '@/components/hud/ScreenTitle'
import { profile } from '@/data/profile'
import { useSeo } from '@/lib/seo'

const labels = ['The short introduction of my life', 'Career and development', 'How I like to work']

/** "About me": a gray caption on the left, the bio in white beside it, the tall artwork in a bracketed frame. */
export function About() {
  useSeo({
    title: 'About',
    description: profile.bio[0] ?? profile.tagline,
  })

  return (
    <div className="pb-24">
      <ScreenTitle>Who is {profile.name}</ScreenTitle>

      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="mx-auto mt-[47px] grid max-w-[1040px] grid-cols-1 gap-x-[40px] gap-y-10 px-4 md:px-8 xl:px-6 2xl:justify-center"
      >
        <div className="space-y-[45px]">
          {profile.bio.map((paragraph, index) => (
            <div key={index} className="grid grid-cols-1 gap-2 md:grid-cols-[180px_minmax(0,1fr)] md:gap-x-[28px]">
              <p className="hud-desc leading-[14px] md:text-right md:[width:180px]">{labels[index] ?? ''}</p>
              <p className="max-w-[360px] text-[1.125rem] leading-[23px] tracking-normal text-ink">{paragraph}</p>
            </div>
          ))}
        </div>

      </motion.div>
    </div>
  )
}
