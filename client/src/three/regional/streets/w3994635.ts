import type { StreetStudy } from '../streetStudies'
import type { Wing } from '../homeTypes'

// Trafalgar Road: 2 to 34 on the east side in one outline and 9 to 1 on the
// west side in another. Doors stand on the pavement in the east. The west side
// has beds behind low walls.
//
// Measured in the Environment Agency 1 m height survey of 11 December 2019:
// eaves, ridges and the rooms at the back. The party lines follow the chimneys,
// the steps of the ridge and the rear wings, good to about 0.3 m.
// Seen in photographs: every front except 34, which was seen from the end.
//   https://www.geograph.org.uk/photo/6285414 (2 October 2019), looking north
//   https://www.geograph.org.uk/photo/4577970 (15 July 2015), 12 to 34
//   https://www.geograph.org.uk/photo/5106003 (8 April 2016), looking south
//   Cambridge City Council, De Freville conservation area appraisal, doors and
//   the south gable, and sale photographs of 1, 3, 6, 10, 20, 24 and 30.
// Doors have been painted since. 12 had its turquoise door in 2015. The door of
// 34, its rear and the colours of single bricks are estimates.
const dark = 'gault:#8a7a5d',
  pale = 'gault:#b3a27a',
  middle = 'gault:#9f8d68'
const white = 'render:#ece9e1'
/** Two-storey room at the back against a party wall, then a low one. */
const behind = (deep: number, low = 2.6, roof: 'shed' | 'gable' = 'shed'): [number, Wing][] => [
  [deep, { eaves: 4.9, ridge: 5.7, roof }],
  [9, low],
]
/** Flat door head with a rectangular light under it, from 18 to the south. */
const flat = { porch: 'none', doorLintel: true } as const
const tall = {
  ...flat,
  floors: 3,
  eaves: 7.6,
  ridge: 9.5,
  heads: [2.4, 4.75],
  tall: [1.6, 1.35],
  stackHigh: 1.5,
} satisfies StreetStudy['homes'] extends (infer R)[] | undefined ? Partial<R> : never

