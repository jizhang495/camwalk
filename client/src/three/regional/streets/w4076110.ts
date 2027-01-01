import { carisbrooke } from '../carisbrookeRoad'
import { bayedMaisonettes, panelled } from '../chatsworthFlats'
import { carisbrookeOdd } from '../farringfordClose'
import type { Wing } from '../homeTypes'
import type { StreetStudy } from '../streetStudies'

// The short entrance wings face one another across the side paths. Both
// have tiled pitched roofs below the tall brick gables. The estate agent's
// photograph shows horizontal boarding and a tiled two-storey bay.
// https://www.onthemarket.com/details/15723103/
// TL4060 sections along all three pairs put the crest about 7.2 m up.
// The far sides use the same pattern and estimated colours.
const warm = 'board:#754939'
const dark = 'board:#633d31'
const buff = 'tile:#aa8261'
const red = 'tile:#92684f'

const lounge: Wing = {
  eaves: 2.66,
  ridge: 3.64,
  roof: 'lean',
  wall: 'render:#e4dfd2',
  cover: 'concrete:#66594a',
  walls: { front: { lower: [[0.5, 2.34, 3, 2.19, 1.28]] } },
}

// The two garages are recessed together between Nos. 32 and 34.
const garage: Wing = {
  roof: 'flat',
  eaves: 2.58,
  wall: 'brick:#925341',
  trim: '#e5e3dc',
  garage: true,
  paint: '#dcd9cd',
}

function entranceSlope(door: 'left' | 'right'): Wing {
  const left = door === 'left'
  return {
    roof: 'lean',
    eaves: 2.56,
    ridge: 3.71,
    wall: 'render:#e7e0d1',
    cover: 'concrete:#655441',
    walls: {
      front: {
        door: left ? 0.143 : 0.857,
        lower: [
          [left ? 0.312 : 0.688, 0.68, 1, 2.24, 0.89],
          [left ? 0.771 : 0.229, 2.12, 3, 2.23, 1.28],
        ],
      },
    },
  }
}

// Both pairs face the broad lawn. There is no front entrance between
// the casements. The two paths to each gable (w1005437469–76) already
// reach the individual doors at 5.3 and 7.9 metres behind this wall.
// https://www.rightmove.co.uk/house-prices/details/af3f84fb-10e4-457f-b7a9-d24257a51639
// https://www.rightmove.co.uk/house-prices/details/94ebcf16-4219-4afd-aa14-574c62c427a7
const leftBlock = { ...panelled('left', 2), ridge: 7.28 }
const rightBlock = { ...panelled('right', 2), ridge: 7.28 }

