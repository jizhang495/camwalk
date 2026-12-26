import type { StreetStudy } from '../streetStudies'
import type { BlockOptions } from '../homeBlocks'

// West from Downing Street. Narrow timber-frame plots, wider modern infill,
// then a tall red-brick entertainment frontage. No present-day tenant inferred.
// Opposite, the lower return of Belmont and college boundary towards the Lodge.
// Historic Core Appraisal 2016, pp. 6–7. Rear bays and shallow range estimated.
// https://www.greatercambridgeplanning.org/media/l5ffwrjg/st-andrew-s-street.pdf#page=6
const regency: BlockOptions = {
  roof: 'hip',
  wall: 'gault:#c9b690',
  cover: 'slate:#626269',
  floors: 2,
  trim: '#efe9d8',
  frame: '#eedfc7',
  gutter: '#383b39',
  door: '#304543',
  canopy: 'hood',
  sizes: { w: [1.17, 1.84, 2] },
  glazing: 'bars',
  usual: ['w'],
  paths: false,
  overhang: 0.12,
  bands: [
    [3.61, 0.12, 'render:#e1d4ba'],
    [7.02, 0.22, 'render:#ede0c8'],
  ],
}
export default {
  parade: [
    ['w191568710', { edge: 1, floors: 2, wall: 'brick:#b97d59', shops: ['pine', 'pearl'] }],
    ['w191568704', { edge: 1, floors: 2, heights: [5.83, 7.8], wall: 'plaster:#e6d8bd', shops: ['berry'] }],
    ['w1429763147', { edge: 4, floors: 3, wall: 'brick:#b58367', casements: true, shops: ['slate', 'ochre'] }],
  ],
  blocks: [
    [
      'w161131179',
      'councilFlats',
      {
        ...regency,
        front: 6,
        eaves: 7.6,
        ridge: 8.9,
        bars: [{ at: [-0.02, 15.48, 0, 13.23] }, { edge: 1, deep: 5.87, more: [0, 0.12] }],
        walls: { 6: ['wwwww', 'wwDww'], 1: ['w.ww'], 5: ['nwwn'] },
        stacks: [
          [2.1, 5, 3],
          [12.8, 5.5, 3],
        ],
      },
    ],
    [
      'w161131055',
      'councilFlats',
      {
        ...regency,
        front: 5,
        eaves: 7.32,
        ridge: 9.57,
        wall: 'brick:#ae7252',
        walls: { 5: ['wwwwww', 'wdwwdw'], 1: ['wWdw'] },
        stacks: [
          [4.25, 4.6, 3],
          [13, 4.6, 2],
        ],
      },
    ],
    [
      'w161131056',
      'store',
      {
        front: 3,
        eaves: 2.81,
        ridge: 3.16,
        roof: 'gable',
        wall: 'gault:#bea47b',
        cover: 'plain:#774c38',
        walls: { 3: ['.'], 1: ['ss.d.ss'] },
        door: '#384139',
        bands: [[2.55, 0.16, 'gault:#cbb18d']],
      },
    ],
  ],
} satisfies StreetStudy
