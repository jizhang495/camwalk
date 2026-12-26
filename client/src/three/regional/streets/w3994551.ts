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
const red = 'brick:#a56450'
const chalk = '#f0ebe4'
const slate = 'slate:#66696d'
const court = {
  floors: 2,
  roof: 'hip',
  wall: red,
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
      'w192259387',
      'councilFlats',
      {
        ...court,
        front: 28,
        eaves: 5.5,
        ridge: 8.1,
        // The narrow centre faces the court with long returns in both
        // directions. The small drum stands out towards Mount Pleasant.
        bars: [
          { at: [-52.01, -32.85, -6.52, 6.21] },
          { at: [-33.61, -18.65, -8.34, 1.89], ridge: 7.73 },
          { at: [-19.32, 0.23, -5.53, 7.12], ridge: 8.03 },
          { at: [-0.67, 30.78, -0.21, 12.38], ridge: 8.1 },
          { at: [17.31, 30.08, 5.74, 31.13], ridge: 8.1 },
          { at: [23.97, 30.83, -11.05, 8.24], ridge: 7.87 },
          { at: [29.27, 31.94, -5.35, 0.04], ridge: 6.59 },
          { at: [29.45, 33.74, 3.76, 8.14], ridge: 6.8 },
          { turret: [29.54, 1.87, 4.61], sides: 10, ridge: 8.3 },
        ],
        bands: [[2.72, 0.126, 'brick:#854939']],
        door: '#374e42',
        walls: {
          28: ['wwgWWgww', 'wwDWWDww'],
          29: ['wWs'],
          31: ['w'],
          11: ['WwWgWwW', 'WwWDWwW'],
          12: ['wWw'],
          13: ['wwnww'],
          14: ['WwwWw'],
          16: ['wWWwW'],
          18: ['wnnw'],
          20: ['WwwWw'],
          21: ['wnw'],
          22: ['wWwnw'],
          24: ['WgsW', 'WDsW'],
          26: ['WwWwW'],
          3: ['n'],
          4: ['n'],
          5: ['n'],
          6: ['n'],
          7: ['n'],
        },
      },
    ],
    [
      'w1362880010',
      'councilFlats',
      {
        ...court,
        front: 11,
        eaves: 5.7,
        ridge: 7.1,
        wall: 'brick:#a86c55',
        bars: [{ at: [-0.12, 20.41, -0.06, 13.03] }, { at: [18.54, 39.71, 4.77, 17.68], ridge: 7.1 }],
        bands: [[2.83, 0.176, 'gault:#c4ab83']],
        door: '#414e5a',
        walls: { 11: ['WwsgwW', 'WwsDwW'], 1: ['WwWwW'], 4: ['Ww'], 7: ['wwgww', 'wwDww'], 9: ['wWwWw'] },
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
