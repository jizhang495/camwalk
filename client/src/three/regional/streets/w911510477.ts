import type { StreetStudy } from '../streetStudies'

// D10 B185. Nos 1, 3 and 5 on the south-west side of Green End Road.
// https://www.geograph.org.uk/photo/5289306 JThomas, 18 February 2017.
// The shared hip and central stack belong to the pebble-dashed pair.
// The EA survey gives No 3's ridge at 7.5 m and No 5's eaves and ridge
// at 5.3 and 7.1 m. Estimate a common pair eaves height from the bays,
// the rear lean-tos from the outlines, and timber on the white gable.
// greenEndCorner lays out the separate driveways behind the cycleway.
const dash = 'dash:#c4b69b'
const frame = '#eeeae3'
export default {
  tarmac: true,
  surface: 'asphalt:#afaead',
  posts: [[0, -1, 20.02, 'pole', 0.31, 8.21]],
  homes: [
    {
      type: 'hoodedRow',
      edge: 3,
      eaves: 5.32,
      ridge: 7.5,
      depth: 6.66,
      rear: { eaves: 2.4, ridge: 3.26, roof: 'lean', wall: dash },
      roof: 'hip',
      cover: 'plain:#744839',
      crest: '#794832',
      trim: '#544740',
      gutter: '#383231',
      wall: dash,
      upper: dash,
      sides: dash,
      quoins: false,
      stack: 'far',
      stackWall: 'brick:#785044',
      stackBand: 'brick:#70483b',
      stackHigh: 1.17,
      pots: 4,
      plinth: 'brick:#754536',
      heads: [2.41, 4.98],
      tall: [1.56, 1.43],
      frame,
      glazing: 'top',
      bay: {
        shape: 'canted',
        wide: 2.54,
        out: 0.54,
        at: 0.733,
        lights: 3,
        top: 'hood',
        base: 'brick:#9b5b49',
        fascia: '#534841',
      },
      lower: [],
      upperWindows: [
        [0.225, 1.16, 2],
        [0.716, 1.61, 2],
      ],
      // Each entrance is a separate tiled lean-to. A continuous
      // canopy would cover the little flat heads on both bays.
      doorStyle: 'none',
      porch: 'none',
      garden: 'none',
      drive: 'none',
      bins: false,
      homes: [
        [
          'w131202557',
          'R',
          {
            walls: { right: { lower: [[0.72, 0.8, 1]], upper: [[0.32, 0.93, 1]] } },
            add: [
              {
                at: [3.62, 6.06, -1.27, 0],
                wing: {
                  eaves: 2.29,
                  ridge: 3.08,
                  roof: 'lean',
                  wall: 'brick:#8a4936',
                  paint: '#79402f',
                  walls: {
                    front: { door: 0.59, lower: [[0.18, 0.45, 1, 2.09, 1.44]] },
                    left: { lower: [] },
                    right: { lower: [[0.5, 0.84, 2, 2.09, 1.44]] },
                  },
                },
              },
            ],
          },
        ],
        [
          'w875921295',
          'L',
          {
            bay: { at: 0.697 },
            upperWindows: [[0.675, 1.72, 2]],
            add: [
              {
                at: [-0.91, 1.41, -1.39, 0],
                wing: {
                  eaves: 2.39,
                  ridge: 2.91,
                  roof: 'lean',
                  wall: 'brick:#9e5539',
                  paint: '#935c38',
                  walls: {
                    front: { door: 0.46, lower: [[0.84, 0.32, 1, 2.05, 1.68]] },
                    left: { lower: [] },
                    right: { lower: [] },
                  },
                },
              },
            ],
          },
        ],
      ],
    },
    {
      type: 'timberedSemi',
      road: 'w53019315',
      edge: 1,
      eaves: 5.3,
      ridge: 7.1,
      depth: 8.11,
      rear: [2.47, 3.31, 'lean'],
      cover: 'plain:#58473e',
      crest: '#674534',
      trim: '#352f2e',
      gutter: '#292724',
      wall: 'render:#f0edeb',
      upper: 'render:#eeebe6',
      sides: 'render:#d7d1ce',
      quoins: 'brick:#874332',
      ring: 'brick:#934b33',
      stack: 'right',
      stackHigh: 1.43,
      stackWall: 'brick:#985946',
      stackBand: 'brick:#794031',
      pots: 2,
      bay: {
        shape: 'bow',
        at: 0.68,
        wide: 2.87,
        out: 0.8,
        storeys: 2,
        lights: 4,
        top: 'flat',
        base: 'render:#e5e1dd',
        apron: 'render:#ede8e2',
      },
      gables: [{ wide: 3.05, out: 0.81, top: 6.91, wall: 'render:#eae9e3', timber: '#282321' }],
      door: 1.27,
      doorStyle: 'half',
      porch: 'arch',
      porchSize: [1.54, 0.52],
      paint: '#5a4435',
      upperWindows: [[0.183, 1.19, 2]],
      heads: [2.44, 5.03],
      tall: [1.56, 1.39],
      frame,
      garden: 'none',
      drive: 'none',
      screen: false,
      bins: false,
      homes: [['w131202559', 'L']],
    },
  ],
} satisfies StreetStudy
