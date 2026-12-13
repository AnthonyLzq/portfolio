import type { ImageMetadata } from 'astro'

export type PreservationCover = {
  image: ImageMetadata
  fit?: 'cover' | 'contain'
  position?: string
}

type CoverEntry = {
  file: string
  fit?: 'cover' | 'contain'
  position?: string
}

const coverModules = import.meta.glob<ImageMetadata>(
  '../static/images/preservation/*/*.{png,jpg,jpeg}',
  { eager: true, import: 'default' }
)

const COVERS: Record<string, CoverEntry> = {
  'space-crusade': { file: 'space-crusade/space-crusade-1992-cover-1.png' },
  'space-hulk': { file: 'space-hulk/space-hulk-cover-2.png' },
  'hercules-action-game': {
    file: 'hercules-action-game/hercules-cover-2.jpg'
  },
  'tarzan-action-game': {
    file: 'tarzan-action-game/tarzan-cover-2.png',
    position: 'right center'
  },
  'hp1-sorcerers-stone': {
    file: 'hp1-sorcerers-stone/harry-potter-1-cover-3.jpg'
  },
  'hp2-chamber-of-secrets': {
    file: 'hp2-chamber-of-secrets/harry-potter-2-cover-2.png'
  },
  'hp3-prisoner-of-azkaban': {
    file: 'hp3-prisoner-of-azkaban/harry-potter-3-cover-2.png'
  },
  'hp4-goblet-of-fire': {
    file: 'hp4-goblet-of-fire/harry-potter-4-cover-3.jpg'
  },
  'hp5-order-of-the-phoenix': {
    file: 'hp5-order-of-the-phoenix/harry-potter-5-cover-3.jpg'
  },
  'hp6-half-blood-prince': {
    file: 'hp6-half-blood-prince/harry-potter-6-cover-2.png'
  },
  'hp7-deathly-hallows-part-1': {
    file: 'hp7-deathly-hallows-part-1/harry-potter-7-part-1-cover-2.png'
  },
  'hp8-deathly-hallows-part-2': {
    file: 'hp8-deathly-hallows-part-2/harry-potter-7-part-2-cover-2.jpg'
  },
  'pes2013-copa-movistar-pack': {
    file: 'pes2013-copa-movistar-pack/copa-movistar.png',
    fit: 'contain'
  }
}

export const coverFor = (slug: string): PreservationCover | undefined => {
  const cover = COVERS[slug]
  const image = cover
    ? coverModules[`../static/images/preservation/${cover.file}`]
    : undefined
  return image ? { image, fit: cover.fit, position: cover.position } : undefined
}
