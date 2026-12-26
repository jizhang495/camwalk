import type { BlockOptions } from '../homeBlocks'
import type { StreetStudy } from '../streetStudies'

// Darwin Green, BDW4 park frontage. The 21 December 2022 report §§13.7–
// 13.11 sets three floors between four-storey corners, with integral
// balconies, set-back stairs, contrasting brick bases and pale surrounds.
// December 2026 OSM gives each plan and storey count. No EA profiles here.
// Roof heights, balcony grouping, colour sequence and opening details are
// estimates. Across the mews the final semi shares its Crick Road roof
// with w1566741585, retaining the lower wall line of that street.
// https://democracy.cambridge.gov.uk/documents/s61360/BDW4%20committee%20report.pdf#page=29
// https://lqhomes.com/darwingreen/wp-content/uploads/sites/191/2025/12/5467-LQ-Darwin-Green-Phase-4B-Brochure_V3.pdf#page=3

const iron = '#45484a'
const park: BlockOptions = {
  front: 0,
  floors: 3,
  eaves: 9.1,
  ground: 3.12,
  parapet: 0.46,
  wall: 'gault:#d7c6ab',
  base: 'gault:#b89b78',
  frame: iron,
  trim: '#6c6863',
  rail: '#534e47',
  panel: 'zinc:#605e59',
  slab: '#575452',
  bands: [[3.1, 0.16, 'gault:#e3d8c1']],
  piers: 0.078,
  head: 2.36,
  sizes: { F: [1.37, 2.16, 2], R: [2.38, 2.15, 3], J: [1.42, 2.19, 2], D: [1.86, 2.4, 2] },
}

export default {
  blocks: [
    // The chamfer by Balfour Lane carries a second view over the square.
    [
      'w1300725132',
      'cityFlats',
      {
        ...park,
        front: 1,
        floors: 4,
        eaves: 12.14,
        wall: 'gault:#e1d7c2',
        base: 'brick:#ad7358',
        walls: {
          0: ['FRF', 'FFF'],
          1: ['RFIFR', 'FFDFF'],
          2: ['wJwF', 'wFwF'],
          3: ['FwP'],
          4: ['ns'],
          5: ['w', 'L'],
          6: ['wPw', 'wLw'],
          7: ['JwwF', 'FwwF'],
        },
        widths: { 1: [3.21, 2.1, 2.19, 2.1, 3.21] },
      },
    ],
    // Facing the pavilion access road. Keep the footpath w1430844067
    // beside the short return free of any projecting balcony supports.
    [
      'w1565126369',
      'cityFlats',
      {
        ...park,
        wall: 'brick:#b67255',
        base: 'brick:#965b49',
        walls: {
          0: ['RFFwIwFFR', 'FFwwDwwFF'],
          1: ['JwP', 'FwP'],
          2: ['FwwwgwwPF', 'FwLLDwwPF'],
          3: ['wJn', 'wFn'],
        },
        widths: { 0: [3.3, 2.1, 2.1, 1.9, 2.28, 1.9, 2.1, 2.1, 3.3] },
      },
    ],
    // The stair and rear bays step into the back lane on three lines.
    [
      'w1565126370',
      'cityFlats',
      {
        ...park,
        walls: {
          0: ['FJRFIFRJF', 'FwFFDFFwF'],
          1: ['PwwF'],
          2: ['wFwJw', 'wFwFw'],
          3: ['n'],
          4: ['g', 'D'],
          5: ['.'],
          6: ['s', 'L'],
          7: ['PwwRF', 'PwwFF'],
        },
        widths: { 0: [2.14, 2.19, 3.44, 2, 2.48, 2, 3.44, 2.19, 2.14] },
      },
    ],
    // A narrow walk-up looking onto Crick Road and the pedestrian link.
    [
      'w1566741584',
      'cityFlats',
      {
        ...park,
        front: 2,
        wall: 'gault:#cdb68d',
        base: 'gault:#b19a78',
        walls: { 0: ['FwJ', 'FwF'], 1: ['wPJwF', 'wPFwL'], 2: ['FgF', 'FDF'], 3: ['PwwJw', 'PwwFw'] },
      },
    ],
  ],
  homes: [
    {
      type: 'flushRow',
      road: 'w860344356',
      edge: 2,
      depth: 9.73,
      eaves: 5.62,
      ridge: 8.16,
      wall: 'brick:#b27054',
      frame: iron,
      trim: iron,
      cover: 'slate:#58595b',
      doorStyle: 'tall',
      hood: iron,
      porch: 'hood',
      garden: 'beds',
      drive: 'none',
      paving: 'flags',
      homes: [
        [
          'w1566741586',
          'R',
          {
            walls: {
              right: {},
              left: {
                lower: [[0.71, 1.21, 2]],
                upper: [
                  [0.24, 0.78, 1],
                  [0.71, 1.26, 2],
                ],
              },
            },
          },
        ],
      ],
    },
  ],
} satisfies StreetStudy
