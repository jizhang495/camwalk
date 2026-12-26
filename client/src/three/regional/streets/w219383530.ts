import type { HomeChange } from '../homeTypes'
import type { StreetStudy } from '../streetStudies'

// Stourbridge Grove. The 2019 oral history records council housing here.
// https://capturingcambridge.org/wp-content/uploads/2019/07/Depot_SECOND_EDITION.pdf#page=136
// Low white box bays, stock brick, brown tiled roofs, paired stacks,
// trimmed hedges and paved drives in the undated street gallery
// https://www.rightmove.co.uk/house-prices/cb1/stourbridge-grove.html
// Plot widths, passages and turns follow the December 2026 map. EA roof
// fits agree closely along each terrace. The bay rhythm, individual finishes,
// exact openings, gardens and treatment of the garden sides are estimates.

const north: HomeChange = {
  road: 'w3752158',
  edge: 3,
  thrift: true,
  wall: 'gault:#cbb688',
  cover: 'plain:#52453d',
  crest: '#634237',
  gutter: '#433d39',
  stack: 'far',
  stackWall: 'gault:#bca477',
  pots: 4,
  bay: { wide: 2.12, out: 0.53, lights: 3, base: 'painted:#e5dfd2' },
  hood: '#544e49',
  doorStyle: 'half',
  glazing: 'top',
  upperWindows: [
    [0.23, 1.08, 2],
    [0.69, 1.54, 3],
  ],
  garden: 'hedge',
  drive: 'none',
  gardenWall: 'gault:#bfa579',
}
const spur = 'w3752376'

export default {
  homes: [
    // Leave the cut-throughs on either side of the six clear at both ends.
    {
      type: 'councilRow',
      ...north,
      eaves: 6,
      ridge: 8,
      depth: 8.1,
      homes: [['w430553388', 'L', { paint: '#2f454a', garden: 'open', drive: 'front' }]],
    },
    {
      type: 'councilRow',
      ...north,
      eaves: 6.3,
      ridge: 8.2,
      depth: 8.4,
      homes: [
        ['w133369688', 'R', { paint: '#e8e4d8', garden: 'open', drive: 'front', paving: 'flags' }],
        ['w430553394', 'L', { paint: '#7f382f', garden: 'privet', doorStyle: 'panel' }],
        ['w430553403', 'R', { paint: '#374e57', drive: 'front', paving: 'block' }],
        ['w430553407', 'L', { paint: '#e1ded3', garden: 'wall', glazing: 'plain' }],
        ['w430553410', 'R', { paint: '#30544d', garden: 'hedge', drive: 'front', paving: 'gravel' }],
        ['w430553413', 'L', { paint: '#593c32', garden: 'open', drive: 'front', paving: 'concrete' }],
      ],
    },
    {
      type: 'councilRow',
      ...north,
      eaves: 6.35,
      ridge: 8.23,
      depth: 8.35,
      cover: 'plain:#56483e',
      wall: 'gault:#c7b086',
      homes: [
        ['w133369685', 'R', { paint: '#344755', garden: 'open' }],
        ['w430553418', 'L', { paint: '#f1eadb', garden: 'fence', drive: 'front', paving: 'concrete' }],
        ['w430553421', 'R', { paint: '#39564a', garden: 'wall', drive: 'front', paving: 'block' }],
        ['w430553422', 'L', { paint: '#815249', garden: 'privet' }],
        ['w430553424', 'R', { paint: '#eeeeea', glazing: 'plain', drive: 'front', paving: 'flags' }],
        ['w430553425', 'L', { paint: '#305066', garden: 'picket' }],
        ['w430553432', 'R', { paint: '#47443c', doorStyle: 'panel', drive: 'front', paving: 'block' }],
        ['w430553433', 'L', { paint: '#e2d8c9', garden: 'wall' }],
        ['w430553434', 'R', { paint: '#863e38', garden: 'hedge', drive: 'front', paving: 'gravel' }],
        ['w430553436', 'L', { paint: '#325850', garden: 'open', drive: 'front', paving: 'flags' }],
      ],
    },
    // South of the bend a service way passes close behind the houses.
    {
      type: 'detached',
      road: spur,
      edge: 2,
      eaves: 5.9,
      ridge: 8.05,
      depth: 7.3,
      wall: 'gault:#c4ae82',
      garden: 'open',
      drive: 'none',
      screen: false,
      homes: [
        [
          'w133371766',
          'C',
          {
            paint: '#394b4d',
            porch: 'hood',
            bay: false,
            lower: [
              [0.2, 2.12, 3],
              [0.8, 2.12, 3],
            ],
            upperWindows: [
              [0.2, 1.65, 3],
              [0.5, 1.06, 2],
              [0.8, 1.65, 3],
            ],
            walls: {
              rear: {
                door: 0.26,
                lower: [
                  [0.57, 1.55, 2],
                  [0.8, 1.48, 2],
                ],
                upper: [
                  [0.2, 1.28, 2],
                  [0.53, 1.5, 2],
                  [0.8, 1.42, 2],
                ],
              },
            },
          },
        ],
      ],
    },
    {
      type: 'councilRow',
      road: spur,
      edge: 2,
      eaves: 6.2,
      ridge: 8.05,
      depth: 7.9,
      bay: { wide: 2.32, lights: 3 },
      wall: 'gault:#c3ad80',
      glazing: 'top',
      porch: 'hood',
      stack: 'door',
      homes: [
        ['w133369696', 'R', { paint: '#6c4031', garden: 'hedge', drive: 'none' }],
        ['w430376436', 'L', { paint: '#edebdb', garden: 'open', drive: 'front', paving: 'block' }],
      ],
    },
    // The last pair sits diagonally to the road and faces the fork.
    {
      type: 'councilPlain',
      road: 'w3752158',
      edge: 2,
      depth: 8.2,
      eaves: 6.2,
      ridge: 8,
      wall: 'gault:#cdb687',
      cover: 'plain:#57453d',
      porch: 'hood',
      glazing: 'top',
      stack: 'door',
      lower: [[0.65, 2.4, 4]],
      upperWindows: [
        [0.23, 1.36, 2],
        [0.66, 1.95, 3],
      ],
      plot: 4.5,
      garden: 'open',
      drive: 'none',
      homes: [
        ['w430376481', 'R', { paint: '#30495b', walls: { left: { upper: [[0.7, 1.04, 2]] } } }],
        [
          'w133369697',
          'L',
          { paint: '#f1ecde', walls: { right: { upper: [[0.35, 1.26, 2]], lower: [[0.63, 1.52, 2]] } } },
        ],
      ],
    },
  ],
} satisfies StreetStudy
