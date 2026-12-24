import { coverFor } from './preservationCovers'

type GuideFrontmatter = {
  title: string
  pubDate: string
  description: string
  minutesRead: string
  tags: string[]
}

type Guide = {
  frontmatter: GuideFrontmatter
  url: string
  slug: string
}

const guides = await Promise.all(
  Object.entries(import.meta.glob<Guide>('../pages/preservation/*.md')).map(
    ([path, loader]) =>
      loader().then(post => ({
        ...post,
        slug: path.replace('../pages/preservation/', '').replace('.md', '')
      }))
  )
)

export const SERIES = [
  {
    short: 'Order Up!!',
    title: 'Order Up!! (2012, PS3)',
    description:
      'The 2012 PS3 cooking and restaurant-management game, preserved and playable on real hardware.',
    repo: {
      href: 'https://github.com/AnthonyLzq/order-up-ps3-preservation',
      label: 'order-up-ps3-preservation'
    },
    mirror: {
      href: 'https://archive.org/details/order-up-ps3-preservation-pack',
      label: 'Archive.org'
    },
    games: [],
    match: (slug: string) => slug.startsWith('order-up')
  },
  {
    short: 'Crazy Taxi',
    title: 'Crazy Taxi (1999-2002)',
    description:
      "Sega's arcade driving classic, ported to Windows in 2002 and playable again on handhelds.",
    repo: {
      href: 'https://github.com/AnthonyLzq/crazy-taxi-pc-preservation',
      label: 'crazy-taxi-pc-preservation'
    },
    mirror: {
      href: 'https://archive.org/details/crazy-taxi-pc-preservation-pack',
      label: 'Archive.org'
    },
    games: [],
    match: (slug: string) => slug.startsWith('crazy-taxi')
  },
  {
    short: 'Madagascar',
    title: 'Madagascar (2005, Windows)',
    description:
      'The 2005 DreamWorks film tie-in from Toys for Bob and Beenox, playable again on handhelds.',
    repo: {
      href: 'https://github.com/AnthonyLzq/madagascar-pc-preservation',
      label: 'madagascar-pc-preservation'
    },
    mirror: {
      href: 'https://archive.org/details/madagascar-pc-preservation-pack',
      label: 'Archive.org'
    },
    games: [],
    match: (slug: string) => slug.startsWith('madagascar')
  },
  {
    short: 'BIONICLE',
    title: 'BIONICLE series (2001-2007)',
    description:
      'Seven preserved games of the Mata Nui saga: Quest for the Toa (GBA), The Legend of Mata Nui (2001), Matoran Adventures (GBA), The Game (2003), Maze of Shadows (GBA), Heroes (2006) and Challenge (J2ME).',
    order: [
      'bionicle-quest-for-the-toa',
      'bionicle-lomn',
      'bionicle-matoran-adventures',
      'bionicle-the-game',
      'bionicle-maze-of-shadows',
      'bionicle-heroes',
      'bionicle-challenge'
    ],
    repo: null,
    mirror: null,
    games: [
      {
        label: 'Quest for the Toa (2001, GBA)',
        repo: {
          href: 'https://github.com/AnthonyLzq/bionicle-quest-for-the-toa-gba-preservation',
          label: 'bionicle-quest-for-the-toa-gba-preservation'
        },
        mirror: {
          href: 'https://archive.org/details/bionicle-qftt-gba-preservation-pack',
          label: 'Archive.org'
        }
      },
      {
        label: 'The Legend of Mata Nui (2001)',
        repo: {
          href: 'https://github.com/AnthonyLzq/bionicle-lomn-pc-preservation',
          label: 'bionicle-lomn-pc-preservation'
        },
        mirror: {
          href: 'https://archive.org/details/bionicle-lomn-pc-preservation-pack',
          label: 'Archive.org'
        }
      },
      {
        label: 'Matoran Adventures (2002, GBA)',
        repo: {
          href: 'https://github.com/AnthonyLzq/bionicle-matoran-adventures-gba-preservation',
          label: 'bionicle-matoran-adventures-gba-preservation'
        },
        mirror: {
          href: 'https://archive.org/details/bionicle-matoran-adventures-gba-preservation-pack',
          label: 'Archive.org'
        }
      },
      {
        label: 'The Game (2003)',
        repo: {
          href: 'https://github.com/AnthonyLzq/bionicle-the-game-pc-preservation',
          label: 'bionicle-the-game-pc-preservation'
        },
        mirror: {
          href: 'https://archive.org/details/bionicle-the-game-pc-preservation-pack',
          label: 'Archive.org'
        }
      },
      {
        label: 'Maze of Shadows (2004-2005, GBA)',
        repo: {
          href: 'https://github.com/AnthonyLzq/bionicle-maze-of-shadows-gba-preservation',
          label: 'bionicle-maze-of-shadows-gba-preservation'
        },
        mirror: {
          href: 'https://archive.org/details/bionicle-maze-of-shadows-gba-preservation',
          label: 'Archive.org'
        }
      },
      {
        label: 'Heroes (2006)',
        repo: {
          href: 'https://github.com/AnthonyLzq/bionicle-heroes-pc-preservation',
          label: 'bionicle-heroes-pc-preservation'
        },
        mirror: {
          href: 'https://archive.org/details/bionicle-heroes-pc-preservation-pack',
          label: 'Archive.org'
        }
      },
      {
        label: 'Challenge (2007, J2ME)',
        repo: {
          href: 'https://github.com/AnthonyLzq/bionicle-challenge-j2me-preservation',
          label: 'bionicle-challenge-j2me-preservation'
        },
        mirror: {
          href: 'https://archive.org/details/bionicle-challenge-j2me-preservation-pack',
          label: 'Archive.org'
        }
      }
    ],
    match: (slug: string) => slug.startsWith('bionicle')
  },
  {
    short: 'Oni',
    title: 'Oni (2001, Windows)',
    description:
      "Bungie West's 2001 third-person action game, running again on handhelds through the Anniversary Edition mod.",
    repo: {
      href: 'https://github.com/AnthonyLzq/oni-pc-preservation',
      label: 'oni-pc-preservation'
    },
    mirror: {
      href: 'https://archive.org/details/oni-pc-preservation-pack',
      label: 'Archive.org'
    },
    games: [],
    match: (slug: string) => slug.startsWith('oni')
  },
  {
    short: 'Claw',
    title: 'Claw (1997, Windows)',
    description:
      'Monolith\'s 1997 pirate platformer, running again on handhelds with dgVoodoo 2 and a Steam Input layout.',
    repo: {
      href: 'https://github.com/AnthonyLzq/claw-pc-preservation',
      label: 'claw-pc-preservation'
    },
    mirror: {
      href: 'https://archive.org/details/claw-pc-preservation-pack',
      label: 'Archive.org'
    },
    games: [],
    match: (slug: string) => slug.startsWith('claw')
  },
  {
    short: 'Warhammer 40K',
    title: 'Warhammer 40,000 PC series (1992-1993)',
    description:
      'Space Crusade (1992) and Space Hulk (1993), two Warhammer 40,000 DOS classics running again on handhelds through DOSBox Staging.',
    repo: null,
    mirror: null,
    games: [
      {
        label: 'Space Crusade',
        repo: {
          href: 'https://github.com/AnthonyLzq/space-crusade-pc-preservation',
          label: 'space-crusade-pc-preservation'
        },
        mirror: {
          href: 'https://archive.org/details/space-crusade-pc-preservation-pack',
          label: 'Archive.org'
        }
      },
      {
        label: 'Space Hulk',
        repo: {
          href: 'https://github.com/AnthonyLzq/space-hulk-pc-preservation',
          label: 'space-hulk-pc-preservation'
        },
        mirror: {
          href: 'https://archive.org/details/space-hulk-pc-preservation-pack-v2',
          label: 'Archive.org'
        }
      }
    ],
    match: (slug: string) =>
      slug.startsWith('space-crusade') || slug.startsWith('space-hulk')
  },
  {
    short: 'Disney classics',
    title: 'Disney classics: Hercules (1997) and Tarzan (1999)',
    description:
      'Eurocom DirectDraw/Glide-era engine family for Hercules (1997) and Tarzan (1999).',
    repo: {
      href: 'https://github.com/AnthonyLzq/disney-classics-pc-preservation',
      label: 'disney-classics-pc-preservation'
    },
    mirror: {
      href: 'https://archive.org/details/disney-classics-pc-preservation-pack',
      label: 'Archive.org'
    },
    games: [],
    match: (slug: string) =>
      slug.startsWith('hercules') || slug.startsWith('tarzan')
  },
  {
    short: 'Harry Potter PC',
    title: 'Harry Potter PC series (2001-2011)',
    description: 'Three engine generations across the 8-game saga (2001-2011).',
    repo: {
      href: 'https://github.com/AnthonyLzq/harry-potter-pc-preservation',
      label: 'harry-potter-pc-preservation'
    },
    mirror: {
      href: 'https://archive.org/details/harry-potter-pc-preservation-pack',
      label: 'Archive.org'
    },
    games: [],
    match: (slug: string) => slug.startsWith('hp')
  },
  {
    short: 'PES 2013',
    title: 'PES 2013 (PS3): Copa Movistar 2013',
    description: 'Copa Movistar 2013 Peruvian league pack for BLUS31029 (PS3).',
    repo: {
      href: 'https://github.com/AnthonyLzq/pes2013-ps3-copa-movistar-pack',
      label: 'pes2013-ps3-copa-movistar-pack'
    },
    mirror: {
      href: 'https://archive.org/details/pes-2013-ps3-copa-movistar-2013-pack-blus31029',
      label: 'Archive.org'
    },
    games: [],
    match: (slug: string) => slug.startsWith('pes')
  }
].map(series => ({
  ...series,
  guides: guides
    .filter(guide => series.match(guide.slug))
    .sort((a, b) => {
      const order = 'order' in series ? series.order : undefined
      if (order) {
        const ia = order.indexOf(a.slug)
        const ib = order.indexOf(b.slug)
        if (ia !== -1 || ib !== -1) {
          return (ia === -1 ? order.length : ia) - (ib === -1 ? order.length : ib)
        }
      }
      return a.slug.localeCompare(b.slug)
    })
    .map(guide => ({ ...guide, cover: coverFor(guide.slug) }))
}))

export const slugify = (value: string) =>
  value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '')
