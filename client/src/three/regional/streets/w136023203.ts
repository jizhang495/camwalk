import type { StreetStudy } from '../streetStudies'
import type { BlockOptions } from '../homeBlocks'

// Both sides of the court behind upper Castle Street. The Shelly Gardens
// flats and nearby cottages are treated separately in the Castle and
// Victoria Road appraisal (2012, pp.17–18). OSM has no confirmed tenancies.
// https://www.greatercambridgeplanning.org/media/4eqbltno/castle-and-victoria-road-conservation-area-appraisal-2012_with-addendum-2013.pdf#page=18
// OSM stepped plans at 774e0cc2a, EA 1 m roof heights. Where samples are
// missing use adjacent eaves for the north and south wings of the court.
// The windows, materials, subdivision, rear wings and doors are estimates.
const garden = {
  floors: 2,
  roof: 'hip',
  wall: 'gault:#bda37e',
  cover: 'plain:#6f5950',
  glazing: 'top',
  frame: '#e7e6dc',
  gutter: '#3d4143',
  door: '#32454b',
  head: 2.57,
  canopy: 'hood',
  usual: ['ws'],
  pitch: 3.25,
  lintel: 'brick:#97634e',
  bands: [[3.29, 0.14, 'brick:#915f4b']],
  paths: false,
} satisfies BlockOptions
const stock = 'gault:#beaa88'
const slate = 'slate:#63666b'

export default {
  blocks: [
    [
      'w192250814',
      'councilFlats',
      {
        ...garden,
        front: 11,
        eaves: 7.3,
        ridge: 8.8,
        bars: [
          { at: [-0.06, 8.84, -0.06, 12] },
          { at: [-1.61, 3.84, 5.48, 12], ridge: 8.22 },
          { at: [4.19, 16.53, 15.25, 22.49], ridge: 8.51 },
          { at: [3.73, 9.17, 10.6, 17.6], ridge: 8.16 },
        ],
        walls: { 11: ['WnW', 'WDW'], 8: ['nw'], 5: ['WWw'], 0: ['wnwWw'], 1: ['.'] },
      },
    ],
    [
      'w192250813',
      'councilFlats',
      {
        ...garden,
        front: 6,
        eaves: 7.1,
        ridge: 9.12,
        bars: [{ at: [0, 9.5, 0, 9.21] }, { at: [2.83, 9.42, 6.55, 21.62], ridge: 8.86 }],
        walls: { 6: ['wJw', 'wDw'], 5: ['WnW'], 0: ['Wwwsww'], 3: ['.'], 2: ['w'] },
      },
    ],
    [
      'w965374920',
      'councilFlats',
      {
        ...garden,
        front: 1,
        eaves: 6.85,
        ridge: 8.86,
        roof: 'gable',
        ridges: 'along',
        walls: { 1: ['wW', 'dW'], 0: ['.'], 2: ['nw'] },
      },
    ],
    [
      'w192250812',
      'councilFlats',
      {
        ...garden,
        front: 1,
        eaves: 7.1,
        ridge: 9.2,
        roof: 'gable',
        ridges: 'along',
        walls: { 1: ['Wwn', 'Wwd'], 5: ['ww'], 4: ['.'], 0: ['.'] },
      },
    ],
    // Cottages on the opposite side of Castle Street. Roof bars join
    // across the bend in the footway and turn into the short return.
    [
      'w127812943',
      'councilFlats',
      {
        front: 5,
        roof: 'gable',
        eaves: 5,
        ridge: 7.1,
        floors: 2,
        bars: [
          { edge: 4, deep: 7.26, more: [0, 0.72] },
          { edge: 5, deep: 7.14, more: [0.58, 1.36] },
          { edge: 6, deep: 7.91, more: [1.26, 0.14], ridge: 7.16 },
        ],
        wall: stock,
        cover: slate,
        glazing: 'bars',
        frame: '#f1ede5',
        gutter: '#3d3c37',
        head: 2.15,
        sizes: { w: [1.07, 1.32, 1] },
        pitch: 2.71,
        usual: ['ws'],
        walls: { 4: ['w.w.', 'wddw'], 5: ['w.w.', 'wddw'], 6: ['w.w.', 'wddw'], 7: ['.n.'], 3: ['.n.'] },
        door: '#48504e',
        canopy: 'none',
        lintel: 'gault:#a7936f',
        stacks: [
          [-5.27, 4, 4],
          [5.58, 3.5, 4],
          [15.61, 5.47, 4],
        ],
        paths: false,
      },
    ],
    [
      'w127812952',
      'councilFlats',
      {
        front: 2,
        roof: 'gable',
        eaves: 4.96,
        ridge: 6.43,
        floors: 2,
        wall: stock,
        cover: slate,
        glazing: 'bars',
        head: 2.14,
        gutter: '#433e39',
        walls: { 2: ['wnw', 'wdw'], 0: ['ws'], 1: ['.'], 3: ['n'] },
        canopy: 'none',
        door: '#653e37',
        paths: false,
      },
    ],
  ],
} satisfies StreetStudy
