import type { HomeChange } from '../homeTypes'
import type { StreetStudy } from '../streetStudies'

// Chestnut Grove beyond the crossing, including the return at the end of
// the common lawn. The OSM plan gives two long runs, each with the same
// depth. Average the EA metre survey (flight date unknown) along each.
// Match w26986857 and the render over gault on the other side of the green.
// Brick and render on this estate, Cambridge North Area Committee, 2016
// https://democracy.cambridge.gov.uk/documents/s35653/160824FUL%20-%20Report.pdf
// The paths, upper finishes, doors and hedges are estimates. Gardens
// stop well inside the lawn so the two right-angle rows can share it.
const buff = 'gault:#bcaa86'
const cream = 'render:#dfdccd'
const red = 'brick:#975f47'

// Laburnum Close. The corner photograph and council site descriptions
// are in w430319439. TL4555 separates the later detached house, four
// hipped pairs and the lower roofs of the two northern additions.
const laburnum = {
  wall: 'gault:#c4ad82',
  trim: '#f2ede2',
  gutter: '#d2cabb',
  pipe: '#e7dfd5',
  lintel: 'gault:#b69b75',
  doorLintel: true,
  sill: '#ece8de',
  roof: 'hip',
  cover: 'slate:#696763',
  crest: '#8a7c6b',
  overhang: 0.26,
  eaves: 5.24,
  ridge: 7.42,
  stack: 'far',
  stackWall: 'gault:#998665',
  stackHigh: 1.08,
  stackLong: 0.98,
  pots: 1,
  potColour: '#b6ab91',
  door: 0.86,
  doorStyle: 'half',
  porch: 'none',
  glazing: 'plain',
  tall: [1.49, 1.24],
  heads: [2.34, 4.95],
  upperWindows: [
    [0.149, 0.606, 1],
    [0.617, 1.684, 3],
  ],
  bay: {
    shape: 'canted',
    storeys: 1,
    at: 0.614,
    wide: 2.08,
    out: 0.61,
    top: 'hip',
    hipRise: 0.174,
    lights: 1,
    base: 'gault:#c6b18d',
  },
  hood: '#bdb6aa',
  paving: 'concrete',
  screen: false,
} satisfies HomeChange

