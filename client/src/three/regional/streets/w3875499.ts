import type { HomeChange } from '../homeTypes'
import type { StreetStudy } from '../streetStudies'

// Silverwood Close, 10 to 12 and 14 to 16 on the green. Terraces of 1936 to 1938
// by two builders, with a show house in 1936. There is no 13.
// https://capturingcambridge.org/barnwell/silverwood-close/10-silverwood-close/
//
// None of the six has a photograph of its own. Seen on other houses of the
// close: https://www.rightmove.co.uk/properties/161599868 (May 2025),
// https://www.rightmove.co.uk/properties/169028684 (November 2025) and
// https://www.rightmove.co.uk/properties/89940261 (2026). Two front doors stand
// side by side under one tiled lean-to and one small gable with a cogged edge,
// each with a low splayed bay under a flat lead top beside it. The part round
// the doors is brick even where the rest is rendered.
//
// Measured in the Environment Agency survey flown on 11 December 2019: eaves,
// ridges, hips, the gables over 11 with 12 and 14 with 15, box lofts behind 10
// and 15 and the low rooms behind 10, 12, 15 and 16. Which house is rendered and
// what stands in its front garden are estimates. So are the lengths of the fences behind.
const brick = 'brick:#a98368'
/** Half of the tiled roof over a pair of doors. */
const hood = (left: number, right: number) =>
  ({
    at: [left, right, -0.95, 0],
    wing: {
      eaves: 2.38,
      ridge: 2.95,
      roof: 'lean',
      open: 2.3,
      cover: 'plain:#54443b',
      trim: '#ebe9e1',
      wall: 'board:#ebe9e1',
      walls: { front: {}, left: {}, right: {} },
    },
  }) satisfies NonNullable<HomeChange['add']>[number]
/** Board fences down the long lawns behind the houses, from the wall or the end of a rear room. */
const boards = (...lines: [u: number, from: number][]) =>
  lines.map(([u, from]): NonNullable<HomeChange['fences']>[number] => ['fence', [u, from], [u, 40], 1.7])
/** Brick round the doors, cream or white above the sill of the bay. */
const rendered = (colour: `render:#${string}`): HomeChange => ({
  upper: colour,
  split: 0.85,
  sides: colour,
  patches: [[0.16, 1.72, -0.3, 5.2, brick]],
})
const pair = {
  type: 'paleSemi',
  edge: 1,
  eaves: 5.3,
  ridge: 8.1,
  depth: 8,
  roof: 'hip',
  wall: brick,
  cover: 'plain:#5b4a3f',
  crest: '#5e4439',
  overhang: 0.16,
  gutter: '#2b2d2e',
  trim: '#dedbd0',
  glazing: 'top',
  porch: 'none',
  door: 0.86,
  bay: { shape: 'canted', storeys: 1, wide: 2.35, out: 0.55, top: 'flat', lights: 3, at: 0.68 },
  upperWindows: [
    [0.22, 0.8, 1],
    [0.7, 1.3, 2],
  ],
  // The gable over a pair is laid out as a dormer without a window, straight on the eaves.
  dormers: [{ shared: true, at: 0, wide: 3.3, high: 0.02, up: 0.06, lights: 1, wall: brick }],
  stack: 'far',
  stackWall: 'brick:#9a745c',
  pots: 2,
  drive: 'none',
} satisfies HomeChange & { type: 'paleSemi' }

export default {
  footway: 2.4,
  tarmac: true,
  // Grass at the kerb, along the green and between the drives, a telegraph pole and a lamp in it, and cars
  // beside the green: https://www.rightmove.co.uk/properties/161599868. Their places are estimates.
  verges: [
    [0, -1, 7, 27.5],
    [1, -1, 0.1, 9.9],
    [2, -1, 0.1, 5.4],
    [7, -1, 0.2, 4.3],
    [7, -1, 7.8, 12.2],
    [7, -1, 18.9, 42],
    [2, 1, 1, 9],
    [6, 1, 1.6, 6.3],
    [7, 1, 11.1, 14.7],
    [7, 1, 18.6, 22],
  ],
  posts: [
    [2, 1, 5, 'pole'],
    [7, 1, 13, 'lamp'],
  ],
  parking: [
    [0, 19, -1.9, 2],
    [7, 21, -1.9, 0],
    [7, 28, -1.9, 4],
  ],
  homes: [
    {
      ...pair,
      homes: [
        [
          'w884388981',
          'R',
          {
            fences: boards([0, 12.5]),
            garden: 'hedge',
            add: [hood(3.75, 5.45), { at: [0, 5.4, 8, 12.4], wing: 2.6 }],
          },
        ],
        [
          'w884388980',
          'L',
          { fences: boards([0, 12.5]), garden: 'open', drive: 'full', paving: 'gravel', add: [hood(0, 1.7)] },
        ],
        [
          'w884388979',
          'R',
          {
            fences: boards([0, 12.4]),
            ...rendered('render:#e4dab6'),
            loft: ['box'],
            garden: 'wall',
            drive: 'front',
            paving: 'block',
            add: [hood(3.75, 5.45), { at: [0, 5.4, 8, 12.2], wing: [2.6, 3.3, 'lean'] }],
          },
        ],
      ],
    },
    {
      ...pair,
      homes: [
        [
          'w884388984',
          'L',
          {
            fences: boards([0, 8.1]),
            upper: 'render:#eceae4',
            split: 2.75,
            garden: 'wall',
            add: [hood(0, 1.7), { at: [2.9, 5.45, 8, 10.8], wing: [2, 2.7, 'lean'] }],
          },
        ],
        [
          'w884388983',
          'R',
          {
            fences: boards([0, 11.2]),
            ...rendered('render:#e9e7e0'),
            loft: ['box'],
            garden: 'open',
            drive: 'full',
            paving: 'block',
            add: [hood(3.75, 5.46), { at: [0, 5.4, 8, 11], wing: [2, 3.1, 'lean'] }],
          },
        ],
        [
          'w884388982',
          'L',
          {
            fences: boards([0, 11.2], [5.5, 8.1]),
            garden: 'hedge',
            drive: 'front',
            paving: 'concrete',
            add: [hood(0, 1.7)],
          },
        ],
      ],
    },
  ],
} satisfies StreetStudy
