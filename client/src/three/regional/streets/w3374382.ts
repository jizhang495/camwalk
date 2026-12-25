import type { HomeChange, HomeOptions, HomeRow, Window } from '../homeTypes'
import type { StreetStudy } from '../streetStudies'

// Neville Road between Cherry Hinton Road and Lichfield Road: six hipped pairs,
// six lower gabled pairs, three single houses, and nine houses and an end house
// of the council estate of about 1970. The six blocks of flats are models of
// their own.
//
// Seen in the photographs of three listings. None of them prints a house number.
// The numbers were worked out from the map pin, the neighbours and the floor area.
// - 6 and 8, with 10 behind them and the side of 4 (listing changed on 26 November
//   2025): white walls, tall splayed bays side by side at the party wall, an
//   arched recess at the outer end, one red stack, open front with setts. 4 and 10
//   are red brick, 10 with a white bay.
//   https://www.rightmove.co.uk/properties/168102332
// - 44 from its yard and its garden (12 September 2024): buff brick, small
//   windows under the eaves, timber porch, tall buff walls, stores at the end.
//   https://www.rightmove.co.uk/properties/152359610
// - 34 and 36 (24 February 2025): flat brick room in place of the garage of 34,
//   its way in at the side, brown frames, brown steel door at 36, conservatory
//   of 36, orange boards and the tree behind.
//   https://www.rightmove.co.uk/properties/158636132
//
// Measured in the Environment Agency survey flown on 11 December 2019: eaves,
// ridges, hips and gables, every wing, garage and shed, and the hedges and boards
// of the rear gardens where they stood above a metre or so.
// 1, 2, 17, 19 and 23 are wider than their neighbours. 26 stands further north
// than its outline. Of the 80 m2 outline of 25a only a strip was built then.
//
// Estimates: every other front, above all 13 to 24, 25, 25a, 26 and 87. Their
// doors stand at the outer ends like those of the pairs in the photographs, and
// the survey has a porch there at 7, 13, 15 and 19. Which of the hipped houses are
// rendered, the finishes between the windows of the gabled pairs, door colours,
// paving, low front fences and what is a hedge, a shed or boards in the survey are
// estimates too. So are the boards beside the rear walls of 7 to 24, which the
// survey is too coarse to show, and those at the footpath behind 1 to 23. So are the lamps
// and two of the three poles. places/nevilleRoad.ts has the far ends of the gardens of 2 to
// 26, the shrubs of 6, 8 and 44, the grey setts of 6 and the cars on the forecourts.

type Added = NonNullable<HomeOptions['add']>[number]
type Fences = NonNullable<HomeOptions['fences']>
const none = {}
const blank = { front: none, left: none, right: none, rear: none }
const flat = (left: number, right: number, front: number, back: number, eaves: number): Added => ({
  at: [left, right, front, back],
  wing: eaves,
})
const lean = (
  left: number,
  right: number,
  front: number,
  back: number,
  eaves: number,
  ridge: number
): Added => ({ at: [left, right, front, back], wing: [eaves, ridge, 'lean'] })
/** Flat garage with its door to the street. */
const garage = (
  left: number,
  right: number,
  front: number,
  back: number,
  eaves = 2.3,
  change: { paint?: `#${string}`; wall?: 'render:#e4dcc4' } = {}
): Added => ({
  at: [left, right, front, back],
  wing: { eaves, garage: true, trim: '#2f2d2b', walls: blank, ...change },
})
const shed = (left: number, right: number, front: number, back: number, eaves: number): Added => ({
  at: [left, right, front, back],
  wing: {
    eaves,
    wall: 'board:#75624d',
    cover: 'felt:#4d4a46',
    walls: { ...blank, front: { lower: [[0.5, 0.85, 0]] } },
  },
})
/** Garden boundary from point to point behind a house, a hedge or boards. */
const line =
  (kind: 'hedge' | 'fence') =>
  (high: number, ...points: [u: number, v: number][]): Fences =>
    points.slice(1).map((to, i) => [kind, points[i], to, high])
const hedge = line('hedge'),
  boards = line('fence')

