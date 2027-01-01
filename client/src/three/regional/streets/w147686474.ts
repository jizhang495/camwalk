import type { Wing } from '../homeTypes'
import type { StreetStudy } from '../streetStudies'

// D10 B154. The flats at 56, 60 and 62 back on to The Mews. Their
// front gardens and entrances are all on Green End Road. The rear wall of
// 60 is a second polygon. Keep the private street and its gates as mapped.
// https://democracy.cambridge.gov.uk/documents/s2503/Item%203a%2010-0672-FUL%20Report.pdf#page=1
const front = 'w53019315'
const buff = 'gault:#d3bc93'
const white = '#efeee7'
const clay = 'agedClay:#9e4c36'
const blind = { lower: [], upper: [] }
const gable: Wing = {
  eaves: 5.611,
  ridge: 7.862,
  roof: 'gable',
  walls: { front: { lower: [[0.5, 1.747, 3]], upper: [[0.5, 1.747, 3]] }, left: blind, right: blind },
}

// Flat roofs and plain white spandrels. The two houses have different
// joinery. Their brick arches stand between wide and narrow projections.
function projection(width: number, lights: number, trim: `#${string}`): Wing {
  return {
    eaves: 5.643,
    roof: 'flat',
    wall: 'render:#e7e5dc',
    trim,
    walls: {
      front: { lower: [[0.5, width, lights]], upper: [[0.5, width, lights]] },
      left: blind,
      right: blind,
    },
  }
}

export default {
  homes: [
    // Two matching brick gables flank the recessed dark door.
    // https://www.rightmove.co.uk/house-prices/details/6e78be45-b2b2-42ce-90c7-b8449e1ea87e
    {
      type: 'flats',
      road: front,
      edge: 7,
      floors: 2,
      eaves: 5.692,
      ridge: 8.302,
      depth: 9.102,
      roof: 'hip',
      cover: 'plain:#56514e',
      wall: 'gault:#d9bf94',
      trim: white,
      gutter: '#544d40',
      porch: 'none',
      door: 8.223,
      doorStyle: 'tall',
      paint: '#3a3833',
      lower: [
        [0.081, 1.394, 2],
        [0.878, 1.158, 2],
      ],
      upperWindows: [
        [0.081, 1.394, 2],
        [0.878, 1.158, 2],
      ],
      tall: [1.468, 1.412],
      heads: [2.441, 5.196],
      glazing: 'plain',
      frame: white,
      add: [
        { at: [2.536, 7.554, -0.876, 0], wing: gable },
        { at: [8.916, 13.718, -0.876, 0], wing: gable },
      ],
      rear: [5.623, 7.846, 'hip'],
      garden: 'open',
      drive: 'full',
      paving: 'tarmac',
      bins: false,
      homes: [['w131219858', 'C']],
    },

    // https://www.rightmove.co.uk/house-prices/details/cb0df95f-4077-4905-a384-42e3d2b56625
    // https://www.rightmove.co.uk/house-prices/details/52620ffa-fc72-43f6-ad73-ea702ee5d656
    {
      type: 'flats',
      road: front,
      edge: 3,
      floors: 2,
      eaves: 5.796,
      ridge: 8.151,
      roof: 'hip',
      cover: clay,
      crest: '#9f503b',
      wall: buff,
      gutter: '#443329',
      frame: white,
      trim: white,
      glazing: 'top',
      tall: [1.295, 1.393],
      heads: [2.457, 5.376],
      doorStyle: 'half',
      porch: 'arch',
      porchSize: [1.583, 0.675],
      paint: white,
      ring: 'brick:#944c33',
      lower: [],
      stack: 'far',
      stackHigh: 0.961,
      stackWall: buff,
      stackBand: 'brick:#904529',
      pots: 2,
      garden: 'none',
      bins: false,
      homes: [
        [
          'w616592049',
          'L',
          {
            door: 3.178,
            upperWindows: [[0.378, 1.142, 2]],
            walls: { rear: blind },
            add: [
              { at: [0.294, 1.931, -0.448, 0], wing: projection(1.477, 2, white) },
              { at: [5.203, 7.817, -0.448, 0], wing: projection(2.435, 3, white) },
            ],
          },
        ],
        [
          'w131219840',
          'R',
          {
            edge: 9,
            depth: 8.235,
            rear: [
              [8.313, [5.54, 7.549, 'hip']],
              [5, 2.704],
            ],
            door: 3.555,
            paint: '#714632',
            frame: '#76472b',
            upperWindows: [[0.367, 1.123, 1]],
            loft: ['light'],
            roofLights: [0.182],
            add: [
              { at: [1.21, 3.974, -0.448, 0], wing: projection(2.593, 3, '#704834') },
              { at: [7.287, 9.192, -0.448, 0], wing: projection(1.745, 2, '#704834') },
            ],
          },
        ],
      ],
    },

    // Garden elevation of No. 60. The rear wall shown in the listing
    // has paired doors and a separate narrow entrance. No public path.
    // https://www.rightmove.co.uk/house-prices/details/12025d8e-c70a-42e3-9801-6b50ff88b811
    {
      type: 'flats',
      edge: 1,
      floors: 2,
      eaves: 5.484,
      ridge: 7.207,
      roof: 'hip',
      ridges: 'across',
      cover: clay,
      wall: buff,
      frame: white,
      gutter: white,
      upperWindows: [
        [0.201, 1.676, 3],
        [0.443, 0.853, 2],
        [0.702, 1.354, 2],
      ],
      lower: [
        [0.201, 1.764, 3, 2.21, 2.079],
        [0.702, 1.354, 2],
      ],
      walls: { rear: blind, left: blind },
      door: 3.861,
      doorStyle: 'tall',
      porch: 'none',
      paint: white,
      glazing: 'plain',
      garden: 'none',
      bins: false,
      homes: [['w615603061', 'C']],
    },
  ],
} satisfies StreetStudy
