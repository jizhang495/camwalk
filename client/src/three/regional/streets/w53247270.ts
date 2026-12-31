import type { BlockOptions } from '../homeBlocks'
import { orchardTerrace } from '../orchardTerrace'
import type { StreetStudy } from '../streetStudies'

// West from the peach gable, three repeating brick gablets follow
// the wide rendered end house. The view of No. 121 reveals the rail
// ends and party stacks. TL4060 gives a lower ridge on No. 127.
// https://www.rightmove.co.uk/house-prices/details/61f6369b-cd35-4ba8-a5f6-cf731c101fb4
// https://www.rightmove.co.uk/house-prices/details/7c4f5902-a19c-47a5-92fc-fbdc804d6fc1
const row = {
  ...orchardTerrace,
  front: 2,
  ridge: 11.49,
  walls: { 2: ['sJ', 'nw', 'wd'] },
  widths: { 2: [1.851, 2.76] },
  clad: { 2: ['p.', 'p.', '..'] },
  finishes: { p: 'render:#f1ddbb' },
  gablets: [[2, 0.696, 2.641, 1.231]],
  stacks: [[0.142, 4.534, 1]],
  fences: [['rail', [0.124, -1.92], [2.435, -1.92], 0.877]],
} satisfies BlockOptions

export default {
  blocks: [
    [
      'w262294711',
      'gardenCourt',
      {
        ...orchardTerrace,
        front: 2,
        ridge: 9.82,
        eaves: 8.15,
        walls: { 2: ['nJwn', 'nJwn', 'ndWw'], 1: ['.'], 3: ['w.'] },
        clad: { 2: ['pppp', 'pppp', '....'], 1: ['p'] },
        finishes: { p: 'render:#e4a078' },
        widths: { 2: [1.59, 2.04, 3.74, 2.05] },
        gablets: [[2, 0.282, 2.26, 0.864]],
        stacks: [[7.956, 3.02, 1]],
        door: '#39424a',
        canopy: 'hood',
        fences: [
          ['rail', [0.199, -1.92], [1.796, -1.92], 0.877],
          ['rail', [3.519, -1.92], [9.32, -1.92], 0.877],
        ],
      },
    ],
    ['w868757878', 'gardenCourt', { ...row, door: '#34665d' }],
    ['w868757879', 'gardenCourt', { ...row, door: '#333e43' }],
    ['w262206618', 'gardenCourt', { ...row, door: '#365856', walls: { ...row.walls, 3: ['.'] } }],
  ],
} satisfies StreetStudy
