import type { HomeOptions, WallPlan, Wing } from '../homeTypes'
import type { StreetStudy } from '../streetStudies'

// Gwydir Street north of Hooper Street: the east side from 26 to 130 without the
// former bakery at 74, the pair in Gwydir Mews and the four houses in the yard
// behind. The west side is in w4678100.
//
// Measured: eaves, ridges, the depth of the main roofs, the rooms behind them
// and most chimneys, on the Environment Agency 1 m height survey flown on
// 11 December 2019.
// Seen: fronts, doors, stacks and colours on photographs of
//   26 to 32   https://www.geograph.org.uk/photo/8292949 (9 April 2026)
//   34 to 50   https://www.geograph.org.uk/photo/1989355 (31 July 2010)
//   40 to 60   https://www.geograph.org.uk/photo/4829543 (16 February 2016)
//   50, 52 and the mews  https://www.geograph.org.uk/photo/6381644 (2 February 2020)
//   64 to 76   https://www.geograph.org.uk/photo/5369307 (22 April 2017)
//   76 to 110  https://www.geograph.org.uk/photo/5252330 (13 January 2017)
//   112 to 126 https://www.geograph.org.uk/photo/7880562 (19 September 2024)
//   116 to 126 https://www.geograph.org.uk/photo/2489554 (2 July 2011)
// Estimated: which house of 78 to 110 has one or two upper windows and which one
// is painted, the door sides of 32, 34, 54 to 64, 80, 102 and 128, most door
// colours, and all openings of 62 to 62c and of 130, of which no photograph was found.
const white = 'render:#eceae2',
  red = 'brick:#94503f',
  sooty = 'gault:#93866a',
  clean = 'gault:#a99a78',
  yellow = 'gault:#c4ad79'
type Patch = NonNullable<HomeOptions['patches']>[number]

/** Closed louvred shutters in two leaves with the lintel and sill of the window behind them. */
function shutters(wide: number, at: number, w: number): Patch[] {
  const [low, high] = [3.5, 5],
    [light, dark] = ['board:#2b4a38', 'board:#16281e'] as const
  const middle = at * wide,
    leaf = w / 2 - 0.01
  const list: Patch[] = [
    [at, w + 0.24, high + 0.01, high + 0.24, white],
    [at, w + 0.14, low - 0.08, low - 0.01, white],
  ]
  for (const s of [-1, 1]) {
    const u = middle + (s * w) / 4
    for (const t of [-1, 1]) list.push([(u + t * (leaf / 2 - 0.03)) / wide, 0.06, low, high, light])
    for (const [y, h] of [
      [low, 0.1],
      [low + 0.7, 0.08],
      [high - 0.08, 0.08],
    ])
      list.push([u / wide, leaf - 0.12, y, y + h, light])
    for (const [a, b] of [
      [low + 0.1, low + 0.7],
      [low + 0.78, high - 0.08],
    ])
      for (let i = 0; i < 6; i++) {
        const y = a + ((b - a) * i) / 6,
          step = (b - a) / 6
        list.push([u / wide, leaf - 0.12, y, y + step * 0.4, dark])
        list.push([u / wide, leaf - 0.12, y + step * 0.4, y + step, light])
      }
  }
  return list
}
/** Hollow diamond of red bricks, its middle U metres from the door end. */
const diamond = (wide: number, u: number, y: number): Patch[] =>
  [-3, -2, -1, 0, 1, 2, 3].flatMap((i): Patch[] => {
    const out = (3 - Math.abs(i)) * 0.1,
      [low, high] = [y + i * 0.17 - 0.085, y + i * 0.17 + 0.085]
    return out
      ? [-1, 1].map((s) => [(u + s * out) / wide, 0.13, low, high, red])
      : [[u / wide, 0.13, low, high, red]]
  })
