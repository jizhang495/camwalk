import type { StreetStudy } from '../streetStudies'

// Nos. 11, 15, 17, 19, 21, 23 and 25 face the drive beside Hundred
// Houses Society. The council's reserved matters report 05/0069/REM of 20 April
// 2005, section 2.2, describes five integral garages. In the 2019 and
// 2020 photographs the first two houses have a ground-floor window.
// https://democracy.cambridge.gov.uk/Data/Planning/20050420/Agenda/Item%204.5%20-%20Land%20at%20Corner%20of%20Scotland%20Road.pdf#page=2
// https://www.rightmove.co.uk/house-prices/details/26ba5581-5cc4-4880-9800-db977f9b74b8
// https://www.rightmove.co.uk/house-prices/details/df1debb0-a94b-4dd9-b8ca-6c115a9ddc32
// https://www.rightmove.co.uk/house-prices/details/9f9f2805-49f8-48b8-8e42-8f24b04abb50
// EA TL4555 profile at No. 11. Repeat the eaves across the party walls.
// The entrance depth, exact paving and planting are estimated.
const brick = 'gault:#d2bf9e:#c6b69d:0.34'
const basalt = '#302c2d'
export default {
  homes: [
    {
      type: 'infill',
      road: 'w879060160',
      edge: 1,
      floors: 3,
      eaves: 7.884,
      ridge: 9.913,
      overhang: 0.207,
      wall: brick,
      sides: brick,
      cover: 'slate:#5e5650',
      crest: '#726455',
      frame: '#faf8ef',
      trim: '#433e39',
      gutter: '#272425',
      paint: basalt,
      door: 1.321,
      doorStyle: 'panel',
      porch: 'arch',
      porchSize: [1.847, 0.919],
      ring: 'portland:#e5d6b9',
      gables: [{ at: 0.257, wide: 2.593, low: 8.026, top: 9.856, out: 0.372, wall: brick }],
      lower: [[0.751, 2.196, 0]],
      upperWindows: [
        [0.257, 1.336, 2],
        [0.748, 1.045, 2],
      ],
      heads: [2.124, 4.852],
      tall: [1.223, 1.176],
      glazing: 'plain',
      // The broad aprons reach the integral garage as well as the arch.
      drive: 'full',
      paving: 'block',
      garden: 'open',
      bins: false,
      homes: [
        ['w108259571', 'L', { lower: [[0.744, 1.482, 2, 2.216, 0.931]], garden: 'beds', drive: 'front' }],
        ['w879060109', 'R', { lower: [[0.744, 1.446, 2, 2.216, 0.931]], drive: 'front' }],
        ['w879060108', 'L'],
        ['w879060107', 'R', { garden: 'beds' }],
        ['w879060106', 'L', { garden: 'beds' }],
        ['w879060105', 'R'],
        ['w879060104', 'L', { garden: 'beds' }],
      ],
    },
  ],
} satisfies StreetStudy
