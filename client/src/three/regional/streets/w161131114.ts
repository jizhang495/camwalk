import type { StreetStudy } from '../streetStudies'
import type { BlockOptions } from '../homeBlocks'

// Emmanuel Library and back lane. The recessed court and three polygonal
// bays on the NW elevation follow the mapped footprint. The rear garages,
// their colours and loft doors are inferred from the 2026 map and EA return.
// Grounds plan and history https://historicengland.org.uk/listing/the-list/list-entry/1000619
const yard: BlockOptions = {
  wall: 'brick:#a77357',
  trim: '#ded0b5',
  roof: 'gable',
  cover: 'plain:#835445',
  garageDoor: '#525850',
  door: '#424d47',
  ridges: 'along',
}
export default {
  blocks: [
    [
      'w93900079',
      'councilFlats',
      {
        front: 5,
        paths: false,
        roof: 'hip',
        eaves: 10.6,
        ridge: 14,
        wall: 'brick:#a66b52',
        frame: '#d1c0a0',
        cover: 'slate:#5a5658',
        glazing: 'bars',
        sizes: { W: [2.55, 2.17, 4], w: [1.53, 2.03, 2] },
        trim: '#decfb0',
        lintel: 'render:#dac7a6',
        sill: '#d2c6a9',
        usual: ['w'],
        walls: {
          3: ['wWwWw', 'wWdWw'],
          4: ['www'],
          5: ['wwWwWww', 'wwWDWww'],
          7: ['wWw'],
          9: ['www'],
          10: ['wnnw'],
          11: ['ww'],
          13: ['W'],
          15: ['ww'],
          17: ['W'],
          19: ['ww'],
          21: ['W'],
          23: ['ww'],
          24: ['wWw'],
        },
        bands: [
          [3.53, 0.14, 'render:#dac49b'],
          [7.1, 0.14, 'render:#d3c09e'],
          [10.28, 0.22, 'render:#dfcaac'],
        ],
        bars: [
          { edge: 5, deep: 18.12, more: [0.3, 0.25] },
          { edge: 3, deep: 10.33, more: [1.35, 0.21] },
          { edge: 10, deep: 41.32, more: [2.49, 1.13], ridge: 14 },
        ],
      },
    ],
    [
      'w161131052',
      'store',
      {
        ...yard,
        front: 2,
        floors: 2,
        eaves: 5.1,
        ridge: 9.4,
        walls: { 2: ['.s.', 'GGG'], 0: ['.s.', 's.d'], 3: ['n.'] },
      },
    ],
    [
      'w161131053',
      'store',
      {
        ...yard,
        front: 2,
        eaves: 4.35,
        ridge: 6.7,
        wall: 'gault:#af956d',
        walls: { 2: ['GG'], 0: ['sn'], 3: ['d'] },
      },
    ],
    [
      'w161131054',
      'store',
      {
        ...yard,
        front: 6,
        eaves: 3.2,
        ridge: 5.4,
        garageDoor: '#62594e',
        walls: { 6: ['GGGG'], 0: ['d'], 4: ['s.s'], 5: ['ss'] },
      },
    ],
    [
      'w161131058',
      'store',
      {
        ...yard,
        front: 2,
        eaves: 3.3,
        ridge: 8.6,
        ridges: 'across',
        walls: { 2: ['.w.', 'wDw'], 0: ['.w.', 'www'], 1: ['ww'], 3: ['nwn'] },
        glazing: 'bars',
      },
    ],
  ],
} satisfies StreetStudy
