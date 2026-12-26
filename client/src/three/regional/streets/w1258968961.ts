import type { StreetStudy } from '../streetStudies'
import type { BlockOptions } from '../homeBlocks'

// From the chapel past Old Court into South Court. Separate timber
// casements and stone heads in the older ranges from the glazed café.
// Historic England register (1984), South Court (photographed 2000)
// and the 2023 court development.
// https://www.cambridge2000.com/cambridge2000/html/0009/P9042355.html
// https://historicengland.org.uk/listing/the-list/list-entry/1000619
// https://www.concretecentre.com/Case-Studies/Emmanuel-College%2C-Cambridge.aspx
// Retain surveyed setbacks and heights. Stair positions, stack groupings,
// café glazing and finishes of secondary courts are approximations.
const stair: BlockOptions = {
  paths: false,
  floors: 3,
  wall: 'brick:#ae6950',
  cover: 'plain:#825044',
  gutter: '#323a34',
  frame: '#ece7db',
  trim: '#d6ccaf',
  door: '#374637',
  usual: ['w'],
  pitch: 2.86,
  glazing: 'bars',
  sizes: { w: [1.34, 1.52, 2], W: [2.16, 1.52, 3] },
  lintel: 'render:#d3c4a2',
  sill: '#d7c6a9',
  canopy: 'hood',
}
const old: BlockOptions = {
  ...stair,
  wall: 'gault:#b7a584',
  cover: 'slate:#606068',
  overhang: 0.15,
  bands: [
    [2.77, 0.12, 'render:#ded2b8'],
    [7.87, 0.19, 'render:#d8c9ad'],
  ],
}
export default {
  blocks: [
    [
      'w161131044',
      'councilFlats',
      {
        ...stair,
        front: 1,
        floors: 2,
        eaves: 7.7,
        ridge: 9.5,
        roof: 'hip',
        walls: { 1: ['wWw', 'wDw'], 0: ['.'], 2: ['.'], 3: ['WwW'] },
        stacks: [[2, 3.1, 3]],
      },
    ],
    [
      'w161131045',
      'councilFlats',
      {
        ...stair,
        front: 3,
        floors: 2,
        eaves: 7.7,
        ridge: 9,
        wall: 'brick:#b57c5f',
        walls: { 3: ['www', 'wwd'], 2: ['.'], 1: ['WnW'] },
        stacks: [[7.9, 3, 2]],
      },
    ],
    [
      'w1258968756',
      'councilFlats',
      {
        ...old,
        front: 1,
        eaves: 8.2,
        ridge: 8.2,
        roof: 'flat',
        parapet: 0.38,
        cover: 'felt:#757272',
        walls: { 1: ['wwngwnww', 'wwnDwnww'], 3: ['wwwWwww', 'wwwDwww'], 0: ['.ww'] },
      },
    ],
    [
      'w1258968804',
      'councilFlats',
      {
        ...old,
        front: 0,
        eaves: 8.1,
        ridge: 10.9,
        roof: 'gable',
        walls: {
          0: ['wwwWwwWwww', 'wwwDwwDwww'],
          1: ['wwn'],
          2: ['wwwWwwWwwwWwwwwww', 'wwwDwwWwwwWwwdwww'],
          5: ['wwwwwww', '.......'],
        },
        stacks: [
          [1.1, 5.1, 3],
          [13.2, 5.2, 4],
          [26.6, 5.1, 4],
        ],
      },
    ],
    [
      'w1258968844',
      'store',
      {
        front: 0,
        eaves: 2.9,
        ridge: 2.9,
        parapet: 0.14,
        wall: 'brick:#ac745b',
        cover: 'zinc:#6d766e',
        frame: '#4d4335',
        walls: { 0: ['XXDXX'], 1: ['XXXXXX'], 2: ['.XXd'], 3: ['.gg.'] },
        bands: [[2.61, 0.2, 'board:#685744']],
      },
    ],
    [
      'w1201741949',
      'studentRooms',
      {
        front: 0,
        paths: false,
        eaves: 12.8,
        ridge: 12.8,
        floors: 4,
        wall: 'brick:#a77056',
        panel: 'board:#85664b',
        frame: '#58483c',
        trim: '#c7b497',
        piers: 0.12,
        parapet: 0.28,
        walls: { 0: ['.'], 1: ['nFn'], 2: ['PPwPPwPPwP', 'PPdPPwPPdP'], 3: ['wPw'] },
        bands: [
          [3.24, 0.16, 'render:#c8bfa8'],
          [12.59, 0.17, 'render:#d9cdb5'],
        ],
      },
    ],
  ],
} satisfies StreetStudy