/** Three red crosses in a row under a window. */
const cross = (wide: number, u: number, y: number): Patch[] => [
  [u / wide, 0.98, y - 0.04, y + 0.04, red],
  ...[-0.36, 0, 0.36].flatMap((v): Patch[] => [
    [(u + v) / wide, 0.12, y + 0.04, y + 0.13, red],
    [(u + v) / wide, 0.12, y - 0.13, y - 0.04, red],
  ]),
]

/** Four courses of bricks on end, red and pale by turns, WIDE metres long. */
const chequer = (wide: number): Patch[] =>
  [0, 1, 2, 3].flatMap((row) =>
    Array.from({ length: Math.floor(wide / 0.23) }, (_, i): Patch => {
      const low = 2.78 + row * 0.085
      return [(0.06 + (row % 2) * 0.115 + i * 0.23) / wide, 0.115, low, low + 0.075, red]
    })
  )

/** What all of them share: gault fronts straight on the pavement and white stonework. */
const common = {
  garden: 'paved',
  rear: false,
  porch: 'round',
  lintel: white,
  sill: '#eceae2',
  frame: '#f1efe8',
  gutter: '#22252a',
  stackWall: 'gault:#8d8062',
  door: 0.76,
  heads: [2.45, 5],
  yard: { deep: 15, kind: 'fence', high: 1.6, gate: 'none' },
  lower: [[0.66, 0.98, 1]],
  upperWindows: [
    [0.3, 0.84, 1],
    [0.75, 0.84, 1],
  ],
} satisfies HomeOptions
const single = { upperWindows: [[0.66, 0.9, 1]] } satisfies HomeOptions
/** Door under a plain beam instead of the arch. */
const flat = { porch: 'none' } satisfies HomeOptions

/** Gabled room of one storey with a front door at DOOR of its width. */
const lowRoom = (eaves: number, ridge: number, door: number): Wing => ({
  eaves,
  ridge,
  roof: 'gable',
  walls: { rear: { door, lower: [[door < 0.5 ? 0.62 : 0.38, 2.2, 3]] }, left: {}, right: {} },
})
/** Wall to the yard with the front door at DOOR of its width. */
const yardSide = (door: number): WallPlan => ({
  door,
  lower: [[door < 0.5 ? 0.62 : 0.38, 2.2, 3]],
  upper: [
    [door < 0.5 ? 0.62 : 0.38, 2.1, 3],
    [door < 0.5 ? 0.2 : 0.8, 0.9, 1],
  ],
})