// Hipped pairs. All have the white panels of the photographed bays.
const plaster = 'render:#e8e6dc'
const red = {
  wall: 'brick:#976a55',
  upper: 'brick:#976a55',
  sides: 'brick:#976a55',
  trim: '#ebeae4',
  gutter: '#e2e0d8',
} satisfies HomeChange
const white = { gutter: '#2b2a29', trim: '#e9e8e1' } satisfies HomeChange
const hipped = {
  type: 'tallBaySemi',
  eaves: 5.3,
  ridge: 7.9,
  depth: 7.7,
  roof: 'hip',
  cover: 'plain:#5c5041',
  crest: '#6d4a3c',
  wall: plaster,
  quoins: false,
  bay: { wide: 2.5, out: 0.6, top: 'flat', lights: 3, apron: plaster, base: plaster },
  upperWindows: [[0.2, 0.95, 2]],
  porch: 'arch',
  stackWall: 'brick:#8d5a48',
  stackLong: 1.1,
  pots: 4,
  screen: false,
  garden: 'open',
  drive: 'side',
} satisfies Omit<HomeRow, 'homes'>

// Gabled pairs, two metres lower to the ridge than a hip of the same width would be.
const gabled = {
  type: 'postWarSemi',
  cover: 'concrete:#594c3e',
  eaves: 5.1,
  ridge: 7.15,
  depth: 8,
  screen: false,
  garden: 'open',
  drive: 'side',
} satisfies Omit<HomeRow, 'homes'>

// The estate, as measured in the photograph of 44 and drawn on Lichfield Road.
const buff = 'gault:#b3a187'
const store = (at: number): Window => [at, 0.65, 0, 1.36, 1.24]
const stair: Window = [0.13, 0.6, 1, 3.9, 1.1]
const small = (at: number): Window => [at, 0.55, 1, 4.86, 0.62]
const room = (at: number, wide: number, lights: number): Window => [at, wide, lights, 2.15, 1.05]
/** Back wall of 44 in its photograph, and the same the other way round. Seen from the garden. */
const back = (turned: boolean): HomeChange['walls'] => {
  const at = (f: number) => (turned ? 1 - f : f)
  return {
    left: {},
    right: {},
    rear: {
      door: at(0.44),
      lower: [
        [at(0.16), 1.45, 3],
        [at(0.57), 0.5, 1],
      ],
      upper: [
        [at(0.16), 1.45, 3],
        [at(0.51), 1.2, 3],
      ],
    },
  }
}
const estate = {
  type: 'estateRow',
  // As the flats at both ends, which stand under the same roofs.
  eaves: 5.4,
  ridge: 6.9,
  wall: buff,
  cover: 'pantile:#453d3a',
  door: 3,
  lower: [store(0.15), room(0.745, 1.5, 2)],
  upperWindows: [stair, small(0.4), small(0.79)],
} satisfies Omit<HomeRow, 'homes'>
const end = 16.4
/** Flat brick store at the end of a rear garden. */
const outhouse = (left: number, right: number): Added => ({
  at: [left, right, 15.2, 16.9],
  wing: {
    eaves: 1.95,
    wall: buff,
    trim: '#2f2d2b',
    walls: { ...blank, front: { lower: [[0.5, 0.8, 0]] } },
  },
})
/** Boards on the left of a rear garden and along its end, beside the store. */
function yard(from: number, colour: `#${string}`, gaps: [number, number][], right?: number): Fences {
  const result: Fences = [['fence', [0.02, from], [0.02, end], 1.8, colour]]
  let at = 0.08
  for (const [l, r] of gaps) {
    if (l - at > 0.3) result.push(['fence', [at, end], [l, end], 1.8, colour])
    at = r
  }
  result.push(['fence', [at, end], [right ?? 6.36, end], 1.8, colour])
  if (right) result.push(['fence', [right, from], [right, end], 1.8, colour])
  return result
}
/** Buff wall between two front yards. */
const between = (u: number, from: number): Fences[number] => ['wall', [u, from], [u, -0.06], 1.9]
const dark = '#54443a',
  orange = '#b0683a',
  grey = '#8a7d6c'
// The carriageway and the footway behind it. Paths and drives of the estate cross
// the grass to that.
const footway = 2.6,
  crossing = 2.5 + footway

