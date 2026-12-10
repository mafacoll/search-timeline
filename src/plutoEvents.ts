import type { TimelineEvent } from './types'

export const plutoEvents: TimelineEvent[] = [
  {
    id: 'discovery',
    date: '1930-02-18',
    title: 'Pluto is discovered',
    description: 'Clyde Tombaugh finds Pluto at Lowell Observatory.',
    source: { title: 'Wikipedia: Pluto', url: 'https://en.wikipedia.org/wiki/Pluto' },
  },
  {
    id: 'charon',
    date: '1978-06-22',
    title: 'Charon is discovered',
    description: 'Charon was discovered by United States Naval Observatory astronomer James Christy.',
    source: { title: 'Wikipedia: Charon (moon)', url: 'https://en.wikipedia.org/wiki/Charon_(moon)' },
  },
  {
    id: 'reclassification',
    date: '2006-08-24',
    title: 'Pluto becomes a dwarf planet',
    description: 'The International Astronomical Union defines "planet".',
    source: { title: 'Wikipedia: IAU definition of planet', url: 'https://en.wikipedia.org/wiki/IAU_definition_of_planet' },
  },
  {
    id: 'flyby',
    date: '2015-07-14',
    title: 'New Horizons flies past Pluto',
    description: 'The NASA probe makes its closest approach.',
    source: { title: 'Wikipedia: New Horizons', url: 'https://en.wikipedia.org/wiki/New_Horizons' },
  },
]