export default {
  homes: [
    // 26 to 44, one roof from the Alexandra Arms to the tall gable of 46.
    {
      ...common,
      type: 'lintelRow',
      edge: 3,
      eaves: 5.6,
      ridge: 7.9,
      depth: 7.4,
      wall: sooty,
      homes: [
        // Rebuilt in reclaimed bricks without any stonework.
        [
          'w134412971',
          'R',
          {
            ...flat,
            wall: 'gault:#b69a76',
            lintel: 'gault:#b69a76',
            arch: 'gauged',
            gutter: '#e9e8e1',
            paint: '#1f4a4a',
            panes: [2, 1],
            lower: [[0.66, 1.3, 1]],
            upperWindows: [[0.66, 1.25, 1]],
            stack: 'none',
            loft: ['light'],
            outrigger: [
              { side: 'left', two: 2.6, wide: 1.9 },
              { side: 'right', two: 3.4, one: 2.2, wide: 2.6 },
            ],
          },
        ],
        [
          'w860363225',
          'L',
          {
            paint: '#e8e6de',
            outrigger: { side: 'both', two: 3, one: 3.2, roof: 'gable', eaves: 5.4, ridge: 7.6 },
          },
        ],
        [
          'w860363224',
          'L',
          {
            ...single,
            paint: '#4b4f4c',
            lower: [[0.62, 1.9, 3]],
            glazing: 'plain',
            frame: '#e6e4dc',
            outrigger: { side: 'both', one: 3, low: 2.7 },
          },
        ],
        [
          'w860363223',
          'R',
          {
            ...flat,
            paint: '#33424f',
            stack: 'door',
            outrigger: [
              { side: 'left', one: 2.6 },
              { side: 'right', two: 4 },
            ],
          },
        ],
        // The shutters were closed in 2010.
        [
          'w860363222',
          'L',
          {
            ...flat,
            arch: 'gauged',
            paint: '#26402f',
            gutter: '#e9e8e1',
            panes: [2, 1],
            lower: [[0.64, 1.35, 1]],
            upperWindows: [],
            patches: shutters(4.6, 0.62, 1.28),
            outrigger: [
              { side: 'left', two: 3, one: 2.5, wide: 2.8 },
              { side: 'right', one: 2.4, wide: 1.7 },
            ],
          },
        ],
        [
          'w860363221',
          'R',
          {
            ...flat,
            arch: 'gauged',
            paint: '#26402f',
            gutter: '#e9e8e1',
            stack: 'door',
            lower: [[0.62, 2.1, 0]],
            upperWindows: [],
            patches: [
              ...shutters(4.4, 0.3, 0.86),
              ...shutters(4.4, 0.74, 0.86),
              // The beam over the garage door.
              [0.62, 2.45, 2.17, 2.47, white],
            ],
            outrigger: { side: 'right', two: 5, wide: 2.3 },
          },
        ],
        [
          'w860363220',
          'R',
          {
            paint: '#e8e6de',
            stack: 'door',
            pots: 4,
            outrigger: [
              { side: 'left', one: 3.4, wide: 2 },
              { side: 'right', two: 3, wide: 2.6 },
            ],
          },
        ],
        [
          'w860363219',
          'R',
          {
            frame: '#5b8788',
            paint: '#2d6a6e',
            stack: 'door',
            outrigger: [
              { side: 'left', one: 2 },
              { side: 'right', two: 6, one: 1 },
            ],
          },
        ],
        [
          'w860363218',
          'R',
          {
            ...flat,
            ...single,
            paint: '#4a3a33',
            stack: 'door',
            pots: 4,
            outrigger: [
              { side: 'left', one: 5.6, wide: 2 },
              { side: 'right', two: 4, one: 2 },
            ],
          },
        ],
        [
          'w860363217',
          'R',
          {
            paint: '#e8e6de',
            stack: 'none',
            outrigger: [
              { side: 'left', one: 4.4, low: 2.8 },
              { side: 'right', two: 3.8 },
            ],
          },
        ],
      ],
    },
    // 46 to 50, as low at the front but with a roof of 45 degrees.
    {
      ...common,
      type: 'lintelRow',
      edge: 3,
      eaves: 5.5,
      ridge: 9.6,
      depth: 8.6,
      wall: sooty,
      loft: ['lights'],
      homes: [
        [
          'w860363216',
          'L',
          {
            paint: '#dcdad0',
            outrigger: [
              { side: 'left', two: 5, wide: 3 },
              { side: 'right', one: 3.6, low: 2.9 },
            ],
          },
        ],
        [
          'w860363215',
          'L',
          {
            frame: '#c9d0c6',
            paint: '#7f8f86',
            outrigger: [
              { side: 'left', two: 5.4, wide: 2.8 },
              { side: 'right', one: 5.2, low: 2.9, wide: 1.7 },
            ],
          },
        ],
        // The rendered gable beside the gate of the mews.
        [
          'w860363214',
          'L',
          {
            paint: '#e8e6de',
            stack: 'both',
            sides: 'render:#d8c8a2',
            outrigger: { side: 'both', two: 4.2, roof: 'gable', eaves: 4.7, ridge: 6.1 },
          },
        ],
      ],
    },
    // 52 has its door in the middle and red diamonds beside its upper windows.
    {
      ...common,
      type: 'lintelRow',
      edge: 3,
      eaves: 6,
      ridge: 7.9,
      depth: 6.8,
      wall: clean,
      sides: 'render:#d8c8a2',
      arch: 'gauged',
      keys: true,
      keystone: true,
      crest: '#4b4c50',
      heads: [2.55, 5.3],
      tall: [1.85, 1.6],
      panes: [2, 1],
      door: undefined,
      stack: 'both',
      pots: 4,
      lower: [
        [0.2, 0.95, 1],
        [0.8, 0.95, 1],
      ],
      upperWindows: [
        [0.2, 0.95, 1],
        [0.5, 0.95, 1],
        [0.8, 0.95, 1],
      ],
      homes: [
        [
          'w860363234',
          'C',
          {
            paint: '#33424f',
            patches: [
              ...[0.62, 3.12, 5.8, 8.3].flatMap((u) => diamond(8.92, u, 4.75)),
              ...[1.78, 7.14].flatMap((u) => cross(8.92, u, 3.3)),
            ],
            outrigger: false,
            add: [{ at: [0, 5.4, 6.8, 11.8], wing: [2.4, 3.3, 'lean'] }],
          },
        ],
      ],
    },
    // 54 to 60, lower, with a chequered course of red and pale bricks.
    {
      ...common,
      ...single,
      ...flat,
      type: 'lintelRow',
      edge: 3,
      eaves: 5.2,
      ridge: 7,
      depth: 6.6,
      yard: { deep: 5, kind: 'fence', high: 1.6, gate: 'none' },
      wall: clean,
      arch: 'gauged',
      heads: [2.4, 4.72],
      homes: [
        [
          'w860363235',
          'R',
          {
            paint: '#2f4d43',
            patches: chequer(3.98),
            outrigger: { side: 'right', two: 2.8, eaves: 3.9, ridge: 4.8 },
          },
        ],
        [
          'w860363236',
          'L',
          { paint: '#6a2f2f', patches: chequer(4.7), outrigger: { side: 'left', two: 3.2, one: 1, wide: 2.8 } },
        ],
        [
          'w860363237',
          'R',
          {
            paint: '#e8e6de',
            patches: [...diamond(4, 0, 4.1), ...chequer(3.98)],
            // The path of 62 runs close behind these two.
            yard: false,
            outrigger: { side: 'right', two: 2.8, eaves: 4.1, ridge: 5 },
          },
        ],
        [
          'w134412986',
          'L',
          {
            paint: '#2b3a52',
            patches: [...diamond(3.9, 0, 4.1), ...chequer(3.9)],
            yard: false,
            outrigger: [
              { side: 'left', two: 3.2, wide: 2.4 },
              { side: 'right', one: 2.8, wide: 1.5 },
            ],
          },
        ],
      ],
    },
    // 64 to 72. The first was the corner shop and has a plain front now.
    {
      ...common,
      ...single,
      type: 'lintelRow',
      edge: 3,
      eaves: 5.6,
      ridge: 7.5,
      depth: 7,
      yard: { deep: 9, kind: 'fence', high: 1.6, gate: 'none' },
      wall: sooty,
      homes: [
        [
          'w860363229',
          'R',
          {
            ...flat,
            wall: clean,
            paint: '#e8e6de',
            stack: 'none',
            upperWindows: common.upperWindows,
            // It ends before the door of 62c.
            yard: { deep: 4.6, kind: 'fence', high: 1.6, gate: 'none' },
            outrigger: [
              { side: 'left', one: 2.4, wide: 3.2 },
              { side: 'right', two: 3.4, one: 1.2, wide: 2.7 },
            ],
          },
        ],
        [
          'w860363230',
          'L',
          {
            paint: '#e8e6de',
            loft: ['box'],
            outrigger: [
              { side: 'left', two: 3.2, one: 5.6, wide: 1.8 },
              { side: 'right', one: 6.4, low: 2.8, wide: 1.6 },
            ],
          },
        ],
        [
          'w860363231',
          'R',
          {
            paint: '#e8e6de',
            outrigger: [
              { side: 'left', one: 4.6, wide: 2 },
              { side: 'right', two: 3, one: 1.6 },
            ],
          },
        ],
        [
          'w860363232',
          'L',
          {
            wall: 'gault:#7f7259',
            arch: 'gauged',
            keys: true,
            paint: '#3a3f45',
            outrigger: [
              { side: 'left', two: 3, one: 1.2, wide: 2.8 },
              { side: 'right', one: 3, wide: 1.4 },
            ],
          },
        ],
        [
          'w860363233',
          'R',
          {
            wall: yellow,
            arch: 'gauged',
            keys: true,
            paint: '#e8e6de',
            outrigger: [
              { side: 'left', one: 2.6 },
              { side: 'right', two: 2.8, one: 1 },
            ],
          },
        ],
      ],
    },
    // 76 to 100, the long even row. Two rear rooms together form one gable.
    {
      ...common,
      ...single,
      type: 'lintelRow',
      edge: 2,
      eaves: 5.65,
      ridge: 7.75,
      depth: 6.7,
      wall: sooty,
      homes: [
        // The arch over this door is bare brick.
        [
          'w860363184',
          'L',
          {
            wall: yellow,
            lintel: 'gault:#b09c6c',
            sill: '#d6cfba',
            frame: '#a9c3d2',
            paint: '#a9c3d2',
            stack: 'both',
            upperWindows: common.upperWindows,
            outrigger: { side: 'left', one: 6.4, wide: 2.8, low: 2.5 },
          },
        ],
        [
          'w860363185',
          'R',
          {
            paint: '#e8e6de',
            upperWindows: common.upperWindows,
            outrigger: { side: 'right', two: 5.6, eaves: 5.1, ridge: 6.5 },
          },
        ],
        [
          'w860363186',
          'R',
          {
            paint: '#2b3a52',
            upperWindows: common.upperWindows,
            outrigger: { side: 'both', two: 6, roof: 'flat', eaves: 5.75 },
          },
        ],
        [
          'w860363187',
          'L',
          {
            paint: '#6a2f2f',
            outrigger: [
              { side: 'left', two: 3.2, eaves: 5.4, ridge: 6.7 },
              { side: 'right', one: 2.8 },
            ],
          },
        ],
        [
          'w860363188',
          'R',
          { paint: '#2f4d43', outrigger: { side: 'right', two: 3.2, eaves: 5.2, ridge: 6.6 } },
        ],
        [
          'w860363189',
          'L',
          {
            paint: '#40433f',
            outrigger: [
              { side: 'left', two: 3.2, eaves: 5.2, ridge: 6.6 },
              { side: 'right', one: 2.6 },
            ],
          },
        ],
        [
          'w860363190',
          'R',
          {
            paint: '#8a9a92',
            outrigger: false,
            add: [{ at: [1.63, 3.63, 6.7, 10.1], wing: [5.3, 6.65, 'shed'] }],
          },
        ],
        [
          'w860363191',
          'L',
          {
            paint: '#e8e6de',
            upperWindows: common.upperWindows,
            outrigger: [
              { side: 'left', two: 3.4, eaves: 5.3, ridge: 6.65 },
              { side: 'right', one: 2.4 },
            ],
          },
        ],
        ['w860363192', 'L', { paint: '#2b3a52', stack: 'both', outrigger: { side: 'left', two: 2.8 } }],
        // One of 94 and 96 was white in 2017 and the next one yellow.
        [
          'w860363193',
          'R',
          {
            coat: 'painted:#eceae3',
            paint: '#6a2f2f',
            outrigger: [
              { side: 'left', one: 3.8, wide: 1.4 },
              { side: 'right', two: 3.2, eaves: 5.3, ridge: 6.6, wide: 2 },
            ],
          },
        ],
        [
          'w860363194',
          'L',
          {
            wall: yellow,
            paint: '#2f4d43',
            outrigger: [
              { side: 'left', two: 2.8, eaves: 5.3, ridge: 6.6 },
              { side: 'right', one: 2.6, low: 3 },
            ],
          },
        ],
        [
          'w860363195',
          'R',
          {
            paint: '#40433f',
            outrigger: [
              { side: 'left', one: 2.8, low: 2.6 },
              { side: 'right', two: 3.2, eaves: 5.2, ridge: 6.6 },
            ],
          },
        ],
        [
          'w860363196',
          'L',
          {
            paint: '#8a9a92',
            outrigger: [
              { side: 'left', two: 3.4, eaves: 5.2, ridge: 6.6 },
              { side: 'right', one: 3.6, low: 2.6 },
            ],
          },
        ],
      ],
    },
    // 102 stands half a metre above both neighbours and has a loft room behind.
    {
      ...common,
      type: 'lintelRow',
      edge: 2,
      eaves: 5.9,
      ridge: 8.2,
      depth: 6.9,
      wall: sooty,
      stack: 'both',
      loft: ['box'],
      heads: [2.45, 5.25],
      homes: [
        [
          'w860363197',
          'R',
          {
            paint: '#e8e6de',
            outrigger: [
              { side: 'left', one: 4, low: 3, wide: 2 },
              { side: 'right', two: 3.6, eaves: 5.1, ridge: 6.2, wide: 3.1 },
            ],
          },
        ],
      ],
    },
    // 104 to 114, the lowest of the long row.
    {
      ...common,
      ...single,
      type: 'lintelRow',
      edge: 2,
      eaves: 5.5,
      ridge: 7.25,
      depth: 6.5,
      wall: sooty,
      heads: [2.42, 4.92],
      homes: [
        ['w860363198', 'R', { paint: '#2b3a52', outrigger: { side: 'right', two: 2.6, one: 1.6 } }],
        ['w860363199', 'L', { paint: '#6a2f2f', outrigger: { side: 'left', two: 2.6, one: 3 } }],
        [
          'w860363200',
          'R',
          {
            paint: '#2f4d43',
            upperWindows: common.upperWindows,
            outrigger: { side: 'right', two: 2.9, one: 1.6 },
          },
        ],
        ['w860363201', 'L', { paint: '#40433f', outrigger: { side: 'left', two: 3.2, one: 1.2, wide: 2.7 } }],
        [
          'w860363202',
          'R',
          {
            ...flat,
            paint: '#e8e6de',
            outrigger: [
              { side: 'left', one: 4.8 },
              { side: 'right', two: 2.4, one: 2.6 },
            ],
          },
        ],
        ['w860363203', 'L', { ...flat, paint: '#40433f', outrigger: { side: 'left', two: 2.6, one: 2.8 } }],
      ],
    },
    // 116 to 128, the tallest of the plain rows, dark with soot.
    {
      ...common,
      type: 'lintelRow',
      edge: 2,
      eaves: 6.1,
      ridge: 7.85,
      depth: 6.6,
      wall: 'gault:#8a8170',
      heads: [2.5, 5.48],
      tall: [1.6, 1.55],
      homes: [
        [
          'w860363204',
          'R',
          {
            paint: '#e8e6de',
            outrigger: [
              { side: 'left', one: 5, low: 2.6 },
              { side: 'right', two: 3.4, one: 1.4 },
            ],
          },
        ],
        ['w860363205', 'L', { paint: '#e8e6de', outrigger: { side: 'left', two: 3, one: 1.2 } }],
        // A passage to the yard at the south end, and the door beside it.
        [
          'w860363206',
          'R',
          {
            paint: '#3a3f45',
            door: 1.86,
            passage: [0.092, 0.98],
            lower: [[0.76, 0.98, 1]],
            upperWindows: [
              [0.31, 0.84, 1],
              [0.76, 0.84, 1],
            ],
            outrigger: false,
            add: [
              { at: [0, 2.4, 6.6, 11.2], wing: [2.35, 3.2, 'lean'] },
              { at: [2.7, 5.05, 6.6, 9.4], wing: [4.9, 6, 'shed'] },
            ],
          },
        ],
        ['w860363207', 'L', { paint: '#e8e6de', outrigger: { side: 'left', two: 2.8, one: 1, wide: 2.2 } }],
        [
          'w860363208',
          'R',
          {
            paint: '#232f4d',
            loft: ['light'],
            outrigger: false,
            add: [
              { at: [2.05, 4.54, 6.6, 10], wing: [4.9, 5.95, 'shed'] },
              { at: [2.05, 4.54, 10, 11], wing: [2.35, 2.65, 'lean'] },
            ],
          },
        ],
        ['w860363209', 'L', { paint: '#8d957f', outrigger: { side: 'left', two: 3.4, one: 1 } }],
        ['w860363210', 'R', { paint: '#e8e6de', outrigger: { side: 'right', two: 3, eaves: 4.2, ridge: 5.1 } }],
      ],
    },
    // 130 steps down to its neighbours in the south. Behind the ridge its roof runs on low over
    // the back rooms. No photograph of its front was found.
    {
      ...common,
      type: 'lintelRow',
      edge: 2,
      eaves: 5.6,
      ridge: 7.2,
      depth: 6.4,
      wall: sooty,
      homes: [
        [
          'w860363211',
          'L',
          {
            paint: '#40433f',
            outrigger: false,
            add: [{ at: [0, 4.5, 6.4, 9.4], wing: [4.3, 5.5, 'lean'] }],
          },
        ],
      ],
    },

    // Gwydir Mews: a pair of low buff houses, each with its gable to the yard.
    {
      type: 'infill',
      road: 'w134412991',
      edge: 3,
      floors: 1,
      ridges: 'each',
      eaves: 3.5,
      ridge: 5.15,
      depth: 9,
      wall: 'gault:#dcb995',
      band: 'brick:#8c4a3c',
      bandAt: [2.5],
      bandHigh: 0.08,
      cover: 'concrete:#6b5a52',
      trim: '#eceae2',
      frame: '#f0efe9',
      glazing: 'plain',
      stack: 'none',
      lower: [[0.62, 1, 2]],
      gableWindows: [[0.5, 0.6, 1, 4.15, 0.9]],
      garden: 'none',
      homes: [
        ['w134412993', 'L', { paint: '#e4e2da' }],
        ['w134412982', 'R', { paint: '#5b4636' }],
      ],
    },
    // The yard behind 54 to 64. The kit front of these four is the garden side in the east, so
    // that the low rooms of the first and the last lie behind it, on the yard with its doors.
    {
      type: 'newGabled',
      edge: 1,
      eaves: 5.4,
      ridge: 9.3,
      wall: 'brick:#b98f6f',
      doorStyle: 'none',
      garden: 'none',
      bins: false,
      lower: [
        [0.32, 1.8, 2],
        [0.76, 1.15, 1],
      ],
      upperWindows: [
        [0.32, 1.25, 2],
        [0.76, 0.8, 1],
      ],
      dormers: [[0.5, 2.4, 3, 7.7, 1.1]],
      homes: [
        ['w134412954', 'C', { depth: 8.7, dormers: [], rear: lowRoom(2.6, 3.6, 0.82) }],
        ['w134412963', 'C', { depth: 8.7, walls: { rear: yardSide(0.17) } }],
        ['w134412968', 'C', { depth: 8.4, walls: { rear: yardSide(0.83) } }],
        ['w134412944', 'C', { depth: 8.4, rear: lowRoom(2.7, 3.8, 0.18) }],
      ],
    },
  ],
} satisfies StreetStudy
