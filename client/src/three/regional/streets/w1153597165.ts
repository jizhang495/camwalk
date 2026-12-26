import type { BlockOptions } from '../homeBlocks'
import type { StreetStudy } from '../streetStudies'

// The folded outer elevations on Turing Way and Ridgeway belong to the
// 2018 north and west wings. The stairs at the bend meet the deck towards
// the garden. Buff stock, concrete and bronze follow Maccreanor Lavington.
// https://maccreanorlavington.com/projects/detail/nw-cambridge-ryle-yard
// EA 11 Dec 2019: w583164336 16.5–17.5 m, w501347122 10.4 m,
// w501347120 16.7 m. Carry the same parapet round onto w583164335,
// which lacks a fit. Use the map's storey counts. Bay patterns, gallery
// extent, the shop-like glazing on 8A and all door positions are estimates.
const stock = {
  wall: 'gault:#d2bf9d',
  base: 'brick:#c1ad8b',
  door: '#70523a',
  slab: '#d4c5aa',
  panel: 'zinc:#938069',
  trim: '#937a62',
  frame: '#695747',
  sill: '#ab9c88',
  rail: '#745c41',
  parapet: 0.51,
  head: 2.53,
  piers: 0.11,
  glazing: 'plain',
  sizes: { F: [1.58, 2.32, 2], J: [1.84, 2.31, 2], w: [1.46, 1.87, 1] },
  paths: false,
} satisfies BlockOptions

const north = {
  ...stock,
  floors: 5,
  eaves: 16.5,
  ridge: 16.5,
  bands: [
    [3.22, 0.18, 'render:#dac8af'],
    [16.35, 0.21, 'render:#decfb7'],
  ],
} satisfies BlockOptions

export default {
  blocks: [
    [
      'w583164336',
      'cityFlats',
      {
        ...north,
        front: 2,
        walls: {
          0: ['FRFJF', 'FFFDF'],
          2: ['JFwFJw', 'FFwFFw'],
          3: ['FwF', 'FDw'],
        },
      },
    ],
    [
      'w583164335',
      'cityFlats',
      {
        ...north,
        front: 4,
        walls: {
          0: ['FJFgFRF', 'FFFDFFF'],
          1: ['Fw', 'FL'],
          2: ['FJw', 'FDw'],
          3: ['JFw', 'FFw'],
          4: ['JFwFJFwF', 'FFwFFFwF'],
        },
      },
    ],
    [
      'w501347122',
      'cityFlats',
      {
        ...stock,
        front: 3,
        floors: 3,
        eaves: 10.04,
        ridge: 10.04,
        parapet: 0.36,
        bands: [
          [3.19, 0.14, 'render:#d6c2a3'],
          [9.82, 0.19, 'render:#d6c2a3'],
        ],
        walls: {
          // The southern end is largely buried in 8A.
          0: ['.'],
          1: ['wAAwAAwAAwgAAwAAwAAw', 'wFFwFFwFFwDFFwFFwFFw'],
          2: ['FFw', 'FLw'],
          3: ['wFJFwFRFwFJFwFRFwFJFwF', 'wFFFwFFFwFFFwFFFwFFFwF'],
        },
        rail: 'bars',
        balcony: [1.33],
      },
    ],
    [
      'w501347120',
      'cityFlats',
      {
        ...stock,
        front: 0,
        floors: 5,
        ground: 4,
        eaves: 16.23,
        ridge: 16.23,
        parapet: 0.47,
        wall: 'brick:#c9b394',
        bands: [[3.93, 0.22, 'render:#dfd1b6']],
        walls: {
          0: ['FRFFPJFRF', 'XXXXDXXXX'],
          2: ['Fw', 'FL'],
          3: ['s', '.'],
          4: ['g', 'D'],
          5: ['s', '.'],
          6: ['F', 'L'],
          7: ['s', '.'],
          8: ['wJF', 'wFL'],
          9: ['wF', 'wF'],
          11: ['FRFF', 'XXDF'],
        },
      },
    ],
  ],
} satisfies StreetStudy
