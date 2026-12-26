import type { StreetStudy } from '../streetStudies'
import type { BlockOptions } from '../homeBlocks'

// Bradmore Street. Place the older, pale terrace across the narrow
// walk from the church, with the college elevation and its glazed
// links on the far side. Service backs face Bradmore Lane.
// Kite appraisal, 2014, East Road and Petersfield, pp. 43–45.
// https://www.greatercambridgeplanning.org/media/zjzh4vxb/the-kite-conservation-area-appraisal.pdf#page=43
// ARU panels, internal elevations, division of the rear court and plant
// are estimated from mapped envelopes and the EA roof survey.
const campus: BlockOptions = {
  floors: 4,
  roof: 'flat',
  wall: 'gault:#b99e78',
  base: 'brick:#8c684e',
  frame: '#3d4141',
  trim: '#797f7d',
  panel: 'zinc:#867d6e',
  usual: ['W'],
  paths: false,
  parapet: 0.23,
  sizes: { W: [2.49, 1.82, 3] },
  pitch: 3.32,
  bands: [
    [3.47, 0.19, 'render:#cfc6b3'],
    [7.02, 0.17, 'render:#d0c7b5'],
    [10.55, 0.17, 'render:#d0c7b5'],
  ],
}
export default {
  blocks: [
    [
      'w134555062',
      'councilFlats',
      {
        front: 3,
        floors: 2,
        eaves: 7.2,
        ridge: 10.6,
        paths: false,
        roof: 'gable',
        wall: 'gault:#c1ae88',
        cover: 'slate:#575962',
        trim: '#ece5cf',
        gutter: '#3b3b39',
        frame: '#eeeade',
        door: '#344544',
        glazing: 'bars',
        sizes: { w: [1.14, 1.77, 2] },
        lintel: 'gault:#d5c19a',
        sill: '#ddd3b9',
        overhang: 0.13,
        walls: {
          3: ['wwwwwwwwwwwwwwwwwwww', 'dwwddwwddwwddwwddwwd'],
          0: ['.w.'],
          1: ['nwwnnwwnnwwnnwwnnwwn', 'dwwddwwddwwddwwddwwd'],
          2: ['n.n'],
        },
        stacks: [
          [1.1, 5.2, 3],
          [10.43, 5.2, 4],
          [20.82, 5.2, 4],
          [31.2, 5.2, 4],
          [41.63, 5.2, 4],
          [50.9, 5.2, 3],
        ],
      },
    ],
    [
      'w134555064',
      'councilFlats',
      {
        front: 4,
        eaves: 8.7,
        ridge: 10.6,
        paths: false,
        wall: 'brick:#b17c59',
        cover: 'slate:#5b5e61',
        frame: '#f4efe3',
        roof: 'hip',
        glazing: 'top',
        usual: ['w'],
        walls: {
          4: ['wwWgwWww', 'wwWDwWww'],
          3: ['n.'],
          5: ['WwwnwwWwwnW', 'WwwdwwWwwdW'],
          6: ['wwn'],
          0: ['wnwwnww'],
          1: ['wnwwnw', 'wdwwnw'],
        },
        bands: [
          [2.84, 0.14, 'gault:#d0ba93'],
          [5.76, 0.1, 'gault:#d0ba93'],
        ],
      },
    ],
    [
      'w936814442',
      'store',
      {
        front: 0,
        eaves: 3.3,
        ridge: 6.9,
        roof: 'gable',
        ridges: 'along',
        wall: 'brick:#a97150',
        cover: 'plain:#864f42',
        door: '#49483c',
        walls: { 0: ['.LL.'], 1: ['.s'], 3: ['d.'] },
      },
    ],
    [
      'w548862198',
      'councilFlats',
      {
        front: 3,
        paths: false,
        floors: 2,
        eaves: 6.8,
        ridge: 6.8,
        roof: 'flat',
        cover: 'felt:#73736c',
        wall: 'brick:#a07656',
        frame: '#55574d',
        trim: '#cdc9b9',
        piers: 0.14,
        walls: { 0: ['.'], 1: ['WWWWWgWWWWW', 'WWWWWdWWWWW'], 2: ['nWn'], 3: ['WWgWWWWgWWW', 'WWDWWWWDWWW'] },
        bands: [
          [3.21, 0.27, 'render:#c7c0af'],
          [6.47, 0.26, 'render:#c7c0af'],
        ],
      },
    ],
    [
      'w135077620',
      'studentRooms',
      {
        ...campus,
        front: 6,
        eaves: 14.3,
        ridge: 14.3,
        walls: {
          6: ['WWWWW', 'XXXDX'],
          0: ['.'],
          1: ['WWWW'],
          3: ['wnw'],
          4: ['.'],
          5: ['WWWWgWWWWgW', 'WWWWdWWWWdW'],
        },
      },
    ],
    [
      'w135077614',
      'studentRooms',
      {
        ...campus,
        front: 3,
        eaves: 14.1,
        ridge: 14.1,
        piers: 0.16,
        wall: 'render:#c3beb1',
        walls: { 0: ['.'], 1: ['WgWWW', 'WdWWW'], 2: ['.'], 3: ['XXXXX', 'XXDXX'] },
      },
    ],
    [
      'w135077618',
      'studentRooms',
      {
        ...campus,
        front: 3,
        eaves: 14.4,
        ridge: 14.4,
        walls: { 0: ['.'], 1: ['.'], 2: ['.'], 3: ['WWW', 'XXX'] },
      },
    ],
    [
      'w225249052',
      'studentRooms',
      {
        ...campus,
        front: 3,
        eaves: 14.4,
        ridge: 14.4,
        usual: ['.'],
        walls: {
          3: ['WWgWW', 'XXDXX'],
          4: ['WWWW.........'],
          7: ['nw'],
          9: ['WWWgWWW', 'WWWdWWW'],
          10: ['WWPWWPWW'],
        },
      },
    ],
  ],
} satisfies StreetStudy
