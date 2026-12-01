import aboutFigure from '@/assets/figma/about-figure.jpg'
import heroWhale from '@/assets/figma/hero-pinball.jpg'
import portrait from '@/assets/figma/portrait.jpg'
import reward1 from '@/assets/figma/reward-1.png'
import reward2 from '@/assets/figma/reward-2.png'

/**
 * The template artwork from the Figma design, all in one place. To use your own pictures, drop
 * them into src/assets and change the imports here - no component needs to change.
 *   portrait     profile frame, left column (shown square, about 190px)
 *   hero         wide banner on the home page (3:2 works best)
 *   aboutFigure  tall image beside the About text (about 1:2)
 *   rewards      the two small icons in the quest column
 */
export const artwork = {
  portrait,
  hero: {
    src: heroWhale,
    alt: 'Neon whale swimming through a network of light',
    caption:
      'Swimming through a vast network of interconnected devices and servers, spreading joy and whimsy to users across the globe',
    credit: 'Artwork generated with Midjourney',
  },
  aboutFigure: {
    src: aboutFigure,
    alt: 'Glowing red wireframe figure',
  },
  rewards: [
    { src: reward1, label: '+5', alt: 'Reward badge' },
    { src: reward2, label: '+25', alt: 'Reward badge' },
  ],
} as const
