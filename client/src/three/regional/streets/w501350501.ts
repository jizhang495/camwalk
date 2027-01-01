import type { BlockOptions } from '../homeBlocks'
import type { StreetStudy } from '../streetStudies'

// Ridgeway Corner. Stanton Williams, Lot 2: buff plinth, horizontal
// stone ledges and a grid of pale brick above the plinth. RIBA East,
// 2021, and the masonry contractor distinguish the piers from the ledges.
// https://www.ribaj.com/buildings/regional-awards-shortlist-2020-east-stanton-williams-key-worker-housing-eddington-cambridge/
// https://pmwhitlockltd.co.uk/lot-2-north-west-cambridge-development/
// https://jlg-london.com/Eddington-Cambridge
// EA flight 11 Dec 2019 gives 18.1 m to the roof of 2B and 15.3–18.9
// for 2C. Treat the high point on 2C as rooftop plant above its five
// mapped storeys. Counts on the service fronts, entrances and roof
// details are estimates. See eddingtonShops for the five retail bays.
const stone = {
  wall: 'gault:#dcd9cd',
  base: 'gault:#c4b395',
  panel: 'zinc:#89877d',
  frame: '#544f48',
  trim: '#aaa593',
  sill: '#d8cfb7',
  slab: '#d6ceba',
  rail: '#837862',
  door: '#524b42',
  piers: 0.12,
  head: 2.62,
  glazing: 'plain',
  parapet: 0.38,
  sizes: { F: [1.43, 2.36, 2], J: [1.86, 2.33, 2], P: [1.38, 2.24, 2] },
  paths: false,
} satisfies BlockOptions

export default {
  blocks: [
    [
      'w501347107',
      'cityFlats',
      {
        ...stone,
        front: 1,
        floors: 5,
        eaves: 15.3,
        ridge: 15.3,
        bands: [
          [3.12, 0.15, 'render:#e6e0cf'],
          [6.14, 0.15, 'render:#e6e0cf'],
          [9.16, 0.15, 'render:#e6e0cf'],
          [12.18, 0.15, 'render:#e6e0cf'],
        ],
        walls: {
          0: ['FFRP', 'FDFP'],
          1: ['FRFPJFgFPJ', 'FFFPFFDFFF'],
          2: ['JFPF', 'FFLF'],
          3: ['JFFFPRFFPJ', 'FFFPLFFFPF'],
        },
        plant: [
          [12.1, 7.3, 6.25, 4.8, 3.6],
          [20, 7.3, 4.45, 3.5, 1.21],
        ],
      },
    ],
    [
      'w1265651365',
      'cityFlats',
      {
        ...stone,
        // Bidwells 341190, views 3–6. The western end turns forward above
        // the first two shops. A brick parapet encloses the broad terrace
        // over the rest. The upper rails stand behind its coping.
        // https://homes.bidwells.co.uk/properties/eddington-cambridge-cb3-0qz/341190/
        // RIBA's typical floor puts the return at 239/661 of the front
        // and the terrace at 203/367 of the depth, counting four openings
        // south, one east, eleven north, six west, and seven over the deck.
        // https://www.riba.org/media/b1sdppwf/east_2021_keyworker_typical_plan.jpg
        front: 0,
        floors: 5,
        ground: 4.4,
        eaves: 17.72,
        ridge: 17.72,
        bars: [
          { at: [-1, 16.32, -1, 26] },
          { at: [-1, 46, 13.55, 26] },
          { at: [-1, 46, -1, 26], eaves: 4.48, ridge: 4.48, parapet: 1.32 },
        ],
        wall: 'brick:#d8c7a6:#c4ad85:0.7',
        base: 'brick:#ccb58f:#b9a380:0.7',
        upper: 'gault:#ded5be',
        frame: '#473f39',
        trim: '#c8bfa8',
        rail: '#423a32',
        piers: 0,
        pitch: 4.16,
        bands: [
          [7.51, 0.13, 'render:#e2dacb'],
          [10.76, 0.13, 'render:#e2dacb'],
          [14.01, 0.13, 'render:#e2dacb'],
        ],
        head: 2.85,
        usual: ['FJnFnFF'],
        sizes: { ...stone.sizes, F: [1.91, 2.34, 2], n: [1.05, 2.33, 1], J: [2.14, 2.64, 2] },
        recesses: { 0: { deep: 0.41, sill: 0.18 }, 3: { deep: 0.31, sill: 0.17 } },
        displayWindows: { 0: [0.02, 4.08] },
        widths: { 0: [2.95, 5.12, 2.06, 6.19, 28.82], 1: [5.21, 5.5, 3.85, 3.78, 6.08] },
        walls: {
          0: ['nFnF.', '.....'],
          1: ['...n.', 'XXDL.'],
          2: ['FnnnFnngnnn', 'FFDL.LL.DLL'],
          3: ['nnnFnF', 'XXXLXX'],
        },
        plant: [
          [10.6, 11, 6.3, 6.3, 1.15],
          [34.4, 18, 6.3, 6.3, 1.15],
        ],
      },
    ],
    // Separate single-storey service enclosure west of 2C. EA roof at
    // 3 m. Louvered pairs face the spur from Pheasant Drive.
    [
      'w1153597158',
      'store',
      {
        front: 2,
        eaves: 2.89,
        ridge: 2.89,
        parapet: 0.11,
        wall: 'gault:#af9e83',
        door: '#655d50',
        trim: '#676359',
        walls: { 1: ['s.s'], 2: ['LL.L'], 3: ['s..'] },
      },
    ],
  ],
} satisfies StreetStudy
