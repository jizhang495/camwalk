import type { BlockOptions } from '../homeBlocks'
import type { Home, HomeChange, Window } from '../homeTypes'
import type { StreetStudy } from '../streetStudies'

// Lilac Court, looking east from the access road. The 2019 EA roof survey shows three
// near-identical 40 m blocks, with a pair of 5 m stair recesses on each. Preserve the
// north name board and end lights from https://www.geograph.org.uk/photo/1653567
// (8 January 2010) and the entrance in https://www.geograph.org.uk/photo/5916077
// (23 September 2018). The sales views of Nos 14, 21 and 31 show the larger panes,
// projecting fascia and coloured panels between floors. See the site records for
// dates and sources. Unseen backs and individual garage divisions are estimates.
// Front wings give the stairs 1.1 m of recess without cutting into the footprint.
type Place = [at: number, size: 'tall' | 'small']
/** Flats of the given length on three floors, with their windows from the left. */
const flats = (wide: number, places: Place[], rear: Window[]): HomeChange => {
  const row = (head: number) =>
    places.map(
      ([at, size]): Window => (size === 'tall' ? [at, 2.22, 2, head, 2.29] : [at, 1.23, 2, head, 1.24])
    )
  return {
    add: [
      {
        at: [0, wide, -1.1, 0],
        wing: { eaves: 7.9, walls: { front: { lower: row(2.42), upper: row(5.07) } } },
      },
    ],
    walls: { rear: { lower: rear, upper: rear } },
  }
}
const landing: Window[] = [[0.5, 0.7, 1]]
const stair: HomeChange = {
  door: 2.5,
  doorStyle: 'plank',
  paint: '#e6e5de',
  pipe: '#e6e4dd',
  upperWindows: [[0.5, 1.18, 1, 5.07, 2.36]],
  // Canopy across the recess. It stops short of the walls, which keep their own eaves.
  add: [{ at: [0.07, 4.93, -0.95, 0], wing: { eaves: 2.56, open: 2.42, wall: 'render:#e3e1d9' } }],
  walls: { rear: { lower: landing, upper: landing } },
}
const north = flats(
  7.2,
  [
    [0.22, 'tall'],
    [0.74, 'small'],
  ],
  [
    [0.28, 1.25, 2],
    [0.75, 1.9, 3],
  ]
)
const end: Window[] = [[0.58, 1.25, 2]]

const middle = flats(
  14.4,
  [
    [0.16, 'small'],
    [0.36, 'tall'],
    [0.64, 'tall'],
    [0.84, 'small'],
  ],
  [
    [0.13, 1.25, 2],
    [0.38, 1.9, 3],
    [0.62, 1.9, 3],
    [0.87, 1.25, 2],
  ]
)
const block = (id: string, width: number, named = false): Home => [
  id,
  'LLLLL',
  {
    at: [7.2, 12.2, 26.6, 31.6],
    each: {
      0: {
        ...north,
        walls: {
          ...north.walls,
          left: {
            lower: end,
            upper: end,
            board: named ? ['LILAC COURT', 0.88, 3, 1.9, '#5b7396'] : undefined,
          },
        },
      },
      1: stair,
      2: middle,
      3: stair,
      4: flats(
        width - 31.6,
        [
          [0.25, 'small'],
          [0.61, 'tall'],
        ],
        [
          [0.25, 1.9, 3],
          [0.72, 1.25, 2],
        ]
      ),
    },
  },
]

// The garage lease plan shows doors on both sides of the deeper rows.
// The northern roof now spans just the four eastern bays of that plan.
const garage: BlockOptions = {
  eaves: 2.26,
  ridge: 2.26,
  wall: 'gault:#c6b292',
  garageDoor: '#2b5346',
  door: '#284e41',
  trim: '#63584d',
  gutter: '#383936',
  cover: 'felt:#595960',
  front: 3,
  street: ['GGGG'],
}
const double: BlockOptions = { ...garage, walls: { 1: ['GGGG'] } }

export default {
  walks: [[2, -1, 'asphalt:#83817c']],
  blocks: [
    ['w172667466', 'store', garage],
    ['w172667529', 'store', double],
    ['w172667511', 'store', double],
    ['w172667484', 'store', { ...garage, walls: { 0: ['GGGGGLGGGGG'] } }],
  ],
  homes: [
    {
      type: 'flats',
      edge: 2,
      eaves: 7.9,
      ridge: 7.9,
      wall: 'gault:#c7b393',
      trim: '#eeede8',
      gutter: '#e6e4dd',
      pipe: '#a09378',
      overhang: 0.42,
      heads: [2.42, 5.07],
      tall: [1.3, 1.3],
      glazing: 'top',
      porch: 'none',
      lower: [],
      upperWindows: [],
      homes: [block('w172667568', 40.33, true), block('w172667578', 40.36), block('w172667516', 40.26)],
    },
  ],
} satisfies StreetStudy
