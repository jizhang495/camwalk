import type { HomeChange, HomeOptions, WallPlan, Wing } from '../homeTypes'
import type { StreetStudy } from '../streetStudies'

// Hobart Road, Romsey Town, from the closed junction with Suez Road to Coleridge
// Road, 116 to 150 and 133 to 167. The same long council rows run on round the bend
// at 125 to 131 and down the south end of Suez Road, 107 to 126. On the corner of
// Coleridge Road stands an older rendered terrace of eight.
//
// Measured: eaves, ridge, hips, stacks, box lofts, rooms and sheds behind the houses,
// hedges and cars come from the Environment Agency 1 m height survey flown on 11
// December 2019. The map draws the rows 2 m south of their surveyed roofs on the
// north side and 5 m north of them on the south side. Each row was fitted to its roof
// first, so that rooms and hedges belong to the right house. The mapped place is kept.
//
// Seen:
// - https://www.geograph.org.uk/photo/7549252 (23 July 2023), the junction: 108 to 114
//   Suez Road with their doors, roof lights and dishes, 108 while it was extended, the
//   hipped end of 133 Hobart Road and the rows behind it, lamps and a pole
// - https://capturingcambridge.org/coleridge/st-martin/ a row of ten in 1953, with
//   clipped hedges and the outer doors at both ends
// - https://www.geograph.org.uk/photo/8052241 (20 May 2025), 7335544 (8 November 2022),
//   5691996 (26 February 2018) and 8236585 (19 January 2026), the terrace on Coleridge
//   Road: doors, canted bays, colours, stacks, the white gable and garden wall
//
// Behind the houses the survey shows the lines between the gardens as low strips. That
// they are boarded fences 1.6 m high is an estimate, and so is their length where the
// map pushes the gardens of two streets into each other.
//
// Estimated: door colours except those of the two corners, what the drives are paved
// with, whether a low edge is a fence, a paling or a wall, sizes of the new room beside
// 108, windows in the longer end of 107 and the places of lamps, poles and cars.

// The same build as in w4196805.ts and w4196808.ts. Homes run L, R, L, R from the left
// end, which puts a stack and a pair of bays on every other party wall.
const council: HomeChange = {
  cover: 'concrete:#4d4039',
  bay: { wide: 2.35, at: 0.67 },
  upperWindows: [
    [0.19, 0.98, 2],
    [0.67, 1.16, 2],
  ],
  pipes: 'stack',
  stackBand: 'brick:#a8573f',
  eaves: 5.4,
  ridge: 8.4,
  depth: 8.2,
}
// One small window near the back is all these flanks have. It shows on the photograph of 133.
const flank = {
  left: { left: { upper: [[0.14, 0.5, 1]] } },
  right: { right: { upper: [[0.86, 0.5, 1]] } },
} satisfies Record<string, { left?: WallPlan; right?: WallPlan }>

type Piece = NonNullable<HomeOptions['add']>[number]
type Fence = NonNullable<HomeOptions['fences']>[number]
/** Room behind the house: left, right, front and back, then the wing. */
const room = (left: number, right: number, front: number, back: number, wing: Wing): Piece => ({
  at: [left, right, front, back],
  wing,
})
/**
 * Boarded shed in the back garden with its door towards the house. No eaves hang below 1.5 m.
 * Heights count from the floor of the house. Where the garden rises behind it, add the rise.
 */
const shed = (
  left: number,
  right: number,
  front: number,
  back: number,
  high = 2.2,
  wall: `#${string}` = '#7d6a52'
): Piece => ({
  at: [left, right, front, back],
  wing: {
    eaves: Math.max(high - 0.3, 1.9),
    ridge: Math.max(high - 0.3, 1.9) + Math.min(0.4, 0.15 * Math.min(right - left, back - front)),
    roof: 'gable',
    wall: `plank:${wall}`,
    cover: 'felt:#57534f',
    walls: { front: { lower: [[0.5, 0.85]] }, left: {}, right: {}, rear: {} },
  },
})
/** Flat outbuilding of brick or block. */
const store = (left: number, right: number, front: number, back: number, high: number): Piece => ({
  at: [left, right, front, back],
  wing: {
    eaves: high,
    wall: 'gault:#b3a078',
    cover: 'felt:#6b655e',
    trim: '#8b867c',
    walls: { front: { door: 0.3, lower: [[0.7, 1.1, 2]] }, left: {}, right: {}, rear: {} },
  },
})
/** Boards between the back gardens. Where a mapped path crosses, the kit ends them before it. */
const back = (deep: number) => ({ deep, kind: 'fence', high: 1.6, gate: 'none' }) as const
/** Hedge or boards along a line down the garden, from the footway to the house. */
const hedge = (u: number, from: number, high: number, to = -1.1): Fence => ['hedge', [u, -from], [u, to], high]
const boards = (u: number, from: number, high: number, to = -0.9): Fence => ['fence', [u, -from], [u, to], high]