export default {
  homes: [
    {
      type: 'councilPlain',
      road: 'w3994608',
      edge: 1,
      depth: 8.65,
      eaves: 5.08,
      ridge: 8.08,
      wall: buff,
      upper: cream,
      split: 2.64,
      cover: 'plain:#674f40',
      crest: '#744932',
      lower: [[0.67, 2.05, 3]],
      upperWindows: [
        [0.21, 1.06, 2],
        [0.69, 1.86, 3],
      ],
      stack: 'door',
      pots: 3,
      stackWall: buff,
      porch: 'hood',
      screen: false,
      garden: 'picket',
      drive: 'none',
      paving: 'flags',
      footway: 14.5,
      crossing: 14.5,
      plot: 4.7,
      homes: [
        ['w430319511', 'L', { paint: '#406457', crossing: 5.35, garden: 'beds' }],
        ['w430319529', 'R', { paint: '#463934', garden: 'hedge', upper: 'dash:#d1c3ab', crossing: 5.35 }],
        ['w430319556', 'L', { paint: '#ededdf', porch: 'glazed' }],
        ['w430319579', 'R', { paint: '#843e31', garden: 'fence', upper: 'render:#ede5d3' }],
        [
          'w430319326',
          'L',
          { paint: '#345260', garden: 'beds', walls: { right: { upper: [[0.46, 0.9, 1]] } } },
        ],
      ],
    },
    {
      type: 'postWarSemi',
      road: 'w3994608',
      edge: 0,
      depth: 8.8,
      eaves: 5.95,
      ridge: 7.9,
      wall: red,
      upper: 'render:#d5ccba',
      split: 2.85,
      cover: 'concrete:#66544a',
      stack: 'far',
      stackWall: red,
      pots: 3,
      glazing: 'top',
      porch: 'hood',
      garden: 'hedge',
      drive: 'none',
      paving: 'concrete',
      plot: 4.5,
      screen: false,
      homes: [
        ['w26986858', 'R', { garden: 'picket', paint: '#3f4546' }],
        ['w430319344', 'L', { upper: cream, paint: '#edeae4', porch: 'glazed' }],
        ['w430319349', 'R', { garden: 'fence', paint: '#3a6173' }],
        ['w430319352', 'L', { garden: 'beds', paint: '#7a3629', upper: 'dash:#c4b8a3' }],
        ['w430319353', 'R', { paint: '#313a36', paving: 'flags', door: 1.45 }],
        [
          'w430319357',
          'L',
          { garden: 'picket', paint: '#e0ddd2', walls: { right: { upper: [[0.39, 1.1, 2]] } } },
        ],
      ],
    },
    // A smaller pair set back behind the end of the green.
    {
      type: 'councilPlain',
      road: 'w3994608',
      edge: 3,
      depth: 8.1,
      wall: buff,
      upper: cream,
      eaves: 5.25,
      ridge: 7.8,
      stack: 'far',
      pots: 2,
      plot: 3.4,
      screen: false,
      garden: 'beds',
      drive: 'none',
      homes: [
        ['w179616798', 'L', { paint: '#69483d', porch: 'hood' }],
        ['w179616802', 'R', { paint: '#405b65', porch: 'glazed' }],
      ],
    },
    // A separate detached roof with its ridge running back into the plot.
    {
      type: 'councilPlain',
      edge: 3,
      ridges: 'each',
      roof: 'hip',
      eaves: 5.48,
      ridge: 7.28,
      setBack: 1.82,
      depth: 9.98,
      stretch: [0, 0, 0, 2.01],
      wall: 'gault:#c9af84',
      cover: 'slate:#635f59',
      stack: 'none',
      glazing: 'top',
      porch: 'hood',
      garden: 'hedge',
      drive: 'front',
      screen: false,
      homes: [['w131593102', 'R', { paint: '#efeadd' }]],
    },
    // The leading edge of both roof slopes is about 2 m back from
    // the mapped front. The flat return at no. 2 ends short of no. 3.
    {
      type: 'councilRow',
      ...laburnum,
      edge: 3,
      ridge: 7.55,
      setBack: 1.84,
      depth: 10.14,
      stretch: [0, 0, 0, 1.86],
      homes: [
        [
          'w131593105',
          'L',
          {
            paint: '#3c5552',
            garden: 'picket',
            drive: 'front',
            glazing: 'top',
            porch: 'hood',
          },
        ],
        [
          'w430319380',
          'R',
          {
            wall: 'gault:#c7b187',
            paint: '#eef0e6',
            garden: 'open',
            drive: 'full',
            add: [
              {
                at: [6.06, 10.76, 3.97, 9.86],
                wing: {
                  eaves: 5.27,
                  roof: 'flat',
                  wall: 'gault:#c3aa80',
                  trim: '#ede8d9',
                  walls: {
                    front: { lower: [[0.48, 1.93, 2]], upper: [[0.52, 1.69, 3]] },
                  },
                },
              },
            ],
          },
        ],
      ],
    },
    {
      type: 'councilRow',
      ...laburnum,
      edge: 3,
      plot: 9.48,
      garden: 'open',
      bins: false,
      homes: [
        [
          'w131593093',
          'L',
          {
            wall: 'gault:#daca96',
            loft: ['solar'],
            glazing: 'bars',
            paint: '#643d31',
            porch: 'lean',
            drive: 'front',
            paving: 'block',
          },
        ],
        [
          'w430319439',
          'R',
          {
            paint: '#f4f0eb',
            drive: 'none',
            stepColour: '#a68e68',
            // Boarded gate, then the tapered garden boundary. Keep the
            // gate in the same plan as the walkable gap beside the drive.
            fences: [
              ['fence', [10.92, 3.18], [14.27, 3.18], 1.61, '#806450'],
              ['fence', [14.27, 3.18], [9.02, -9.45], 1.19, '#99664d'],
              ['fence', [-0.021, -0.12], [-0.021, -8.54], 1.02, '#75533e'],
            ],
            add: [
              {
                at: [5.62, 10.98, 3.16, 9.38],
                wing: {
                  eaves: 5.21,
                  roof: 'flat',
                  wall: 'brick:#a48671',
                  trim: '#efeae3',
                  walls: {
                    front: {
                      lower: [[0.536, 1.691, 2, 2.17, 1.095]],
                      upper: [
                        [0.124, 0.58, 1, 4.53, 1.143],
                        [0.53, 1.71, 3, 4.53, 1.143],
                      ],
                    },
                  },
                },
              },
            ],
          },
        ],
      ],
    },
    {
      type: 'councilRow',
      ...laburnum,
      edge: 2,
      eaves: 5.42,
      ridge: 7.63,
      plot: 5.42,
      cover: 'slate:#5d5955',
      homes: [
        [
          'w131593098',
          'L',
          {
            garden: 'hedge',
            drive: 'none',
            porch: 'glazed',
            paint: '#edece0',
            wall: 'gault:#c8b188',
          },
        ],
        [
          'w430319512',
          'R',
          {
            garden: 'open',
            drive: 'front',
            paving: 'gravel',
            paint: '#42595b',
            glazing: 'top',
          },
        ],
      ],
    },
    {
      type: 'councilRow',
      ...laburnum,
      edge: 1,
      depth: 7.93,
      eaves: 5.35,
      ridge: 7.57,
      rear: 3.03,
      garden: 'beds',
      homes: [
        ['w131593101', 'L', { paint: '#45534a', drive: 'front', porch: 'hood' }],
        [
          'w430319559',
          'R',
          {
            paint: '#eae6d7',
            drive: 'none',
            garden: 'wall',
            gardenWall: buff,
            glazing: 'top',
          },
        ],
      ],
    },
  ],
} satisfies StreetStudy
