import type { BlockOptions } from '../homeBlocks'
import { orchardTerrace } from '../orchardTerrace'
import type { StreetStudy } from '../streetStudies'

// Circus Drive. The east side has timber on the ground floor, light
// dividing strips and two rows of Juliet rails. Nos. 1 and 15 show
// different door hands and the same slit lights beside the lower rail.
// https://www.rightmove.co.uk/house-prices/details/541239f9-eb6b-473c-97d6-9e8a47e5a2df
// https://www.rightmove.co.uk/house-prices/details/223933a0-ebde-46a9-a274-4e7ae8dedf1c
function odd(left: boolean, wide: boolean, stack: boolean, hedgeEnd = 5.073): BlockOptions {
  return {
    ...orchardTerrace,
    front: 3,
    eaves: 7.973,
    ridge: 10.943,
    overhang: 0.252,
    door: wide ? '#eceae1' : '#e2e2dd',
    walls: { 3: left ? ['..J.', '.sJs', '.dF.'] : ['.J..', 'sJs.', '.Fd.'] },
    widths: { 3: left ? [0.219, 1.584, 2.153, 1.185] : [1.185, 2.153, 1.584, 0.219] },
    finishes: { p: 'render:#f6e6c8', t: 'plank:#9c826c' },
    clad: { 3: left ? ['p...', 'p...', 'pttt'] : ['...p', '...p', 'tttp'] },
    sizes: { ...orchardTerrace.sizes, J: [wide ? 1.494 : 1.082, 1.982, 2], F: [1.81, 2.054, 3] },
    stacks: stack ? [[0.223, 4.361, 1]] : [],
    fences: [
      ['privet', [left ? 1.803 : 0.054, -4.51], [left ? hedgeEnd : 3.357, -4.51], 1.183, '#6b783f'],
      ['rail', [0.088, -0.316], [0.088, -4.39], 0.836],
    ],
  }
}

// Flat timber end beside the service access, with a shallow white hood.
// TL4060 has a 9–10 m shoulder here and ridges to the south.
// No door, gate or planting extends north across w262520976.
const first = {
  ...orchardTerrace,
  front: 3,
  roof: 'flat',
  eaves: 9.177,
  ridge: 9.177,
  parapet: 0.336,
  canopy: 'hood',
  door: '#f0ebe0',
  walls: { 3: ['Jn', 'Jn', 'wd'], 2: ['.n.', '...'] },
  widths: { 3: [2.777, 2.364] },
  clad: { 3: ['tt', 'tt', '..'] },
  finishes: { t: 'plank:#9a8b78' },
  fences: [['hedge', [1.413, -4.49], [3.162, -4.49], 1.178, '#697345']],
} satisfies BlockOptions

// On the west, retain the passage between Nos. 10 and 12. The projecting
// small gables, high square lights and entrance piers continue on either
// side of it. The final gable at 20 turns across the main ridge.
// https://www.rightmove.co.uk/house-prices/details/82077bf0-c194-475d-8e39-438187914781
// https://www.rightmove.co.uk/house-prices/details/f5e0acd9-4f34-43e9-a9ba-0fe30d1320d5
function even(left: boolean, door: string, stack: boolean, end = false): BlockOptions {
  const axis = left ? 0.434 : 0.571
  return {
    ...orchardTerrace,
    front: 1,
    eaves: 7.969,
    ridge: 11.127,
    ridges: end ? 'across' : 'along',
    overhang: 0.245,
    door,
    walls: { 1: left ? ['.Js', '.wn', '.dw'] : ['sJ.', 'nw.', 'wd.'] },
    widths: { 1: left ? [0.891, 2.231, 1.483] : [1.45, 2.152, 0.83] },
    clad: { 1: ['p.p', 'p.p', '...'] },
    finishes: { p: 'render:#eedcbc' },
    gablets: end ? [] : [[1, axis, 2.693, 1.432]],
    sizes: { ...orchardTerrace.sizes, J: [1.39, 1.936, 2], n: [0.632, 1.228, 1] },
    stacks: stack ? [[0.276, 5.28, 1]] : [],
    fences: left
      ? [
          ['rail', [0.091, -1.858], [1.217, -1.858], 0.895],
          ['wall', [2.757, -1.858], [3.121, -1.858], 1.09],
          ['rail', [3.121, -1.858], [4.528, -1.858], 0.895],
        ]
      : [
          ['rail', [0.082, -1.858], [1.484, -1.858], 0.895],
          ['wall', [1.484, -1.858], [1.811, -1.858], 1.09],
          ['rail', [3.237, -1.858], [4.354, -1.858], 0.895],
        ],
  }
}

export default {
  blocks: [
    ['w868757867', 'gardenCourt', first],
    ['w868757868', 'gardenCourt', odd(false, true, true)],
    ['w868757869', 'gardenCourt', odd(false, false, true)],
    ['w868757870', 'gardenCourt', odd(false, true, false)],
    ['w868757871', 'gardenCourt', odd(false, false, true)],
    ['w868757872', 'gardenCourt', odd(false, true, true)],
    ['w868757873', 'gardenCourt', odd(true, true, false)],
    ['w868757874', 'gardenCourt', odd(true, false, true)],
    ['w868757875', 'gardenCourt', odd(true, true, true)],
    ['w868757876', 'gardenCourt', odd(true, false, false)],
    // The southern service lane w262520993 continues past the end hedge.
    ['w262226529', 'gardenCourt', odd(true, true, true, 4.267)],
    ['w262206613', 'gardenCourt', even(false, '#254a44', false)],
    ['w868757865', 'gardenCourt', even(false, '#2d5046', true)],
    ['w868757864', 'gardenCourt', even(false, '#25493e', false)],
    ['w868757863', 'gardenCourt', even(false, '#30554e', true)],
    ['w868757862', 'gardenCourt', even(false, '#2a4c41', true)],
    ['w262206612', 'gardenCourt', even(true, '#2e4c49', false)],
    ['w868757861', 'gardenCourt', even(true, '#43514d', true)],
    ['w868757860', 'gardenCourt', even(true, '#28453f', false)],
    ['w868757859', 'gardenCourt', even(true, '#2c4841', true)],
    ['w868757858', 'gardenCourt', even(true, '#4b4743', true, true)],
  ],
} satisfies StreetStudy