/** Rendered front of one house on Coleridge Road in its own colour, without heads over the windows. */
const coat = (wall: NonNullable<HomeOptions['wall']>): HomeChange => ({ wall, lintel: wall })
/** Low white wall of the last two houses there. */
const low = (from: Fence[1], to: Fence[2]): Fence => ['wall', from, to, 0.66, '#dedbd1']
const pair = (left: number, right: number, back: number, under: [number, number]): Piece => ({
  at: [left, right, 7.01, back],
  wing: [5.2, 6.9, 'gable'],
  under,
})

export default {
  // The gardens begin about 5 m from the axis. No photograph shows a verge.
  footway: 1.9,
  tarmac: true,
  // Cars at the kerb between the drives, as in the survey and the photograph of 2023.
  parking: [
    [0, 36.5, 1.9, 4],
    [0, 51.7, -1.9, 1],
    [0, 58, 1.88, 2],
    [1, 10.5, -1.9, 0],
    [1, 26.4, 1.9, 5],
    [1, 43.6, -1.92, 3],
    [1, 55.4, 1.9, 6],
    [1, 69.9, -1.88, 2],
    [1, 81.9, 1.9, 1],
  ],
  // The two lamps and the pole nearest the junction and the lamp near Coleridge Road are in the photographs.
  posts: [
    [0, 1, 24, 'lamp'],
    [0, 1, 49.5, 'lamp'],
    [0, -1, 60, 'pole'],
    [1, 1, 28.5, 'lamp'],
    [1, -1, 29.5, 'pole'],
    [1, 1, 52, 'lamp'],
    [1, -1, 66, 'pole'],
    [1, 1, 80, 'lamp'],
    [1, 1, 104, 'lamp'],
  ],
  homes: [
    // North side, from the junction to Coleridge Road.
    // 116 to 122. The map leaves no room for the back garden of 116 beside those of Suez Road.
    {
      type: 'councilRow',
      ...council,
      yard: back(19),
      edge: 3,
      homes: [
        [
          'w430553195',
          'L',
          { garden: 'beds', drive: 'none', walls: flank.left, fences: [hedge(5.4, 2.7, 1.1)] },
        ],
        [
          'w430553194',
          'R',
          {
            garden: 'open',
            drive: 'none',
            add: [room(1.6, 5.4, 8.2, 10.4, [2.2, 3, 'lean']), shed(0.4, 2.5, 12.6, 16.2, 2.3)],
          },
        ],
        [
          'w430553188',
          'L',
          { garden: 'hedge', drive: 'none', add: [room(4, 5.7, 8.2, 9.9, [2, 2.8, 'lean'])] },
        ],
        [
          'w172640778',
          'R',
          {
            garden: 'picket',
            drive: 'none',
            yard: false,
            walls: flank.right,
            add: [room(0, 5.2, 8.2, 11.4, 2.8)],
          },
        ],
      ],
    },
    // 124 to 142, ten houses in one outline, 3 m further back than their neighbours. The ground rises
    // by a metre along the row. Its doorsteps stand on the mapped line and the wall just behind.
    {
      type: 'councilRow',
      ...council,
      yard: back(24),
      edge: 3,
      setBack: 0.09,
      homes: [
        [
          'w172640767',
          'LRLRLRLRLR',
          {
            each: {
              // The mapped path to the back passes this end behind a hedge.
              0: {
                garden: 'open',
                drive: 'none',
                bins: false,
                walls: flank.left,
                fences: [hedge(5.5, 5.8, 1), ['hedge', [-0.95, 7.6], [-0.95, 14], 1.9]],
              },
              1: { garden: 'hedge', drive: 'none', add: [shed(0.1, 1.6, 15.6, 18, 2.75)] },
              2: { garden: 'fence', drive: 'front', fences: [hedge(5.4, 5.8, 1.1)] },
              3: { garden: 'open', drive: 'front', add: [room(0.4, 4.2, 8.2, 11.5, [2.5, 3.3, 'lean'])] },
              4: { garden: 'picket', drive: 'front', divider: 'hedge' },
              5: { garden: 'open', drive: 'front', add: [shed(3.2, 5.5, 10.2, 13, 3, '#6d5f50')] },
              6: {
                garden: 'fence',
                drive: 'front',
                fences: [hedge(5.4, 5.8, 1.25)],
                add: [shed(1.6, 4.9, 20.4, 24, 2.1)],
              },
              7: { garden: 'hedge', drive: 'none', loft: ['box'], add: [shed(3.1, 5.4, 19.4, 23.2, 2.9)] },
              8: { garden: 'open', drive: 'front', fences: [hedge(4, 5.8, 1.15)] },
              9: { garden: 'open', drive: 'full', walls: flank.right },
            },
          },
        ],
      ],
    },
    // 144 to 150. The last house has a second floor over the rooms behind it.
    {
      type: 'councilRow',
      ...council,
      yard: back(24),
      edge: 3,
      homes: [
        [
          'w430553227',
          'L',
          {
            garden: 'beds',
            drive: 'none',
            walls: flank.left,
            fences: [['hedge', [-2.6, -2.2], [-2.6, 5], 1.9]],
            add: [room(0, 2.7, 8.2, 12.9, [4.5, 5.1, 'hip']), room(2.7, 5.2, 8.2, 11.2, 2.5)],
          },
        ],
        ['w430553217', 'R', { garden: 'open', drive: 'none' }],
        [
          'w430553215',
          'L',
          { garden: 'hedge', drive: 'none', loft: ['box'], add: [room(0.1, 4.8, 8.2, 14.2, 3.3)] },
        ],
        // The mapped path runs 2 m beside this end.
        ['w172640760', 'R', { garden: 'picket', drive: 'none', divider: 'hedge', walls: flank.right }],
      ],
    },

    // South side, from the bend to Coleridge Road.
    // 125 to 131. A thick hedge has grown up in front of the first house.
    {
      type: 'councilRow',
      ...council,
      yard: back(24),
      road: 'w4196808',
      edge: 1,
      homes: [
        [
          'w172640774',
          'L',
          { garden: 'hedge', drive: 'none', walls: flank.left, add: [shed(3, 5.6, 12.6, 17, 2.8)] },
        ],
        ['w430376252', 'R', { garden: 'hedge', drive: 'none', loft: ['box'] }],
        ['w430376253', 'L', { garden: 'open', drive: 'none', add: [shed(0, 0.9, 11.6, 13.4, 2.1)] }],
        // The map leaves no room for this garden beside those of Suez Road.
        ['w430376257', 'R', { garden: 'open', drive: 'none', yard: false, walls: flank.right }],
      ],
    },
    // 133 to 139.
    {
      type: 'councilRow',
      ...council,
      yard: back(24),
      edge: 1,
      homes: [
        [
          'w172640770',
          'L',
          { garden: 'open', drive: 'none', walls: flank.left, fences: [boards(5.6, 2.2, 0.9)] },
        ],
        [
          'w430553203',
          'R',
          {
            garden: 'open',
            drive: 'none',
            add: [
              room(0, 5.5, 8.2, 10.8, [2.2, 3.3, 'lean']),
              shed(2.8, 5.2, 19, 22.6, 2.8, '#6a6353'),
              store(0.4, 3.7, 23.2, 28.4, 2.7),
            ],
          },
        ],
        ['w430553205', 'L', { garden: 'picket', drive: 'none' }],
        [
          'w430553208',
          'R',
          {
            garden: 'open',
            drive: 'none',
            walls: flank.right,
            fences: [hedge(0.3, 2.2, 1.1)],
            add: [shed(0.2, 2.2, 18.3, 21.3, 2.35)],
          },
        ],
      ],
    },
    // 141 to 159, ten in one outline, set back like the row across the road.
    {
      type: 'councilRow',
      ...council,
      yard: back(24),
      edge: 1,
      setBack: 0.09,
      homes: [
        [
          'w172640765',
          'LRLRLRLRLR',
          {
            each: {
              0: { garden: 'hedge', drive: 'none', flank: 'hedge', walls: flank.left },
              1: {
                garden: 'picket',
                drive: 'front',
                add: [room(1.6, 5.6, 8.2, 10.6, [2.1, 2.8, 'lean']), shed(1.2, 2.7, 19, 21.6, 2.4)],
              },
              2: { garden: 'open', drive: 'front', fences: [hedge(4.5, 5.4, 1.05)] },
              3: { garden: 'open', drive: 'full' },
              4: { garden: 'open', drive: 'front', fences: [boards(5.5, 5.4, 1)] },
              5: { garden: 'hedge', drive: 'none', add: [room(0.2, 3.5, 8.2, 12.2, 2.8)] },
              6: {
                garden: 'fence',
                drive: 'front',
                loft: ['box'],
                fences: [hedge(5.4, 5.4, 1.05)],
                add: [store(0.2, 5.4, 21.7, 24.6, 2.7)],
              },
              7: { garden: 'picket', drive: 'none' },
              8: { garden: 'hedge', drive: 'front' },
              9: { garden: 'fence', drive: 'front', walls: flank.right },
            },
          },
        ],
      ],
    },
    // 161 to 167. Two lofts side by side and rooms behind three of the four.
    {
      type: 'councilRow',
      ...council,
      yard: back(24),
      edge: 1,
      homes: [
        [
          'w172640763',
          'LRLR',
          {
            each: {
              0: { garden: 'hedge', drive: 'none', walls: flank.left, add: [shed(2, 4.6, 18, 22.6, 2.4)] },
              1: {
                garden: 'picket',
                drive: 'none',
                divider: 'hedge',
                loft: ['box'],
                add: [room(0, 5.7, 8.2, 11.4, 3.2), shed(0.5, 3.8, 23, 26, 2.3)],
              },
              2: { garden: 'hedge', drive: 'none', loft: ['box'], add: [room(0, 4.7, 8.2, 10.8, 3)] },
              3: {
                garden: 'open',
                drive: 'none',
                walls: flank.right,
                add: [room(2.6, 5.7, 8.2, 10.4, [2, 2.8, 'lean']), shed(0.3, 2.3, 25.4, 30, 2.1)],
              },
            },
          },
        ],
      ],
    },

    // Suez Road south of the junction, west side, 126 to 108. The mapped end stands 5 m too close to
    // Hobart Road, so the party lines are a quarter of a metre narrower. That leaves room for the
    // brick addition of 2023 beside 108, whose hip became a gable with a dormer at the back.
    {
      type: 'councilRow',
      ...council,
      yard: back(17),
      road: 'w4196806',
      edge: 0,
      roof: ['hip', 'gable'],
      homes: [
        [
          'w172640761',
          'LRLRLRLRLR',
          {
            at: [5.4, 10.8, 16.2, 21.6, 27, 32.4, 37.8, 43.2, 48.6],
            each: {
              0: {
                garden: 'open',
                drive: 'full',
                walls: flank.left,
                fences: [['hedge', [-1.7, -5.4], [-1.7, 9.6], 1.5]],
              },
              1: { garden: 'open', drive: 'front' },
              2: { garden: 'hedge', drive: 'front' },
              3: { garden: 'open', drive: 'front', fences: [hedge(1.6, 5.4, 1.1)] },
              4: {
                garden: 'fence',
                drive: 'front',
                loft: ['box'],
                add: [room(0.2, 5.3, 8.2, 10.4, [2.2, 3.2, 'lean'])],
              },
              5: { garden: 'hedge', drive: 'none', add: [shed(2.5, 5.2, 19.2, 22, 2.65)] },
              6: { garden: 'open', drive: 'front', paint: '#2a2e35', add: [shed(1.2, 3, 19.4, 22.4, 2.65)] },
              7: {
                garden: 'hedge',
                drive: 'none',
                paint: '#1f2124',
                loft: ['box', 'light'],
                roofLights: [0.24, 0.42, 0.62],
                add: [room(0.1, 4.9, 8.2, 11, 2.9)],
              },
              // The clipped hedge between this garden and the next stands taller than the rest.
              8: { garden: 'hedge', drive: 'none', paint: '#7e2229', fences: [hedge(5.1, 5.6, 1.8)] },
              9: {
                main: [0, 5.4],
                side: false,
                // Measured over the whole outline, which reaches 2.3 m beyond the gable.
                door: 3.3,
                bay: { wide: 2.35, at: 0.77 },
                upperWindows: [
                  [0.436, 0.98, 2],
                  [0.77, 1.16, 2],
                ],
                garden: 'open',
                drive: 'front',
                paint: '#1d5650',
                loft: ['box'],
                walls: { right: {} },
                // The survey has a hedge along Hobart Road here. The garden ends at the wall of 133.
                yard: false,
                fences: [
                  ['fence', [8.35, 10.9], [9.2, 10.9], 1.6],
                  ['hedge', [9.4, 10.8], [9.4, 24.4], 1.5],
                ],
                add: [
                  room(5.4, 8.3, 1, 10.5, {
                    eaves: 2.75,
                    wall: 'gault:#c6ac7b',
                    cover: 'felt:#6b655e',
                    trim: '#b9b3a6',
                    walls: {
                      front: { lower: [[0.5, 1.2, 2]] },
                      left: {},
                      right: {},
                      rear: { door: 0.3, lower: [[0.68, 1.1, 2]] },
                    },
                  }),
                ],
              },
            },
          },
        ],
      ],
    },
    // East side, 107 to 125. 107 is 3 m longer than the others under the same hipped roof. The mapped
    // end stands too close to Hobart Road for that, so the others are drawn 0.3 m narrower.
    {
      type: 'councilRow',
      ...council,
      yard: back(24),
      road: 'w4196806',
      edge: 2,
      homes: [
        [
          'w172640775',
          'LRLRLRLRLR',
          {
            at: [8.3, 13.63, 18.97, 24.3, 29.63, 34.97, 40.3, 45.63, 50.97],
            each: {
              0: {
                garden: 'open',
                drive: 'none',
                // The hedge cuts the corner behind the long grass of the closed junction.
                fences: [
                  ['hedge', [-1.44, -0.9], [-1.44, -4.7], 1.7],
                  ['hedge', [-1.44, -4.7], [-0.3, -6.37], 1.7],
                  ['hedge', [-0.3, -6.37], [3.37, -5.28], 1.4],
                  ['hedge', [4.43, -4.96], [8.22, -3.83], 1.4],
                ],
                door: 3.9,
                bay: { wide: 2.35, at: 0.786 },
                lower: [[0.17, 1.2, 2]],
                upperWindows: [
                  [0.17, 1.16, 2],
                  [0.48, 0.98, 2],
                  [0.786, 1.16, 2],
                ],
                walls: { left: { upper: [[0.2, 0.5, 1]] } },
              },
              1: {
                garden: 'picket',
                drive: 'none',
                add: [room(1.4, 5.3, 8.2, 11.6, 3.1), store(2.1, 5.2, 17.4, 24.4, 3)],
              },
              // An apple tree fills this garden.
              2: { garden: 'hedge', drive: 'none' },
              3: { garden: 'beds', drive: 'none', add: [shed(3, 5.2, 21.4, 24.8, 2.4)] },
              4: { garden: 'open', drive: 'full', add: [room(0.7, 4.9, 8.2, 10.1, [2, 2.8, 'lean'])] },
              5: {
                garden: 'open',
                drive: 'none',
                add: [room(1.4, 5.2, 8.2, 9.9, [2, 2.8, 'lean']), shed(0.2, 2.5, 22.4, 24.6, 1.9)],
              },
              6: {
                garden: 'open',
                drive: 'none',
                fences: [hedge(2.3, 3.6, 1.05)],
                add: [shed(2.4, 4.3, 22, 24, 1.9)],
              },
              7: { garden: 'open', drive: 'full', add: [room(0.1, 5.3, 8.2, 11.3, 3.2)] },
              8: {
                garden: 'fence',
                drive: 'none',
                loft: ['box'],
                add: [room(0, 4.5, 8.2, 12.6, 3.2), shed(2, 4.2, 23.4, 25.4, 2.1)],
              },
              9: { garden: 'open', drive: 'none', walls: flank.right, fences: [hedge(0.3, 3.6, 0.95)] },
            },
          },
        ],
      ],
    },

    // Coleridge Road, the corner of Hobart Road. The survey has this terrace 1.8 m further north, away
    // from the footway which the map runs through its end. The rear parts of the mapped outline belong
    // to wings which stand elsewhere, so they are drawn from the survey.
    {
      type: 'lintelRow',
      road: 'w1113730550',
      edge: 16,
      eaves: 5.6,
      ridge: 7.85,
      depth: 7,
      // The same slates as the other terraces of the road.
      cover: 'slate:#5b5954',
      crest: '#55534f',
      stretch: [1.8, 0],
      // Cuts the outline off behind the main roof.
      setBack: 0.01,
      outrigger: false,
      footway: 7.6,
      door: 0.92,
      doorStyle: 'half',
      bay: {
        shape: 'canted',
        storeys: 1,
        wide: 2.2,
        out: 0.62,
        top: 'hip',
        lights: 1,
        at: 0.67,
        paint: '#e9e8e3',
      },
      lower: [],
      upperWindows: [
        [0.2, 0.78, 1],
        [0.67, 0.84, 1],
      ],
      heads: [2.25, 5.1],
      tall: [1.4, 1.45],
      sill: '#a9a59b',
      sides: 'gault:#ab9a76',
      garden: 'hedge',
      drive: 'none',
      homes: [
        [
          'w170463190',
          'LRLRLRLL',
          {
            at: [4.7, 9.4, 14.1, 18.8, 23.5, 28.2, 32.9],
            each: {
              0: {
                ...coat('dash:#a3957b'),
                garden: 'wall',
                add: [room(0.1, 3.1, 7.01, 11.7, [4.7, 6, 'gable'])],
              },
              1: {
                ...coat('render:#e7e3d6'),
                porch: 'lean',
                hood: 'slate:#5b5d62',
                garden: 'wall',
                add: [pair(1.9, 4.7, 11.9, [1.9, 7.5])],
              },
              2: {
                ...coat('render:#e4dcc6'),
                garden: 'picket',
                add: [pair(0, 2.8, 11.9, [-2.8, 2.8]), room(0, 2.7, 11.9, 14, [2.1, 3, 'lean'])],
              },
              // A brick pier and a car stood here in January 2026.
              3: {
                ...coat('render:#cbc2a9'),
                garden: 'open',
                drive: 'front',
                add: [pair(1.6, 4.7, 12.4, [1.6, 7.8]), room(1.6, 4.7, 12.4, 14.7, [2.2, 3.1, 'lean'])],
              },
              4: {
                ...coat('render:#e9e5d8'),
                loft: ['box', 'light'],
                roofLights: [0.25, 0.5, 0.75],
                garden: 'wall',
                add: [pair(0, 3.1, 12.4, [-3.1, 3.1])],
              },
              5: { ...coat('render:#e2d5a6'), add: [pair(1.8, 4.7, 11.8, [1.8, 7.7])] },
              // The white wall in front of the last two runs on round the corner to a boarded fence.
              6: {
                ...coat('render:#e8e6dd'),
                paint: '#e6e6e2',
                panes: [2, 1],
                garden: 'open',
                gardenWall: 'painted:#e2dfd5',
                fences: [low([1.45, -5.74], [4.65, -5.74])],
                add: [pair(0, 3, 11.8, [-2.9, 3])],
              },
              7: {
                ...coat('render:#e6e7e7'),
                main: [0, 4.7],
                side: false,
                // Measured over the whole outline, which reaches 3 m beyond the gable.
                bay: { at: 0.41 },
                upperWindows: [
                  [0.122, 0.78, 1],
                  [0.41, 0.84, 1],
                ],
                sides: 'render:#e6e7e7',
                paint: '#24272b',
                panes: [2, 1],
                stack: 'none',
                // The wall stops at the pavement of Hobart Road, which the map draws 0.7 m closer.
                garden: 'open',
                gardenWall: 'painted:#e2dfd5',
                fences: [
                  // Both walls end in the same pier at the corner.
                  low([1.45, -5.74], [5.65, -5.74]),
                  low([5.53, -5.86], [5.53, 8]),
                  ['fence', [4.75, 8.05], [5.55, 8.05], 1.7, '#a19e95'],
                  ['fence', [5.55, 8.05], [5.8, 14], 1.7, '#a19e95'],
                  ['hedge', [5.85, 14.1], [6.05, 25], 1.9],
                ],
                walls: {
                  right: {
                    lower: [[0.88, 0.5, 1]],
                    upper: [[0.88, 0.5, 1]],
                    gable: [[0.5, 0.8, 2]],
                  },
                },
              },
            },
          },
        ],
      ],
    },
  ],
} satisfies StreetStudy
