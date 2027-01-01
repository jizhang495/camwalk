import type { BlockOptions, BlockRow } from '../homeBlocks'
import type { StreetStudy } from '../streetStudies'

// Maccreanor Lavington and Witherford Watson Mann, Ryle Yard.
// David Grandorge's views of the north corner and of the red entrance
// from Ridgeway Corner, published 6 March 2018. The house and apartment
// plans on the same page give the stairs and access galleries.
// https://architecturetoday.co.uk/ryle-yard/
// https://atlive-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/ML-and-WWM-Ryle-Yard-Drawings-AT.pdf
// EA 11 Dec 2019: w583164336 16.5–17.5 m, w501347122 10.4 m,
// w501347120 16.7 m. The long terrace steps up only at its south end.
// Estimate opening widths, glazing divisions and the height of the
// four-storey return where the 2019 survey misses w583164335.
const stock = {
  wall: 'brick:#dbcbb2:#c3b296:0.65',
  base: 'brick:#c8b396:#b5a182:0.64',
  door: '#4c433b',
  slab: '#d4c5aa',
  panel: 'zinc:#938069',
  trim: '#a18e78',
  frame: '#493e34',
  sill: '#a7957c',
  rail: '#433731',
  canopy: 'none',
  parapet: 0.53,
  head: 2.69,
  piers: 0,
  glazing: 'plain',
  sizes: { F: [1.24, 2.32, 2], J: [1.22, 2.31, 2], w: [1.41, 1.86, 1] },
  paths: false,
} satisfies BlockOptions

// Two ranges share five storeys on Veteran Oak Gardens. The datum
// rises by 49 cm at their joint so match floor and roof levels in world
// metres. The gallery soffits and the pale concrete frame on the street
// are continued in places/ryleYard.ts.
// https://www.maccreanorlavington.com/work/detail/nw-cambridge-ryle-yard/
const north = {
  ...stock,
  wall: 'brick:#d5c7b2:#beaf97:0.72',
  base: 'brick:#cdc1ad:#bdb29e:0.74',
  floors: 5,
  levels: [33.1, 33.1],
  storey: 3.16,
  head: 2.56,
  parapet: 0.47,
  bands: [[16.41, 0.12, 'render:#ddcfb8']],
  sizes: { ...stock.sizes, F: [1.61, 2.26, 2], J: [1.65, 2.27, 2], D: [1.36, 2.48, 2], n: [0.9, 2.24, 1] },
} satisfies BlockOptions

// WWM's end block. The stair behind the red recess looks into the
// yard, the screened cycle room onto Ridgeway Corner. The local place
// draws this upper block over the measured cutback and locked lobby.
// https://wwmarchitects.co.uk/projects/northwest-cambridge
export const south: BlockRow = [
  'w501347120',
  'cityFlats',
  {
    ...stock,
    front: 0,
    floors: 5,
    ground: 3.39,
    storey: 3.08,
    eaves: 16.51,
    ridge: 16.51,
    head: 2.78,
    parapet: 0.84,
    bands: [
      [3.02, 0.31, 'render:#dac7b0'],
      [15.78, 0.7, 'render:#e1d5be'],
    ],
    widths: {
      0: [2.22, 1.86, 2.2, 2.61, 1.72, 2.35, 2.35, 1.81, 2.36, 2.26, 1.86, 2.33, 2.43],
      11: [3.18, 2.09, 1.95, 2.17, 2.87, 2.05],
    },
    walls: {
      0: ['FJJJFFJJFJJJF', '.............'],
      1: ['.'],
      2: ['Fw', 'FL'],
      3: ['s', '.'],
      4: ['g', 'D'],
      5: ['s', '.'],
      6: ['F', 'L'],
      7: ['s', '.'],
      8: ['RRR', 'gDL'],
      9: ['wF', 'wF'],
      10: ['.'],
      11: ['JFJJFJ', '......'],
    },
    recesses: { 0: { deep: 0.26, sill: 0.004 }, 11: { deep: 0.26, sill: 0.004 } },
    clad: { 8: ['ppp', 'ppp'], 9: ['pp', 'pp'] },
    finishes: { p: 'brick:#71463f:#643b3b:0.65' },
  },
]

export default {
  blocks: [
    [
      'w583164336',
      'cityFlats',
      {
        ...north,
        front: 2,
        ground: 3.5,
        widths: { 0: [4.14, 4.13, 4.28, 4.37], 2: [5.15, 4.02, 4.02, 4.17], 3: [3.11, 4.54, 1.85] },
        walls: {
          0: ['AAAA', 'FFFF'],
          1: ['.'],
          2: ['JJJJ', 'FDFD'],
          3: ['Jn.', 'FF.'],
        },
      },
    ],
    [
      'w583164335',
      'cityFlats',
      {
        ...north,
        front: 0,
        ground: 3.01,
        usual: ['.'],
        // One lower bay precedes the change of direction. Keep the
        // wall against w583164336 blank along the party line.
        bars: [{ at: [-1, 19.62, -5, 11] }, { at: [-1, 35, -5, 11], eaves: 12.97, ridge: 12.97 }],
        bands: [[15.91, 0.12, 'render:#ddcfb8']],
        widths: {
          0: [4, 4, 4, 4, 3.62, 2.07],
          1: [3.83, 4.68],
          2: [3.26, 2.84, 3.2],
          4: [3.9, 4.08, 4.08, 4.08, 4.08, 2.91],
        },
        walls: {
          0: ['AAAAAA', 'FFFFFw'],
          1: ['A.', 'F.'],
          2: ['.n.', '.F.'],
          3: ['JFF', 'FFw'],
          4: ['JJJJJJ', 'FDFDFD'],
          5: ['.'],
        },
      },
    ],
    [
      'w501347122',
      'cityFlats',
      {
        ...stock,
        front: 3,
        ground: 3.26,
        storey: 3.08,
        floors: 5,
        levels: [32.52, 32.52],
        usual: ['.'],
        // The two left windows in Grandorge's frontal photograph of 8A
        // sit above this terrace. Three storeys elsewhere, as mapped.
        bars: [{ at: [62.71, 68, -1, 13] }, { at: [-1, 68, -1, 13], eaves: 10.04, ridge: 10.04 }],
        parapet: 0.41,
        bands: [
          [3.05, 0.17, 'render:#d6c2a3'],
          [15.67, 0.72, 'render:#e1d5be'],
        ],
        widths: {
          1: [
            2.12, 2.22, 3.05, 2.87, 2.96, 3.13, 3.04, 2.87, 3.08, 4.34, 4.22, 4.09, 4.14, 4.23, 4.07, 4.1, 4.16,
            4.14, 4.22,
          ],
          3: [
            4.22, 4.14, 4.16, 4.1, 4.07, 4.23, 4.14, 4.09, 4.22, 4.34, 3.08, 2.87, 3.04, 3.13, 2.96, 2.87, 3.05,
            2.22, 2.12,
          ],
        },
        walls: {
          0: ['.'],
          1: ['wwFwFwFwwFwFsFwwFww', 'wFFwDwFwwDwFwFwDwFw'],
          2: ['FFw', 'FLw'],
          3: ['JJJJJJJJJJFJFJFJFFF', 'FFDFwFFDFwDFFDwFFWW'],
        },
        sizes: { ...stock.sizes, W: [1.78, 2.51, 2], D: [1.43, 2.69, 2] },
        recesses: { 3: { deep: 0.24, sill: 0.02 }, 1: { deep: 0.17, sill: 0.025 } },
      },
    ],
  ],
} satisfies StreetStudy