export default {
  // The mapped half width covers most of both pavements. See places/trafalgar.ts.
  footway: 0.85,
  tarmac: true,
  homes: [
    {
      type: 'roundDoorRow',
      edge: 34,
      eaves: 5.5,
      ridge: 7.2,
      depth: 7.5,
      wall: dark,
      lintel: 'gault:#a3926d',
      panes: [2, 1],
      heads: [2.4, 4.95],
      tall: [1.55, 1.4],
      lower: [[0.7, 0.95, 1]],
      upperWindows: [
        [0.2, 0.75, 1],
        [0.7, 0.9, 1],
      ],
      stackRows: 1,
      pots: 4,
      scraper: true,
      garden: 'paved',
      outrigger: false,
      homes: [
        [
          'w166374913',
          'RLRLLLRLLLLLLLLLL',
          {
            at: [5.2, 10.5, 15.7, 20.9, 25.8, 31.1, 36.2, 41.2, 46.6, 51.7, 56.7, 62.6, 67.2, 71.6, 77, 82],
            each: {
              // Paler brick under a higher ridge.
              0: {
                eaves: 5.6,
                ridge: 8,
                wall: pale,
                lintel: 'gault:#c2b28c',
                paint: '#e4e4df',
                rear: behind(2.6),
              },
              1: {
                eaves: 5.6,
                ridge: 8,
                wall: pale,
                lintel: 'gault:#c2b28c',
                paint: '#4a4f52',
                rear: behind(2.6),
              },
              2: {
                eaves: 5.6,
                ridge: 8,
                wall: pale,
                lintel: 'gault:#c2b28c',
                paint: '#5d6b78',
                doorStyle: 'long',
                rear: behind(2.8, 2.5),
              },
              3: { paint: '#1d6a4e', rear: 2.5 },
              4: { paint: '#1c1e21', doorStyle: 'long', rear: behind(2.8, 2.9) },
              5: {
                paint: '#6cbdb3',
                doorStyle: 'fan',
                rear: [
                  [1.8, [4, 4.8, 'lean']],
                  [9, 2.8],
                ],
              },
              6: { coat: 'painted:#dccdb9', pipe: '#d8c8b4', paint: '#2d3a34', rear: behind(4, 3.2, 'gable') },
              7: { paint: '#5d7081', rear: behind(2.6, 2.7) },
              8: { ...flat, wall: middle, paint: '#4b2f2a', rear: 2.7 },
              9: {
                ...flat,
                wall: middle,
                paint: '#a81e28',
                frame: '#8f1d26',
                gutter: '#8f1d26',
                pipe: '#8f1d26',
                rear: behind(2.8, 3.2, 'gable'),
              },
              10: { ...flat, wall: middle, paint: '#ebebe7', rear: 3.2 },
              // The white door at the left end opens on to a covered passage.
              11: {
                ...flat,
                wall: middle,
                paint: '#1f7fc0',
                door: 1.95,
                lower: [
                  [0.12, 0.96],
                  [0.7, 1, 1],
                ],
                upperWindows: [
                  [0.32, 0.95, 1],
                  [0.7, 0.95, 1],
                ],
                rear: behind(2.4),
              },
              12: { ...flat, wall: middle, lintel: white, paint: '#1d5b45', rear: behind(3) },
              13: { ...flat, coat: 'painted:#eceae3', paint: '#9a3b2a', rear: 2.5 },
              14: { ...tall, wall: 'gault:#8d7f66', paint: '#8fc0d2', rear: 2.5 },
              15: { ...tall, coat: 'painted:#2c5273', paint: '#e6e6e0', rear: behind(2.4, 2.4) },
              16: {
                ...tall,
                ridge: 9.9,
                wall: 'gault:#857659',
                sides: 'gault:#a8976f',
                paint: '#3a4148',
                rear: behind(3.5, 2.5),
                stack: 'none',
                // The end wall runs askew, along the way to Boathouse Court.
                main: [0, 12],
                walls: {
                  right: {
                    lower: [
                      [0.42, 0.95, 1],
                      [0.62, 0.95, 1],
                    ],
                    upper: [
                      [0.42, 0.95, 1],
                      [0.62, 0.95, 1],
                    ],
                  },
                },
              },
            },
          },
        ],
      ],
    },
    // White round arches at 9 and 7, then white bays through both floors.
    {
      type: 'roundDoorRow',
      edge: 1,
      eaves: 5.6,
      ridge: 8.7,
      depth: 8,
      wall: 'gault:#a2916b',
      lintel: white,
      panes: [2, 1],
      heads: [2.45, 5],
      tall: [1.6, 1.45],
      upperWindows: [
        [0.2, 0.75, 1],
        [0.7, 0.95, 1],
      ],
      footway: 3.95,
      garden: 'wall',
      divider: 'wall',
      gardenWall: 'gault:#9a8a68',
      stackRows: 1,
      pots: 4,
      outrigger: false,
      homes: [
        [
          'w166374910',
          'LLLLL',
          {
            at: [5.4, 10.6, 16.4, 22.4],
            each: {
              0: {
                paint: '#34434f',
                rear: false,
                add: [
                  { at: [0, 2.9, 8, 13.4], wing: { eaves: 5, ridge: 6, roof: 'shed' } },
                  { at: [2.9, 5.4, 8, 12.4], wing: 2.7 },
                  { at: [0, 2.9, 13.4, 14.7], wing: 2.8 },
                ],
              },
              1: { paint: '#7b2b2b', rear: behind(2.6, 3) },
              2: {
                ridge: 7.8,
                ...flat,
                paint: '#26384d',
                bay: {
                  shape: 'canted',
                  storeys: 2,
                  wide: 2.5,
                  out: 0.62,
                  top: 'flat',
                  lights: 1,
                  paint: '#c9c2b2',
                },
                wall: dark,
                lower: [],
                upperWindows: [[0.19, 0.85, 1]],
                panes: [1, 1],
                rear: behind(2.8, 2.9),
              },
              3: {
                ridge: 7.8,
                ...flat,
                paint: '#8fb6c4',
                bay: {
                  shape: 'canted',
                  storeys: 2,
                  wide: 2.5,
                  out: 0.62,
                  top: 'flat',
                  lights: 1,
                  paint: '#dddad0',
                },
                wall: dark,
                lower: [],
                upperWindows: [[0.19, 0.85, 1]],
                panes: [1, 1],
                rear: behind(2.8, 2.8),
              },
              4: {
                ridge: 7.8,
                ...flat,
                paint: '#1d4a3c',
                bay: {
                  shape: 'canted',
                  storeys: 2,
                  wide: 2.5,
                  out: 0.62,
                  top: 'flat',
                  lights: 1,
                  paint: '#eceae3',
                },
                wall: dark,
                lower: [],
                upperWindows: [[0.19, 0.85, 1]],
                panes: [1, 1],
                rear: behind(3, 2.4),
              },
            },
          },
        ],
      ],
    },
  ],
} satisfies StreetStudy
