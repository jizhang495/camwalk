import type { HomeChange } from '../homeTypes'
import type { StreetStudy } from '../streetStudies'

// Brunswick Terrace, Nos 1 to 25 on the west side and Nos 2 to 10 on the east. The kerbs are in
// places/narrowBrunswick.ts, and the terrace of the 1970s further north is a model of its own.
//
// Measured: eaves, ridges, stacks and party walls, from the Environment Agency 1 m height survey
// of 2022, about 0.4 m either way.
// Seen, all for looking only: Nos 1 to 25 from above in the particulars of No 9,
// https://www.rightmove.co.uk/properties/165689528 (2025), with five early cottages of small panes
// at the south end, a blue door at No 7 and a green one at No 9, then eight later houses under
// mossy tiles with buff heads, white doors and low walls of red brick. No photograph of the
// east side was found, so its bricks, heads, doors and gardens are estimates. So are the other
// doors, the side of the doors of Nos 11 to 25, and all backs.
// Cars stand in one row against the west kerb, seen from above in the same particulars. Here
// only as many stand there as leave the way to each door open. Places and colours are estimates.
const cottage: HomeChange = {
  eaves: 4.9,
  ridge: 7,
  ridgeAt: 3.6,
  rearEaves: 5.2,
  wall: 'gault:#b3a27c',
  cover: 'slate:#66686c',
  arch: 'gauged',
  lintel: 'gault:#c0ac84',
  porch: 'round',
  ring: 'render:#e9e6dc',
  panes: [3, 2],
  heads: [2.28, 4.5],
  tall: [1.45, 1.3],
  lower: [[0.7, 1, 1]],
  upperWindows: [[0.6, 0.92, 1]],
  stack: 'far',
  pots: 2,
  stackRows: 1,
  stackHigh: 1.1,
}
const own = (paint: `#${string}`): HomeChange => ({ ...cottage, paint })

export default {
  // The kerbs of places/narrowBrunswick.ts take the place of the standard ones, which would reach the garden walls.
  footway: 0.15,
  parking: [
    [1, 27.6, -1.05, 1],
    [1, 37.6, -1.05, 4],
    [1, 47.6, -1.05, 0],
    [1, 57.6, -1.05, 2],
  ],
  homes: [
    {
      type: 'lintelRow',
      edge: 1,
      footway: 3.28,
      depth: 7.9,
      eaves: 5.3,
      ridge: 7.9,
      ridgeAt: 4,
      wall: 'gault:#b9a67c',
      cover: 'plain:#66645a',
      lintel: 'render:#cbb48a',
      sill: '#cbb48a',
      heads: [2.38, 4.92],
      paint: '#e9e7e0',
      panes: [2, 1],
      garden: 'wall',
      gardenWall: 'brick:#8c6250',
      divider: 'wall',
      pots: 4,
      homes: [
        [
          'w158062628',
          'LLLLLLRLRLRLR',
          {
            at: [4.1, 8.2, 12.3, 16.4, 20.5, 25.49, 30.48, 35.47, 40.46, 45.45, 50.44, 55.43],
            each: {
              0: own('#26343c'),
              1: own('#6b2a2c'),
              2: own('#e6e3d8'),
              3: own('#3f6f9b'),
              4: own('#3c5e45'),
            },
          },
        ],
      ],
    },
    {
      type: 'lintelRow',
      edge: 3,
      // The wall of the north home needs 75 cm behind it.
      footway: 3.22,
      depth: 8,
      eaves: 5.3,
      ridge: 7.4,
      ridgeAt: 4,
      wall: 'gault:#ae9c75',
      heads: [2.38, 4.92],
      panes: [2, 1],
      garden: 'wall',
      gardenWall: 'gault:#a3936f',
      divider: 'wall',
      pots: 4,
      outrigger: { two: 3.2, one: 1.8 },
      homes: [
        [
          'w158062629',
          'LRLRL',
          {
            each: {
              0: { paint: '#2f4a55' },
              1: { paint: '#e6e3d8' },
              2: { paint: '#7a2a2b' },
              3: { paint: '#26282a' },
              4: { paint: '#4d6b58' },
            },
          },
        ],
      ],
    },
  ],
} satisfies StreetStudy
