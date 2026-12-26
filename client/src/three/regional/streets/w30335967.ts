import type { StreetStudy } from '../streetStudies'
import type { BlockOptions } from '../homeBlocks'

// The turn from Albion Row to Lady Margaret and Haymarket Roads. Small
// gault homes with turned wings and a single mapped retail unit. The two
// fronts of the middle pair stand forward of the wings by one metre.
// OSM 774e0cc2a and EA 1 m survey. Keep the recorded one-storey houses,
// allowing loft lights below their high sampled ridges. The shop cornice,
// roof height on Haymarket Road, materials and openings are estimates.
// No name or advertising without a dated shopfront photograph.
const gault = 'gault:#bcac88'
const pale = 'painted:#e8e5db'
const slate = 'slate:#5e6369'
const dark = '#383c39'
const cottages = {
  wall: gault,
  roof: 'gable',
  ridges: 'along',
  floors: 1,
  eaves: 3.62,
  ridge: 6.9,
  cover: slate,
  glazing: 'bars',
  frame: '#ebe9e2',
  gutter: dark,
  lintel: 'gault:#aa9269',
  sill: '#e4dac4',
  door: '#34413f',
  canopy: 'none',
  ground: 3.35,
  head: 2.59,
  usual: ['s'],
  paths: false,
  pitch: 2.43,
} satisfies BlockOptions

export default {
  homes: [
    {
      type: 'lintelRow',
      road: 'w3994562',
      edge: 1,
      depth: 8.21,
      eaves: 5.53,
      ridge: 7.19,
      wall: gault,
      cover: slate,
      panes: [2, 2],
      rear: [4.71, 5.93, 'gable'],
      outrigger: false,
      garden: 'open',
      drive: 'none',
      plot: 1.24,
      homes: [['w147549436', 'L', { paint: '#374c41' }]],
    },
    {
      type: 'plainRow',
      road: 'w3792616',
      edge: 6,
      depth: 7.5,
      eaves: 5.5,
      ridge: 7.3,
      wall: gault,
      cover: slate,
      coat: pale,
      panes: [3, 2],
      lower: [[0.68, 1.16, 1]],
      upperWindows: [
        [0.27, 0.82, 1],
        [0.71, 1.06, 1],
      ],
      outrigger: false,
      side: [4.16, 5.42, 'gable'],
      rear: [4.5, 5.92, 'cross'],
      garden: 'wall',
      gardenWall: gault,
      plot: 1.87,
      drive: 'none',
      homes: [['w147549448', 'R', { paint: '#623e36' }]],
    },
  ],
  blocks: [
    [
      'w147549450',
      'store',
      {
        front: 1,
        eaves: 3.43,
        ridge: 3.43,
        parapet: 0.21,
        wall: 'painted:#ded1ba',
        bands: [[2.81, 0.39, 'board:#304447']],
        frame: '#304447',
        door: '#293b3d',
        head: 2.45,
        canopy: 'none',
        walls: { 1: ['Xd'], 2: ['X'], 3: ['s'] },
        widths: { 1: [2.11, 1.18] },
      },
    ],
    [
      'w147549444',
      'councilFlats',
      {
        ...cottages,
        front: 6,
        eaves: 3.46,
        bars: [{ at: [-0.1, 3.79, -0.03, 8.11] }, { at: [-2.61, 1, 0.88, 5.56], ridge: 5.49 }],
        walls: { 6: ['wd'], 3: ['w'], 0: ['n'] },
        dormers: [3.81, 0.86, 1.04],
        stacks: [[2.94, 4.03, 3]],
      },
    ],
    [
      'w147549437',
      'councilFlats',
      {
        ...cottages,
        front: 4,
        door: '#704438',
        wall: pale,
        bars: [{ at: [-0.06, 4.29, -0.09, 8.14] }, { at: [3.37, 7.84, 1.02, 5.8], ridge: 5.62 }],
        walls: { 4: ['dw'], 6: ['w'], 7: ['nw'], 2: ['ws'] },
        dormers: [4.22, 0.94, 1.17],
        stacks: [[0.83, 4.03, 3]],
      },
    ],
  ],
} satisfies StreetStudy
