import type { StreetStudy } from '../streetStudies'

// D06 B784-07. The eastern house in the aerial at No. 17 has a
// hipped roof, a large chimney on the west slope and two roof lights.
// The entrance is screened. Keep the route to the house on the east
// described by w1562947905. No extra boundary across its drive.
// https://www.bidwells.co.uk/properties/long-road-cambridge-cambridgeshire2/rps_bid-CAM230514/
export default {
  homes: [
    {
      type: 'detached',
      edge: 0,
      depth: 8.5,
      eaves: 6.4,
      ridge: 8.9,
      roof: 'hip',
      cover: 'slate:#615f61',
      wall: 'gault:#b59a78',
      stack: 'left',
      stackIn: 2.38,
      stackHigh: 0.874,
      stackWall: 'gault:#947e68',
      stackLong: 1.136,
      pots: 3,
      loft: ['lights'],
      trim: '#e4e2da',
      frame: '#e5e3dc',
      sill: '#ddd6ca',
      glazing: 'top',
      overhang: 0.298,
      door: 6.465,
      porch: 'recess',
      sideLight: false,
      doorStyle: 'half',
      garden: 'none',
      drive: 'none',
      screen: false,
      bay: false,
      flatBacks: true,
      thrift: true,
      lower: [
        [0.195, 2.638, 4],
        [0.791, 2.59, 4],
      ],
      upperWindows: [
        [0.132, 1.442, 2],
        [0.376, 1.462, 2],
        [0.62, 1.462, 2],
        [0.865, 1.442, 2],
      ],
      rear: [2.91, 4.317, 'hip'],
      homes: [['w172266375', 'L']],
    },
  ],
} satisfies StreetStudy