export default {
  tarmac: true,
  // Across the road the roofs pitch steeply down to the dormer sills.
  // Nos. 38–40 have a lower slope over the paired living rooms, with
  // the entrances set back. The northern pairs follow their measured
  // roof sections and the same plan, with estimated front layouts.
  // https://www.rightmove.co.uk/house-prices/details/5b614009-0f48-42f6-a0df-6e7d47d22642
  // https://www.rightmove.co.uk/house-prices/details/1af5de76-0eba-4bfb-a81d-0f88d5db27a7
  homes: [
    ...carisbrooke,
    ...carisbrookeOdd,
    // The number on the front pier in Cheffins' letting brochure
    // identifies No. 32. Both halves have a full-width boarded storey
    // above the lower tiled slope. No. 30 has an array on the top slope.
    // https://alto-live.s3.amazonaws.com/y8NNX3Sxxyr-jDfHgAdfX2ng9KQ/Ev-Z4pNTEvQQ6EOCypHG0JRviF8/Brochure/%5B0%5D/MIHLEPacckWvpI1uLRmErw.pdf#page=1
    {
      type: 'lowBungalow',
      edge: 0,
      floors: 2,
      roof: 'gable',
      eaves: 5.18,
      ridge: 7.14,
      ridgeAt: 3.83,
      wall: 'render:#e7e1d1',
      upper: 'plank:#9c5734',
      split: 3.71,
      sides: 'brick:#a46249',
      cover: 'concrete:#695947',
      overhang: 0.15,
      frame: '#efeee4',
      gutter: '#3d3834',
      trim: '#e5e1da',
      glazing: 'mixed',
      porch: 'none',
      doorStyle: 'none',
      door: 1.03,
      paint: '#eae6dc',
      lower: [],
      upperWindows: [
        [0.192, 0.73, 1, 5, 1.13],
        [0.773, 2.09, 3, 5, 1.13],
      ],
      drive: 'side',
      paving: 'concrete',
      garden: 'beds',
      homes: [
        [
          'w163036854',
          'L',
          {
            stack: 'right',
            pots: 2,
            stackHigh: 0.61,
            stackWall: 'brick:#905940',
            add: [
              { at: [0, 7.08, -1.31, 0], wing: entranceSlope('left') },
              { at: [-2.54, 0, 3.58, 8.22], wing: garage },
              { at: [0.18, 4.97, 8.22, 10.23], wing: { eaves: 2.42, ridge: 3.02, roof: 'lean', glazed: true } },
            ],
          },
        ],
        [
          'w189224333',
          'R',
          {
            stack: 'none',
            upper: 'plank:#965538',
            loft: ['solar'],
            add: [{ at: [0, 6.86, -1.31, 0], wing: entranceSlope('right') }],
          },
        ],
      ],
    },
    {
      type: 'lowBungalow',
      edge: 0,
      eaves: 3.64,
      rearEaves: 4.62,
      ridgeAt: 3.79,
      ridge: 7.12,
      roof: 'gable',
      overhang: 0.16,
      wall: 'render:#e0dbcf',
      sides: 'brick:#ad815b',
      cover: 'concrete:#5f554a',
      crest: '#695e50',
      gutter: '#494744',
      trim: '#ebe7dc',
      frame: '#e7e5df',
      glazing: 'mixed',
      paint: '#e9e7dc',
      stack: 'right',
      stackWall: 'brick:#a37856',
      stackHigh: 0.68,
      pots: 2,
      door: 1.02,
      doorStyle: 'panel',
      porch: 'recess',
      drive: 'side',
      paving: 'block',
      garden: 'hedge',
      lower: [[0.354, 0.71, 1, 3.21, 0.68]],
      patches: [[0.034, 0.46, 0.06, 3.58, 'brick:#ac7950']],
      dormerWall: 'board:#dcd8ce',
      dormers: [[0.742, 3.32, 3, 4.93, 1.14]],
      homes: [
        [
          'w189224329',
          'L',
          {
            ridgeAt: 3.43,
            door: 1.28,
            garden: 'privet',
            drive: 'front',
            paint: '#553e31',
            loft: ['light'],
            roofLights: [0.276],
            add: [
              { at: [2.94, 6.77, -1.24, 0], wing: lounge },
              {
                at: [-2.68, 0, 0, 5.2],
                wing: { eaves: 2.47, ridge: 3.56, roof: 'lean', garage: true, paint: '#c6c0aa' },
              },
            ],
          },
        ],
        [
          'w163036860',
          'R',
          {
            ridgeAt: 3.43,
            stack: 'none',
            wall: 'render:#e7e3d9',
            garden: 'picket',
            add: [
              { at: [0, 3.86, -1.24, 0], wing: lounge },
              { at: [0.44, 4.25, 7.13, 9.37], wing: { eaves: 2.6, glazed: true } },
            ],
          },
        ],
        [
          'w163036874',
          'L',
          { paint: '#73614f', wall: 'render:#ded7c8', add: [{ at: [2.92, 6.74, -1.07, 0], wing: lounge }] },
        ],
        [
          'w189224331',
          'R',
          {
            stack: 'none',
            garden: 'open',
            paint: '#58534a',
            add: [
              { at: [0, 3.82, -1.08, 0], wing: lounge },
              { at: [6.74, 9.13, 3.07, 7.55], wing: garage },
            ],
          },
        ],
      ],
    },
  ],
  blocks: [
    ['w1005437510', 'councilFlats', { ...rightBlock, wall: 'brick:#a47350' }],
    ['w1005437511', 'councilFlats', { ...leftBlock, wall: 'brick:#a67352' }],
    [
      'w1005437512',
      'councilFlats',
      {
        ...rightBlock,
        door: '#57463d',
        wall: 'brick:#915844',
        clad: { ...rightBlock.clad, 3: ['.ppp..', '..pp..'] },
        sizes: { ...rightBlock.sizes, W: [2.34, 1.31, 3], w: [1.24, 1.28, 2] },
      },
    ],
    [
      'w1005437513',
      'councilFlats',
      {
        ...leftBlock,
        door: '#e0ded4',
        wall: 'brick:#985d49',
        finishes: { ...leftBlock.finishes, t: 'render:#c9b9a0' },
        clad: { ...leftBlock.clad, 2: ['...t.'] },
        sizes: { ...leftBlock.sizes, W: [2.36, 1.32, 3], w: [1.26, 1.3, 2] },
      },
    ],
    ['w1005437559', 'councilFlats', { ...bayedMaisonettes('left', 6, 6.8, warm, red), wall: 'brick:#9f674d' }],
    ['w1005437560', 'councilFlats', { ...bayedMaisonettes('right', 6, 6.8, dark, red), door: '#deded2' }],
    ['w1005437561', 'councilFlats', { ...bayedMaisonettes('left', 6, 6.86, dark, buff), door: '#e9e6df' }],
    [
      'w1005437562',
      'councilFlats',
      { ...bayedMaisonettes('right', 6, 6.78, warm, red), wall: 'brick:#a66b54' },
    ],
    [
      'w1005437563',
      'councilFlats',
      {
        ...bayedMaisonettes('right', 7, 6.88, warm, buff),
        door: '#52605d',
        stacks: [[1.19, 5.53, 1]],
        fences: [['hedge', [0.23, -2.94], [2.77, -2.94], 1.53, '#576435']],
      },
    ],
    [
      'w1005437564',
      'councilFlats',
      {
        ...bayedMaisonettes('left', 7, 6.84, dark, buff),
        stacks: [],
        wall: 'brick:#a66d51',
        door: '#54413c',
      },
    ],
  ],
} satisfies StreetStudy
