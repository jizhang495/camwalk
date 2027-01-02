import type { StreetStudy } from '../streetStudies'

// Tudor Cottage, 292 Histon Road. Josie Campbell, 21 July 2011.
// https://www.geograph.org.uk/photo/2524722
// Keep the footprint's deep front projection to the left of the door.
// The 2022 EA composite still gives a secondary ridge at about 7 m
// and an 8.2 m ridge behind. Window heights, right-hand entrance,
// rear roof and drive are estimates. The earlier guest-house use
// is unconfirmed today. No public entrance or business signs.
const red = 'brick:#b56647'
const clay = 'plain:#715f4d'
const brown = '#553c2c'

export default {
  homes: [
    {
      type: 'postWarSemi',
      edge: [5, 1],
      roof: 'gable',
      depth: 7.45,
      eaves: 4.94,
      ridge: 8.18,
      wall: red,
      cover: clay,
      trim: brown,
      gutter: '#423328',
      pipe: '#49362c',
      stack: 'middle',
      stackWall: red,
      pots: 1,
      stackLong: 0.76,
      stackHigh: 1.12,
      potColour: '#ad7656',
      frame: brown,
      sill: '#824b37',
      glazing: 'leaded',
      tall: [1.26, 1.04],
      heads: [2.25, 4.36],
      door: 3.03,
      doorStyle: 'stained',
      paint: '#46382b',
      lower: [[0.16, 1.84, 3]],
      upperWindows: [[0.18, 1.42, 2, 4.59, 0.7]],
      porch: 'lean',
      porchSize: [3.67, 1.06],
      porchAt: 0.205,
      hood: clay,
      front: {
        eaves: 4.62,
        ridge: 6.89,
        roof: 'gable',
        walls: {
          front: {
            bay: { shape: 'canted', wide: 3.48, out: 0.69, top: 'hip', hipRise: 0.85, base: red, lights: 3 },
            upper: [[0.5, 1.38, 2, 4.28, 1.03]],
          },
          left: {},
          right: { lower: [[0.51, 0.73, 1]] },
        },
      },
      rear: [4.92, 7.46, 'hip'],
      garden: 'open',
      drive: 'full',
      paving: 'block',
      screen: false,
      homes: [['w170089187', 'R']],
    },
  ],
} satisfies StreetStudy
