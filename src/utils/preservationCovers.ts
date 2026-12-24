import type { ImageMetadata } from 'astro'

export type PreservationCover = {
  image: ImageMetadata
  heroImage: ImageMetadata
  fit?: 'cover' | 'contain'
  position?: string
  heroFit?: 'cover' | 'contain'
  logo?: boolean
}

type CoverEntry = {
  file: string
  heroFile?: string
  fit?: 'cover' | 'contain'
  position?: string
  heroFit?: 'cover' | 'contain'
  logo?: boolean
}

const coverModules = import.meta.glob<ImageMetadata>(
  '../static/images/preservation/*/*.{png,jpg,jpeg,webp}',
  { eager: true, import: 'default' }
)

const COVERS: Record<string, CoverEntry> = {
  'bionicle-challenge': {
    file: 'bionicle-challenge/bionicle-challenge-cover.webp'
  },
  'bionicle-maze-of-shadows': {
    file: 'bionicle-maze-of-shadows/bionicle-maze-of-shadows-cover-1.webp'
  },
  'bionicle-matoran-adventures': {
    file: 'bionicle-matoran-adventures/bionicle-matoran-adventures-cover-2.webp'
  },
  'order-up': {
    file: 'order-up/order-up-cover.webp',
    position: 'right bottom'
  },
  'crazy-taxi': {
    file: 'crazy-taxi/crazy-taxi-cover-2.webp'
  },
  'madagascar': {
    file: 'madagascar/madagascar-cover-1.webp'
  },
  'bionicle-quest-for-the-toa': {
    file: 'bionicle-quest-for-the-toa/bionicle-quest-for-the-toa-cover-1.webp'
  },
  'bionicle-heroes': {
    file: 'bionicle-heroes/bionicle-heroes-cover-horizontal.webp',
    heroFile: 'bionicle-heroes/bionicle-heroes-hero.webp'
  },
  'bionicle-the-game': {
    file: 'bionicle-the-game/bionicle-the-game-cover-horizontal.webp',
    heroFile: 'bionicle-the-game/bionicle-the-game-hero.webp'
  },
  'bionicle-lomn': {
    file: 'bionicle-lomn/bionicle-lomn-cover-horizontal.webp'
  },
  'oni': {
    file: 'oni/oni-2001-cover-horizontal.webp',
    heroFile: 'oni/oni-2001-hero.webp'
  },
  'claw': {
    file: 'claw/claw-1997-cover-horizontal.webp',
    heroFile: 'claw/claw-1997-hero.webp'
  },
  'space-crusade': { file: 'space-crusade/space-crusade-1992-cover-1.webp' },
  'space-hulk': { file: 'space-hulk/space-hulk-cover-2.png' },
  'hercules-action-game': {
    file: 'hercules-action-game/hercules-cover-2.webp'
  },
  'tarzan-action-game': {
    file: 'tarzan-action-game/tarzan-cover-2.webp',
    position: 'right center'
  },
  'hp1-sorcerers-stone': {
    file: 'hp1-sorcerers-stone/harry-potter-1-cover-3.webp'
  },
  'hp2-chamber-of-secrets': {
    file: 'hp2-chamber-of-secrets/harry-potter-2-cover-2.webp'
  },
  'hp3-prisoner-of-azkaban': {
    file: 'hp3-prisoner-of-azkaban/harry-potter-3-hero.webp'
  },
  'hp4-goblet-of-fire': {
    file: 'hp4-goblet-of-fire/harry-potter-4-cover-3.webp'
  },
  'hp5-order-of-the-phoenix': {
    file: 'hp5-order-of-the-phoenix/harry-potter-5-cover-3.webp'
  },
  'hp6-half-blood-prince': {
    file: 'hp6-half-blood-prince/harry-potter-6-cover-2.webp'
  },
  'hp7-deathly-hallows-part-1': {
    file: 'hp7-deathly-hallows-part-1/harry-potter-7-part-1-cover-2.webp'
  },
  'hp8-deathly-hallows-part-2': {
    file: 'hp8-deathly-hallows-part-2/harry-potter-7-part-2-cover-2.webp'
  },
  'pes2013-copa-movistar-pack': {
    file: 'pes2013-copa-movistar-pack/copa-movistar.webp',
    fit: 'contain',
    logo: true
  }
}

export const coverFor = (slug: string): PreservationCover | undefined => {
  const cover = COVERS[slug]
  const image = cover
    ? coverModules[`../static/images/preservation/${cover.file}`]
    : undefined
  if (!image) return undefined
  const heroImage = cover.heroFile
    ? coverModules[`../static/images/preservation/${cover.heroFile}`] ?? image
    : image
  return {
    image,
    heroImage,
    fit: cover.fit,
    position: cover.position,
    heroFit: cover.heroFit,
    logo: cover.logo
  }
}
