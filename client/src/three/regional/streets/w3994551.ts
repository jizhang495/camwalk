import type { StreetStudy } from '../streetStudies'
import type { BlockOptions } from '../homeBlocks'

// Shelly Row recreation ground. The 2012 Castle and Victoria Road
// conservation appraisal (pp.17–18) describes the red brick of Storey's
// House, the two-storey scale of the neighbouring gardens, the Albion
// Yard flats and the holdings on Mount Pleasant. Estimate the windows,
// door colours, tilt of each roof and subdivisions. Preserve the much
// taller EA 1 m roof pair at the Albion Yard steps. The little building
// beside them has a single floor. Mapped OSM corners at 774e0cc2a.
// https://www.greatercambridgeplanning.org/media/4eqbltno/castle-and-victoria-road-conservation-area-appraisal-2012_with-addendum-2013.pdf#page=19
const chalk = '#f0ebe4'
const slate = 'slate:#66696d'
const court = {
  floors: 2,
  roof: 'hip',
  wall: 'brick:#a86c55',
  cover: 'plain:#685551',
  glazing: 'top',
  frame: chalk,
  trim: chalk,
  gutter: '#3b3a3a',
  lintel: 'brick:#8e5142',
  sill: '#d8ceb8',
  head: 2.27,
  door: '#485354',
  canopy: 'hood',
  pitch: 3.6,
  usual: ['Ww'],
  sizes: { W: [1.83, 1.28, 3] },
  paths: false,
} satisfies BlockOptions
const yard = {
  roof: 'gable',
  wall: 'gault:#b8ae9a',
  cover: slate,
  floors: 3,
  frame: chalk,
  sill: '#d4cdbf',
  glazing: 'top',
  door: '#3d494e',
  gutter: '#374144',
  pitch: 2.91,
  head: 2.33,
  usual: ['ws'],
  canopy: 'none',
  paths: false,
} satisfies BlockOptions

export default {
  blocks: [
    [
      'w1362880010',
      'councilFlats',
      {
        ...court,
        front: 11,
        // The ground rises 1.22 m above the median along the rear. Raise
        // the first-floor line and use high lights along the uphill return.
        eaves: 5.91,
        ridge: 7.1,
        ground: 3.19,
        head: 2.72,
        sizes: { W: [1.83, 1.27, 3], s: [1.56, 0.94, 2] },
        bars: [{ at: [-0.12, 20.41, -0.06, 13.03] }, { at: [18.54, 39.71, 4.77, 17.68], ridge: 7.1 }],
        bands: [[3.19, 0.176, 'gault:#c4ab83']],
        door: '#414e5a',
        walls: {
          11: ['WwsgwW', 'WwsDwW'],
          1: ['WwWwW'],
          4: ['Ww'],
          7: ['wwgww', 'wwDww'],
          9: ['wWwWw', 'wwsss'],
          10: ['WwW', 'ssw'],
        },
      },
    ],
    [
      'w192260760',
      'councilFlats',
      {
        ...yard,
        front: 1,
        eaves: 3.1,
        ridge: 4.8,
        floors: 1,
        roof: 'hip',
        walls: { 1: ['WdwW'], 2: ['sw'], 3: ['wws'] },
        door: '#55523e',
      },
    ],
    [
      'w192260763',
      'councilFlats',
      {
        ...yard,
        front: 3,
        eaves: 8.4,
        ridge: 11,
        ridges: 'along',
        walls: { 3: ['wwww', 'wdww'], 0: ['wn'], 2: ['wW'] },
        bands: [[2.84, 0.155, 'gault:#a09883']],
        door: '#654a3e',
      },
    ],
    [
      'w147984450',
      'councilFlats',
      {
        ...yard,
        front: 2,
        eaves: 8.3,
        ridge: 10.9,
        ridges: 'across',
        walls: { 2: ['wn', 'wd'], 0: ['nw'] },
        door: '#3c514b',
      },
    ],
  ],
} satisfies StreetStudy