export default {
  tarmac: true,
  // The map gives the road 5 m from kerb to kerb and the survey has the garden
  // lines about 5.6 m from its middle. The strip between is wider here than the
  // 1.9 m of the photograph of 6.
  footway,
  // Grass at the kerb between the council blocks, as on Lichfield Road. Trees and
  // their heights are in the survey. Birch is an estimate.
  verges: [
    [0, -1, 14, 24.4],
    [0, -1, 24.6, 32.6, 6.4, 28.3],
    [0, -1, 32.8, 44],
    [0, -1, 52, 56.6],
    [0, -1, 65, 69.2],
    [0, -1, 73.6, 77],
    [0, -1, 81.2, 85.6],
    [0, -1, 89.9, 94.3, 9.4, 93.5],
    // Between the path and the drive of w171774841.
    [0, -1, 95, 96.1, 6.5, 95.7],
    [0, 1, 17.2, 57.8],
    [0, 1, 61.2, 72, 5, 69.4],
    [0, 1, 72.2, 77.4, 4.6, 75],
    [0, 1, 77.6, 80.4, 6.5, 79.2],
    [0, 1, 83.6, 92.8, 5.9, 90],
    [0, 1, 93, 97.2, 7.2, 95.6],
  ],
  // Wires ran to a pole near 7 and 8 in the photograph of 6.
  posts: [
    [0, -1, 13.2, 'lamp'],
    [0, 1, 47, 'lamp'],
    [2, 1, 22, 'lamp'],
    [2, -1, 37, 'pole'],
    [2, -1, 57, 'lamp'],
    [2, 1, 86.6, 'pole'],
    [2, 1, 106, 'lamp'],
    [2, -1, 134, 'pole'],
  ],
  homes: [
    // 4 and 2. Two storeys of 2 run on past its outline.
    {
      ...hipped,
      edge: 2,
      depth: 8,
      homes: [
        [
          'w171774843',
          'L',
          {
            ...red,
            drive: 'full',
            paving: 'block',
            add: [lean(0, 6.4, 8.1, 11.7, 2.7, 3.4)],
            // Black gate beside the house in the photograph of 6.
            fences: [
              ['rail', [-2, 0.4], [-0.08, 0.4], 1.8],
              ...boards(1.3, [-2.1, 8.2], [-2.1, 12.7]),
              ...hedge(1.9, [-2.1, 17.2], [-2.1, 28], [-2.1, 38]),
              ...boards(1.6, [6.6, 12], [6.5, 27]),
              ...hedge(3, [6.4, 31], [6.2, 42]),
            ],
          },
        ],
        [
          'w171774830',
          'R',
          {
            ...red,
            roof: 'gable',
            stretch: [0, 2],
            door: 3,
            upperWindows: [
              [0.37, 0.95, 2],
              [0.12, 0.95, 2],
            ],
            lower: [[0.12, 0.95, 2]],
            loft: ['box'],
            garden: 'hedge',
            drive: 'none',
            footway: 5.35,
            crossing: 5.3,
            paving: 'concrete',
            add: [garage(9.9, 12.5, -0.1, 5.6, 2.5), shed(8.8, 14.6, 12.1, 14.4, 2.45)],
            fences: [...boards(1.5, [8.7, 14.6], [8.7, 31])],
          },
        ],
      ],
    },
    // 8 and 6, in the photograph.
    {
      ...hipped,
      ...white,
      edge: 2,
      homes: [
        [
          'w171774817',
          'L',
          {
            trim: '#7b3a34',
            depth: 7.6,
            garden: 'fence',
            paving: 'gravel',
            paint: '#5b3a31',
            add: [
              { at: [0, 3.4, 7.6, 10.3], wing: { eaves: 4.9, ridge: 5.8, roof: 'hip', wall: plaster } },
              flat(3.4, 5.5, 7.6, 12.3, 2.9),
              flat(0.3, 3.4, 10.3, 12.3, 2.9),
            ],
            // The big shrub in front of the bay is in places/nevilleRoad.ts.
            bins: false,
            fences: [...hedge(2.2, [-0.6, 15.5], [-0.6, 23.5]), ...boards(1.3, [-1.7, 23.6], [-1.9, 32])],
          },
        ],
        [
          'w171774821',
          'R',
          {
            glazing: 'plain',
            doorStyle: 'panel',
            paint: '#e0b62e',
            paving: 'block',
            flank: 'fence',
            add: [
              lean(2.8, 5.5, 7.7, 10, 2.5, 3.6),
              garage(4.6, 7.3, 13, 16.8, 2.25, { wall: 'render:#e4dcc4', paint: '#e2e0d9' }),
            ],
            fences: [...boards(1.4, [0.1, 12.5], [0.2, 36])],
          },
        ],
      ],
    },
    // 12 and 10.
    {
      ...hipped,
      ...red,
      edge: 2,
      depth: 7.6,
      homes: [
        [
          'w171774814',
          'L',
          {
            depth: 7.4,
            garden: 'hedge',
            paving: 'tarmac',
            paint: '#33473d',
            add: [lean(0.1, 2.3, 7.4, 9, 2.4, 3.3)],
            fences: [...boards(1.4, [6, 9.6], [5.2, 22], [4.8, 38]), ...boards(1.5, [-2.5, 9], [-2.5, 23])],
          },
        ],
        [
          'w171774833',
          'R',
          { garden: 'fence', paving: 'concrete', paint: '#e6e3da', add: [lean(0, 5, 7.6, 9.4, 2.6, 3.7)] },
        ],
      ],
    },
    // 1 and 3. 1 has grown by two metres beyond its door.
    {
      ...hipped,
      ...red,
      edge: 0,
      depth: 7.4,
      rear: false,
      homes: [
        [
          'w171774838',
          'L',
          {
            door: 3.1,
            lower: [[0.13, 1.05, 2]],
            upperWindows: [
              [0.13, 1.05, 2],
              [0.39, 0.95, 2],
            ],
            drive: 'none',
            footway: 5.35,
            crossing: 5.3,
            paving: 'concrete',
            paint: '#2d3f58',
            add: [
              lean(0, 8, 7.4, 9, 2.4, 3.1),
              garage(-5.5, -3, -0.4, 4.4, 2.4),
              garage(-8, -5.5, -0.4, 4.4, 2.4),
              shed(-2, 0.2, 12.7, 17, 2.3),
            ],
            fences: [
              ...hedge(2.9, [-4.8, 23], [-5, 38.2]),
              ...boards(1.2, [8, 9.1], [6.8, 20]),
              ...hedge(1.2, [6.8, 20], [6.4, 38]),
              ...hedge(1.4, [-4.7, 38.2], [6.4, 38.2]),
            ],
          },
        ],
        [
          'w171774837',
          'R',
          {
            drive: 'full',
            paving: 'block',
            paint: '#ebe9e2',
            add: [lean(0, 7, 7.4, 9, 2.4, 3.1)],
            fences: [...boards(1.5, [-1.5, 38.1], [8.2, 38.1])],
          },
        ],
      ],
    },
    // 5 and 7.
    {
      ...hipped,
      edge: 0,
      homes: [
        [
          'w171774822',
          'L',
          {
            ...white,
            garden: 'fence',
            drive: 'none',
            paint: '#7a2f2b',
            add: [garage(-3, -0.2, 9.3, 14.6, 2.15)],
            fences: [
              ...boards(1.5, [-1.6, 14.8], [-1.6, 24]),
              ...boards(1.4, [5.9, 8], [6.4, 24]),
              ...hedge(2.8, [6.9, 33], [6.8, 37.6]),
              ...boards(1.5, [-1, 37.8], [6.5, 37.7]),
            ],
          },
        ],
        [
          'w171774828',
          'R',
          {
            ...red,
            porch: 'glazed',
            porchBase: 'brick:#976a55',
            garden: 'wall',
            gardenWall: 'brick:#8f5b4b',
            paving: 'tarmac',
            add: [garage(5, 7.4, 12.1, 17.2, 2.15)],
            fences: [
              ...boards(1.3, [7, 17.4], [6.9, 28], [6.9, 37.4]),
              ...hedge(1.9, [1.2, 37.6], [6.8, 37.4]),
            ],
          },
        ],
      ],
    },
    // 9 and 11.
    {
      ...hipped,
      edge: 0,
      depth: 7.8,
      homes: [
        [
          'w171774819',
          'L',
          {
            ...red,
            garden: 'fence',
            paving: 'concrete',
            paint: '#33473d',
            add: [flat(0, 6.1, 7.8, 10.3, 3)],
            fences: [...boards(1.5, [6.1, 10.5], [6.1, 23]), ...boards(1.5, [-2.8, 37], [6, 36.9])],
          },
        ],
        [
          'w171774844',
          'R',
          {
            ...white,
            wall: 'render:#e3dcc8',
            bay: { apron: 'render:#e3dcc8', base: 'render:#e3dcc8' },
            paving: 'gravel',
            add: [flat(0, 6.2, 7.8, 10.3, 3), flat(4.3, 6.8, 10.3, 15.2, 2.95)],
            fences: [...boards(1.5, [0.1, 36.8], [7.2, 36.7])],
          },
        ],
      ],
    },

    // 16 and 14.
    {
      ...gabled,
      edge: 2,
      depth: 8.2,
      homes: [
        [
          'w171774849',
          'L',
          {
            paving: 'concrete',
            paint: '#ebe9e2',
            add: [garage(-3, 0, 0.6, 6.2, 2.65), flat(3.2, 5.7, 8.2, 13.9, 2.7)],
            fences: [
              ['hedge', [-2, 8.5], [-2, 17], 2.7],
              ...hedge(2.6, [-2.2, 17], [-2.6, 27]),
              ...hedge(2.3, [-2.6, 27], [-2.6, 38]),
              ...hedge(3, [6.4, 14], [6.4, 18.5]),
              ...hedge(2, [6.3, 18.5], [6.3, 28], [6.4, 38]),
            ],
          },
        ],
        ['w171774850', 'R', { paving: 'block', paint: '#2d3f58' }],
      ],
    },
    // 20 and 18, with a tall hedge between their fronts.
    {
      ...gabled,
      edge: 2,
      panels: 'tile:#7d4d3c',
      homes: [
        [
          'w171774848',
          'L',
          {
            porch: 'gable',
            garden: 'wall',
            gardenWall: 'brick:#8f5b4b',
            paving: 'tarmac',
            add: [lean(0, 6.4, 8, 11.3, 2.9, 3.6)],
            fences: [...hedge(2.1, [7, 12.6], [7.2, 25], [7, 37.5])],
          },
        ],
        [
          'w171774823',
          'R',
          {
            garden: 'fence',
            paving: 'gravel',
            paint: '#33473d',
            fences: [
              ['hedge', [0, -3.6], [0, -0.75], 2.3],
              ['hedge', [6, 8.3], [6, 13.5], 2.1],
            ],
          },
        ],
      ],
    },
    // 24 and 22, rendered above the ground floor.
    {
      ...gabled,
      edge: 2,
      upper: 'render:#e2ddcf',
      split: 2.75,
      homes: [
        [
          'w171774851',
          'L',
          {
            depth: 7.7,
            paving: 'concrete',
            paint: '#7a2f2b',
            add: [
              lean(0, 6, 7.7, 11.7, 2.9, 3.6),
              {
                at: [-4.8, 0.9, 11.9, 17.6],
                wing: {
                  eaves: 2.5,
                  walls: {
                    ...blank,
                    front: { door: 0.75, lower: [[0.3, 1.8, 3]] },
                    right: { lower: [[0.4, 1.2, 2]] },
                  },
                },
              },
            ],
            fences: [...boards(1.6, [6.6, 11.8], [6.4, 24])],
          },
        ],
        [
          'w171774815',
          'R',
          {
            garden: 'hedge',
            paving: 'gravel',
            add: [
              { at: [3.2, 6.4, 8, 11.5], wing: [5.1, 6, 'gable'] },
              lean(0, 3.2, 8, 11.4, 2.6, 3.3),
              {
                at: [7.2, 11.2, 11.7, 16.8],
                wing: { eaves: 2.2, ridge: 2.8, roof: 'gable', garage: true, walls: blank },
              },
            ],
          },
        ],
      ],
    },
    // 13 and 15, with porches in the survey.
    {
      ...gabled,
      edge: 0,
      panels: 'board:#e4e2da',
      homes: [
        [
          'w171774834',
          'L',
          {
            porch: 'gable',
            paving: 'block',
            paint: '#5b3a31',
            fences: [
              ...hedge(2, [-3, 15.5], [-3, 20]),
              ...boards(1.5, [6.2, 8.2], [6.2, 22]),
              ...boards(1.6, [-3.75, 36.7], [6.2, 36.7]),
            ],
          },
        ],
        [
          'w171774852',
          'R',
          {
            porch: 'glazed',
            porchBase: 'brick:#94614d',
            garden: 'fence',
            paving: 'concrete',
            add: [garage(6.9, 9.3, 9.4, 14.9, 2.2)],
            fences: [...boards(1.6, [0.1, 36.7], [8.9, 36.7])],
          },
        ],
      ],
    },
    // 17 and 19, wider than the rest.
    {
      ...gabled,
      edge: 0,
      homes: [
        [
          'w171774831',
          'L',
          {
            depth: 7.9,
            garden: 'hedge',
            paving: 'tarmac',
            paint: '#ebe9e2',
            add: [
              garage(-2.4, 0, 0.4, 14.4, 3.1),
              flat(0, 7.5, 7.9, 10.9, 2.95),
              { at: [3, 5.8, 10.9, 14.6], wing: [2.6, 3.3, 'gable'] },
            ],
            fences: [
              ...boards(1.5, [-2.5, 14.9], [-2.1, 19.6]),
              ...hedge(3.2, [-2, 19.8], [-1, 23.6]),
              ...hedge(2, [6.2, 11.1], [6.3, 24]),
              ...hedge(2.4, [6.6, 24], [7.2, 36.2]),
              ...hedge(2.2, [-1.6, 36.4], [6.8, 36.3]),
            ],
          },
        ],
        [
          'w171774825',
          'R',
          {
            paving: 'gravel',
            paint: '#2d3f58',
            add: [flat(0, 7.6, 8, 10.5, 2.75)],
            fences: [['hedge', [5.9, 10.8], [5.9, 17], 2.7], ...hedge(2.2, [0, 36.3], [9, 36])],
          },
        ],
      ],
    },
    // 21 and 23, rendered. The tall hedge stands between their fronts.
    {
      ...gabled,
      edge: 0,
      wall: 'render:#e2dac6',
      homes: [
        [
          'w171774832',
          'L',
          {
            garden: 'wall',
            drive: 'none',
            add: [flat(0.1, 6.4, 8, 10.2, 2.7)],
            fences: [
              ...hedge(3, [-3, 11], [-3, 19.5]),
              ...boards(1.4, [6.5, 10.3], [6.1, 19.5]),
              ...hedge(2.6, [5.9, 19.6], [5.5, 23.5]),
              ...boards(1.7, [-1.2, 35.9], [6.3, 35.8]),
            ],
          },
        ],
        [
          'w171774835',
          'R',
          {
            porch: 'gable',
            drive: 'full',
            paving: 'gravel',
            paint: '#33473d',
            add: [flat(7, 8.7, 0.4, 4.9, 4.9), flat(0, 6.8, 8, 10.1, 2.7)],
            fences: [['hedge', [-0.02, -4.2], [-0.02, -0.9], 2.9], ...hedge(2, [0.1, 35.8], [9.4, 35.4])],
          },
        ],
      ],
    },

    // 25 and the two flats of 26. Their ridges run away from the street. Fronts,
    // doors and colours are guesses by type.
    {
      type: 'infill',
      eaves: 5.3,
      ridge: 7.1,
      ridges: 'across',
      homes: [
        [
          'w171774836',
          'L',
          {
            edge: 0,
            depth: 7.4,
            wall: 'brick:#9a6b55',
            porch: 'hood',
            drive: 'side',
            paving: 'tarmac',
            fences: [
              ['hedge', [0.3, 7.7], [0.3, 11.2], 1.9],
              ['hedge', [6.5, 7.7], [6.5, 11.2], 1.9],
              ['hedge', [0.3, 11.2], [6.5, 11.2], 1.9],
            ],
          },
        ],
        // The survey has the house two metres north of its outline, on the edge of
        // the mapped path. It moves half of the way here.
        [
          'w171774842',
          'L',
          {
            edge: 2,
            setBack: 0.9,
            depth: 7.8,
            stretch: [1.2, -1.6],
            drive: 'full',
            paving: 'block',
            porch: 'canopy',
            walls: { right: { door: 0.3, lower: [[0.72, 1.1, 2]], upper: [[0.5, 1.1, 2]] } },
          },
        ],
      ],
    },
    // 25a, reached between 23 and 25. The boards close the part of the outline
    // which was open ground in 2019.
    {
      type: 'lowBungalow',
      homes: [
        [
          'w171774829',
          'L',
          {
            edge: 0,
            eaves: 2.8,
            ridge: 2.8,
            cover: 'felt:#57534f',
            wall: 'brick:#9a6b55',
            porch: 'hood',
            depth: 10.9,
            main: [0, 3.6],
            side: false,
            door: 1.8,
            lower: [[0.4, 0.8, 1]],
            paving: 'tarmac',
            fences: [
              ['fence', [3.65, 0.06], [7.3, 0.06], 1.8, grey],
              ['fence', [7.3, 0.1], [7.25, 10.8], 1.8, grey],
              ['fence', [3.65, 10.8], [7.25, 10.8], 1.8, grey],
            ],
          },
        ],
      ],
    },

    // 44 to 28, from the north. The garages stand in front in pairs.
    {
      ...estate,
      edge: 2,
      depth: 7.2,
      crossing,
      paving: 'block',
      gardenWall: buff,
      homes: [
        [
          'w430531587',
          'R',
          {
            footway: 11.2,
            porch: 'gable',
            hood: 'slate:#6b6e70',
            paint: '#eceae4',
            walls: back(false),
            add: [garage(3.82, 6.36, -6.6, -2.4), outhouse(2.6, 4.5)],
            fences: [
              between(0.14, -6.4),
              between(6.24, -2.36),
              ['hedge', [0.35, -6.7], [1.9, -6.7], 1.5],
              ['hedge', [0.1, 7.5], [0.1, end], 4.2],
              ['fence', [0.4, end], [2.6, end], 1.8, dark],
              ['fence', [4.5, end], [6.36, end], 1.8, dark],
            ],
          },
        ],
        [
          'w430531584',
          'L',
          {
            footway: 11.05,
            garden: 'hedge',
            walls: back(true),
            paint: '#2c3b4c',
            add: [garage(0, 2.54, -6.6, -2.4), outhouse(1.2, 3)],
            fences: [between(6.26, -6), ...yard(7.3, dark, [[1.2, 3]])],
          },
        ],
        [
          'w430531579',
          'R',
          {
            footway: 10.9,
            walls: back(false),
            paint: '#7b2f38',
            add: [garage(3.82, 6.36, -6.6, -2.4), outhouse(3.2, 5)],
            fences: [
              ...yard(7.3, grey, [[3.2, 5]]).slice(1),
              ['fence', [0.02, 7.3], [0.02, 9.2], 1.8, grey],
              ['hedge', [0.1, 9.3], [0.1, 15], 3.2],
            ],
          },
        ],
        [
          'w430531559',
          'L',
          {
            footway: 10.75,
            garden: 'fence',
            walls: back(true),
            paint: '#eceae4',
            add: [garage(0, 2.54, -6.6, -2.4), outhouse(2, 3.8)],
            fences: [between(6.26, -5.9), ...yard(7.3, grey, [[2, 3.8]])],
          },
        ],
        [
          'w430531549',
          'R',
          {
            footway: 10.3,
            paving: 'concrete',
            walls: back(false),
            paint: '#4a3428',
            add: [
              garage(3.82, 6.36, -7, -2.4, 2.4, { paint: '#5a3f33' }),
              { at: [2, 5.6, 7.2, 10.4], wing: { eaves: 2.3, ridge: 3, roof: 'lean', glazed: true } },
            ],
            fences: yard(7.3, grey, []),
          },
        ],
        [
          'w430531540',
          'L',
          {
            footway: 9.8,
            // Blocks where the car stands in the photograph. places/nevilleRoad.ts draws it.
            drive: 'full',
            frame: '#4d3129',
            door: 4.6,
            doorStyle: 'none',
            paint: '#4d3129',
            lower: [[0.91, 0.6, 1]],
            upperWindows: [[0.13, 0.6, 1, 4.35, 0.9], small(0.4), small(0.79)],
            walls: {
              left: {},
              right: {},
              rear: {
                lower: [
                  [0.37, 1.7, 2, 2.12, 2.05],
                  [0.7, 1.3, 2],
                ],
                upper: [
                  [0.3, 1.2, 2],
                  [0.67, 1.3, 2],
                ],
              },
            },
            add: [
              // Deep dark boards round the edge of the flat roof, over the walls below.
              {
                at: [0.02, 4.05, -7.55, 0],
                wing: { open: 2.55, eaves: 3.1, wall: 'board:#4b3b31', trim: '#43342c', walls: blank },
              },
              {
                at: [0, 3.8, -7.3, 0],
                wing: {
                  eaves: 2.58,
                  trim: '#43342c',
                  walls: {
                    front: { lower: [[0.6, 1.8, 3, 2.35, 0.82]] },
                    right: { door: 0.9, lower: [[0.66, 1.3, 2]] },
                    left: {},
                  },
                },
              },
              outhouse(1.2, 3.2),
            ],
            // Slatted screen beside the way in, orange boards behind.
            fences: [
              ['fence', [6.26, -6.6], [6.26, -0.1], 1.75, '#a88f5c'],
              ...yard(7.3, orange, [[1.2, 3.2]]),
            ],
          },
        ],
        [
          'w430531529',
          'R',
          {
            footway: 9.9,
            door: 5.85,
            doorStyle: 'none',
            lower: [],
            upperWindows: [[0.1, 0.5, 1, 3.9, 1.1], small(0.4), small(0.79)],
            walls: back(false),
            add: [
              {
                at: [1.05, 5.4, -7, 0],
                wing: {
                  eaves: 2.9,
                  ridge: 3.9,
                  roof: 'gable',
                  paint: '#eceae4',
                  walls: {
                    front: { lower: [[0.5, 1.9, 3]] },
                    left: { door: 0.12, lower: [[0.6, 1.2, 2]] },
                    right: {},
                  },
                },
              },
              outhouse(0.7, 2.6),
            ],
            fences: yard(7.3, orange, [[0.7, 2.6]]),
          },
        ],
        [
          'w430531516',
          'L',
          {
            footway: 10.2,
            garden: 'hedge',
            walls: back(true),
            paint: '#3d5a48',
            add: [garage(-0.2, 2.6, -6.6, -2), outhouse(1.2, 3)],
            fences: yard(7.3, grey, [[1.2, 3]]),
          },
        ],
        [
          'w171774841',
          'R',
          {
            footway: 9.75,
            door: 3.45,
            lower: [room(0.81, 1.5, 2)],
            upperWindows: [[0.13, 0.6, 1, 4.4, 0.75], small(0.4), small(0.79)],
            paint: '#eceae4',
            walls: back(false),
            add: [
              {
                at: [3.75, 6.3, -6.8, 0],
                wing: { eaves: 3, ridge: 3.5, roof: 'gable', garage: true, walls: blank },
              },
              flat(-0.1, 2.3, 7.2, 12.6, 2.8),
              outhouse(3.1, 5),
            ],
            fences: yard(12.7, dark, [[3.1, 5]], 6.36),
          },
        ],
      ],
    },
    // 87, under one roof with the flats beside it.
    {
      ...estate,
      edge: 0,
      depth: 7.6,
      door: 1.95,
      lower: [store(0.15), room(0.73, 1.5, 2)],
      upperWindows: [stair, small(0.37), small(0.77)],
      walls: { right: { upper: [[0.5, 0.6, 1]] } },
      homes: [['w171774839', 'R', { paint: '#2c3b4c' }]],
    },
  ],
} satisfies StreetStudy
