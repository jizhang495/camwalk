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
// mapped storeys. The tall ground floor of 2B, window counts, shop glazing,
// entrance sides and roof details estimated. No tenant labels.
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
        front: 0,
        floors: 5,
        ground: 4,
        eaves: 17.72,
        ridge: 17.72,
        bands: [
          [3.94, 0.15, 'render:#e6e0cf'],
          [7.37, 0.15, 'render:#e6e0cf'],
          [10.8, 0.15, 'render:#e6e0cf'],
          [14.23, 0.15, 'render:#e6e0cf'],
        ],
        walls: {
          0: ['FPRFJFPgFPJFRPF', 'XXXDXXXXXXXDXXX'],
          1: ['JFPFRFPJ', 'XXXXDXXX'],
          2: ['PFFRJFPgFJFRFFP', 'FFFLFFFDFFFLFFF'],
          3: ['FRPFFPRF', 'FDFXFXLF'],
        },
        plant: [
          [10.6, 11, 6.3, 6.3, 1.15],
          [34.4, 11, 6.3, 6.3, 1.15],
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
