import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'

import { ProjectImagePlaceholder } from '@/components/projects/ProjectImagePlaceholder'
import { ScreenTitle } from '@/components/hud/ScreenTitle'
import { projects } from '@/data/projects'
import { shortTitle } from '@/lib/gallery'
import { useSeo } from '@/lib/seo'
import { sfx } from '@/lib/sound'

const games = projects.filter((project) => project.category.includes('Game Development'))

/** "Mini games": the game projects in a two-column grid of 226 x 146 screenshots, name and a line under each. */
export function Games() {
  useSeo({
    title: 'Games',
    description: 'Browser games built with React and canvas.',
  })

  return (
    <div className="pb-24">
      <ScreenTitle>Mini games</ScreenTitle>

      <div className="mx-auto mt-[40px] grid max-w-[664px] 2xl:-translate-x-[5.3vw] grid-cols-1 gap-x-4 gap-y-6 px-4 md:grid-cols-[180px_minmax(0,1fr)] md:px-6 xl:px-0">
        <div className="hud-desc leading-[14px]">
          <p>Here you will see the browser games I built in React and canvas.</p>
          <p className="mt-[14px]">Have fun!</p>
        </div>

        {games.length === 0 ? (
          <p className="hud-desc">No games here yet.</p>
        ) : (
          <motion.ul
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="grid grid-cols-1 gap-x-[16px] gap-y-[34px] min-[480px]:grid-cols-2"
          >
            {games.map((game) => (
              <li key={game.id}>
                <Link to={`/projects/${game.slug}`} onClick={() => sfx.click()} className="group block text-center">
                  <span className="relative block aspect-[226/146] w-full overflow-hidden border border-ink/15 transition-colors group-hover:border-red">
                    {game.image ? (
                      <img src={game.image} alt={`Screenshot of ${game.title}`} loading="lazy" className="h-full w-full object-cover object-left-top transition-transform duration-500 group-hover:scale-[1.04]" />
                    ) : (
                      <ProjectImagePlaceholder title={game.title} />
                    )}
                  </span>
                  <span className="mt-[6px] block font-display text-[1.125rem] font-bold leading-[22px] tracking-hud text-red transition-colors group-hover:text-ink">
                    {shortTitle(game)}
                  </span>
                  <span className="mt-[1px] line-clamp-2 text-sm leading-[14px] tracking-normal text-ink-faint">{game.summary}</span>
                </Link>
              </li>
            ))}
          </motion.ul>
        )}
      </div>
    </div>
  )
}
