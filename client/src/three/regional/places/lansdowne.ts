import type { Feature } from '../../../geo'
import type { Kit } from '../../kit'
import { yawOf } from '../../streetPlan'
import { roofed, side, type Plan } from '../conduitShell'
import { illyria } from '../lansdowneFan'
import type { Place } from '../placePainters'
import { garageDoor, glazed, hedge, houseDoor, pave, stack } from '../placeParts'
import plan, { lane } from './plans/lansdowne'

// Lansdowne Road, looking from Madingley Road towards the north-east.
// Council description of the street and plots, 19 February 2003, §§1, 8.11
// https://democracy.cambridge.gov.uk/Data/Planning/20030219/Agenda/C020949FP%2012%20Landsdowne%20Road.pdf
// Detached 1960s brick houses, high sills, lower garages either side, and
// a later alteration with broad garden glazing and a slate loggia:
// https://www.ctcarchitects.com/lans2 (undated, exact plot uncertain).
// Fit main roofs to EA 1 m composite (2022) ranges. For w176205061 there
// is no fit. Estimate 5.5/7.2 m from its neighbours. The skyline direction,
// all garage and rear roof levels, materials, doors and drives are estimates.
// No house numbers attributed on the straight. The fan has its own sources.

const buff = 'stock:#d3b388',
  brown = 'brick:#98654b',
  red = 'brick:#b26950'
const pale = 'plaster:#e9e4d6',
  iron = 'metal:#393d3d'
type Window = [centre: number, width: number, lights?: number]

function windows(k: Kit, y: number, h: number, paint: string, row: Window[]) {
  for (const [x, w, n] of row)
    glazed(k, x, y, w, h, {
      frame: paint,
      lights: n ?? Math.max(1, Math.round(w / 0.88)),
      transom: h > 1.3 ? 0.77 : 0,
      sill: 'stone:#c7c0b1',
    })
}

// Plans are measured from a street-facing edge of the model. Split the
// change of depth at each garage independently of the ridge of the house.
type Wing = {
  at: Plan
  height: [eaves: number, ridge: number]
  wall: string
  roof?: string
  across?: boolean
  lower?: Window[]
  upper?: Window[]
  rear?: Window[]
  rearUpper?: Window[]
  ends?: ('left' | 'right')[]
  door?: [number, string]
  garage?: [number, number, string]
  frame?: string
  panel?: string
}

function wing(
  k: Kit,
  {
    at,
    height: [eaves, ridge],
    wall,
    roof,
    across,
    lower,
    upper,
    rear,
    rearUpper,
    ends = [],
    door,
    garage,
    frame = '#efece4',
    panel,
  }: Wing
) {
  const [a, b, c, d] = at
  k.box((a + b) / 2, (eaves - 0.72) / 2, (c + d) / 2, b - a, eaves + 0.72, d - c, wall)
  if (eaves === ridge) {
    k.box((a + b) / 2, eaves, (c + d) / 2, b - a + 0.15, 0.2, d - c + 0.22, iron)
    k.box((a + b) / 2, eaves - 0.14, d + 0.1, b - a + 0.16, 0.23, 0.07, frame)
  } else
    roofed(k, at, across ? 'z' : 'x', {
      eaves,
      ridge,
      wall,
      finish: roof ?? 'slate:#736761',
      trim: frame,
      over: 0.25,
    })
  k.at(0, 0, d, 0, () => {
    if (panel) k.box((a + b) / 2, 2.7, 0.013, b - a, 0.67, 0.032, panel)
    if (lower) windows(k, 1, 1.26, frame, lower)
    if (upper) windows(k, eaves - 1.93, 1.48, frame, upper)
    if (door) {
      houseDoor(k, door[0], 0, door[1], frame)
      k.box(door[0], 2.35, 0.48, 1.97, 0.16, 1.03, iron)
      k.box(door[0], 2.25, 0.45, 1.85, 0.06, 0.96, frame)
      k.box(door[0] + 0.78, 1.46, 0.12, 0.16, 0.28, 0.23, '#e1d6aa')
    }
    if (garage) garageDoor(k, garage[0], 0, garage[1], garage[2], frame)
  })
  k.at(0, 0, c, Math.PI, () => {
    if (rear)
      windows(
        k,
        0.54,
        1.74,
        frame,
        rear.map(([x, w, n]) => [-x, w, n])
      )
    if (rearUpper)
      windows(
        k,
        eaves - 1.91,
        1.39,
        frame,
        rearUpper.map(([x, w, n]) => [-x, w, n])
      )
  })
  for (const edge of ends)
    side(k, at, edge, (w) => {
      windows(k, 1.07, 1.12, frame, [
        [-w * 0.23, 1.32, 2],
        [w * 0.21, 0.84, 1],
      ])
      if (eaves > 4.7) windows(k, eaves - 1.79, 1.32, frame, [[0, 1.9, 2]])
    })
}
function house(edge: number, parts: Wing[], chimney?: [x: number, z: number, h: number]) {
  return (k: Kit, b: Feature) => {
    const a = b.points[edge]
    k.at(a[0], 0, a[1], yawOf(a, b.points[(edge + 1) % b.points.length]), () => {
      for (const part of parts) wing(k, part)
      if (chimney) stack(k, chimney[0], chimney[1], chimney[2] - 2.5, chimney[2], parts[0].wall)
    })
  }
}

export default {
  homes: {
    // West side, garage at the near gable, then three staggered roofs.
    w176205065: house(
      4,
      [
        {
          at: [0, 13, -8.62, 0],
          height: [5.8, 8.4],
          wall: brown,
          roof: 'slate:#654f4b',
          door: [2.5, '#606959'],
          lower: [
            [6, 3.17],
            [10.6, 3.55],
          ],
          upper: [
            [2.46, 2.66],
            [6.12, 2.8],
            [10.61, 3.42],
          ],
          rear: [
            [2.4, 3.9],
            [8.72, 5],
          ],
          rearUpper: [
            [2, 2.4],
            [6.81, 3.51],
            [10.8, 2.4],
          ],
        },
        { at: [-3.72, 0, -8.6, -2.6], height: [2.9, 2.9], wall: pale, lower: [[-1.8, 2.43]] },
        {
          at: [-10.1, -3.72, -12.2, -0.65],
          height: [2.68, 4.2],
          across: true,
          wall: brown,
          garage: [-6.9, 4.92, '#453b32'],
          rear: [[-6.9, 2.38]],
          ends: ['left'],
        },
        {
          at: [13, 20, -8.78, -1.74],
          height: [3.19, 4.7],
          wall: pale,
          lower: [[16.54, 4.63]],
          rear: [[16.5, 5.2]],
          ends: ['right'],
        },
      ],
      [11.3, -4.4, 9.06]
    ),
    w176205063: house(2, [
      {
        at: [0, 16, -8.95, 0],
        height: [5.4, 7.1],
        wall: buff,
        frame: iron,
        door: [2.18, '#bd8647'],
        panel: '#6c5541',
        lower: [
          [5.31, 2.42],
          [9.3, 3.39],
          [13.83, 2.85],
        ],
        upper: [
          [2.4, 2.66],
          [5.41, 2.45],
          [9.29, 3.34],
          [13.68, 2.82],
        ],
        rear: [
          [3, 3.85],
          [8.6, 4.72],
          [13.52, 3.21],
        ],
        rearUpper: [
          [2.5, 3.3],
          [7.44, 3.6],
          [12.62, 3.83],
        ],
        ends: ['right'],
      },
      {
        at: [-4.66, 0, -8.92, -2.19],
        height: [2.73, 2.73],
        wall: buff,
        garage: [-2.3, 3.21, '#604736'],
        ends: ['left'],
      },
    ]),
    w176205068: house(
      0,
      [
        {
          at: [0, 13, -9.96, 0],
          height: [5.9, 7.6],
          wall: red,
          roof: 'slate:#575a60',
          door: [6.3, '#234a53'],
          garage: [10.4, 4.05, '#dedcd3'],
          lower: [[2.9, 3.8]],
          upper: [
            [2.88, 3.82],
            [6.3, 1.73],
            [10.4, 3.74],
          ],
          rear: [
            [2.52, 3.76],
            [7.36, 4.56],
            [11.53, 1.75],
          ],
          rearUpper: [
            [2.52, 2.86],
            [6.7, 3.86],
            [10.45, 2.47],
          ],
          ends: ['left', 'right'],
        },
      ],
      [1.1, -4.7, 8.19]
    ),
    w176205060: house(0, [
      {
        at: [0, 9.2, -6.9, 0],
        height: [5.3, 7.1],
        wall: pale,
        frame: '#473e36',
        door: [3.14, '#594533'],
        lower: [
          [1.16, 1.45],
          [6.56, 3.85],
        ],
        upper: [
          [2.2, 2.85],
          [6.55, 3.86],
        ],
        rear: [
          [2, 3.25],
          [6.76, 3.76],
        ],
        rearUpper: [
          [2, 2.14],
          [6.68, 3.15],
        ],
        ends: ['left'],
      },
      {
        at: [9.2, 15.63, -9.57, 1.62],
        height: [2.72, 4.5],
        wall: buff,
        across: true,
        garage: [12.47, 4.56, '#574336'],
        rear: [[12.61, 3.8]],
        ends: ['right'],
      },
    ]),
    w176205062: house(2, [
      {
        at: [0, 10.16, -6.67, 0],
        height: [5.9, 7],
        wall: 'stock:#bf986b',
        panel: '#514033',
        door: [4.46, '#682f24'],
        lower: [
          [1.77, 2.35],
          [7.48, 3.66],
        ],
        upper: [
          [1.88, 2.1],
          [4.39, 1.9],
          [7.43, 3.05],
        ],
        rear: [
          [2.61, 3.9],
          [7.39, 4.18],
        ],
        rearUpper: [
          [2.2, 2.81],
          [7.77, 3.07],
        ],
      },
      {
        at: [-3.43, 0, -4.71, 2.59],
        height: [2.91, 2.91],
        wall: brown,
        garage: [-1.71, 2.75, '#dad9d3'],
        ends: ['left'],
      },
      {
        at: [10.16, 15.03, -3.48, 2.85],
        height: [3.14, 3.14],
        wall: pale,
        lower: [[12.66, 3.32]],
        rear: [[12.62, 3.69]],
        ends: ['right'],
      },
    ]),
    // Across the road the gardens are shallower. Fronts run back towards
    // Madingley Road, so local left is now the north-east end.
    w176205059: house(6, [
      {
        at: [0, 13.82, -6.89, 0],
        height: [5.6, 7.1],
        wall: 'stock:#c19e72',
        door: [7.32, '#425868'],
        lower: [
          [3.23, 4.27],
          [10.82, 3.34],
        ],
        upper: [
          [3.18, 3.55],
          [7.26, 1.95],
          [11, 3.47],
        ],
        rear: [
          [2.66, 3.8],
          [7.53, 3.44],
        ],
        rearUpper: [
          [3.56, 4.23],
          [9.6, 3.86],
        ],
        ends: ['left'],
      },
      {
        at: [9.84, 16.04, -9.05, -4.62],
        height: [2.93, 2.93],
        wall: pale,
        rear: [[12.88, 4.27]],
        ends: ['right'],
      },
    ]),
    w176205067: house(
      6,
      [
        {
          at: [7.31, 22.24, -9.14, -1.43],
          height: [5.4, 7.1],
          wall: 'brick:#a66a4c',
          frame: '#413932',
          door: [10.87, '#b58e52'],
          lower: [
            [14.62, 4.42],
            [19.58, 3.57],
          ],
          upper: [
            [9.8, 2.23],
            [14.63, 4.28],
            [19.43, 3.56],
          ],
          rear: [
            [13.68, 4.95],
            [19.11, 4.49],
          ],
          rearUpper: [
            [10.4, 2.15],
            [15.25, 3.97],
            [19.84, 2.96],
          ],
          ends: ['right'],
        },
        {
          at: [0, 7.31, -6.46, 0],
          height: [2.78, 2.78],
          wall: brown,
          garage: [3.6, 5.12, '#694d3a'],
          ends: ['left'],
        },
        {
          at: [2.74, 10.13, -14.02, -6.46],
          height: [2.95, 4.17],
          wall: buff,
          rear: [[6.65, 5.4]],
          ends: ['left'],
        },
      ],
      [19.9, -5.24, 7.71]
    ),
    w176205061: house(6, [
      {
        at: [4.8, 16.43, -7.39, 0],
        height: [5.5, 7.2],
        wall: buff,
        frame: iron,
        door: [8.3, '#977647'],
        lower: [
          [6.21, 1.57],
          [12.66, 5.41],
        ],
        upper: [
          [7.04, 3.17],
          [10.81, 2.46],
          [14.4, 2.64],
        ],
        rear: [
          [7.42, 3.67],
          [12.83, 4.97],
        ],
        rearUpper: [
          [7.59, 3.56],
          [13.23, 3.61],
        ],
      },
      {
        at: [0, 4.8, -5.92, -0.04],
        height: [3, 3],
        wall: pale,
        lower: [[2.46, 3.04]],
        rear: [[2.3, 2.81]],
        ends: ['left'],
      },
      { at: [16.43, 18.61, -4.82, -0.04], height: [2.67, 2.67], wall: brown, lower: [[17.55, 1.25]] },
      {
        at: [18.61, 24.35, -4.83, 1.61],
        height: [2.81, 3.78],
        wall: buff,
        garage: [21.44, 4.68, '#3f443d'],
        ends: ['right'],
      },
    ]),
    w176205064: house(4, [
      {
        at: [7.67, 25.67, -6.35, 0],
        height: [5.6, 6.6],
        wall: brown,
        panel: '#754e38',
        door: [17, '#314743'],
        lower: [
          [10.13, 3.4],
          [14.47, 2.66],
          [21.81, 5.24],
        ],
        upper: [
          [10.22, 3.27],
          [14.63, 2.54],
          [18.12, 2.65],
          [22.45, 3.89],
        ],
        rear: [
          [11.62, 5.72],
          [18.06, 4.94],
          [23.11, 3.36],
        ],
        rearUpper: [
          [10.68, 3],
          [15.56, 3.46],
          [21.58, 5.85],
        ],
        ends: ['right'],
      },
      {
        at: [0, 7.67, -9.19, -0.08],
        height: [3, 4.08],
        wall: 'brick:#8d5e48',
        garage: [4.33, 4.92, '#ebe5dd'],
        rear: [[3.77, 3.17]],
        ends: ['left'],
      },
    ]),
    w176205066: house(4, [
      {
        at: [0, 13.49, -6.68, 0],
        height: [5.5, 6.7],
        wall: pale,
        frame: iron,
        roof: 'slate:#595853',
        door: [7.38, '#664633'],
        lower: [
          [3.05, 4.6],
          [10.76, 3.22],
        ],
        upper: [
          [3.17, 3.98],
          [7.36, 2.18],
          [10.83, 3.07],
        ],
        rear: [
          [3.39, 5.02],
          [10.48, 4.78],
        ],
        rearUpper: [
          [3.62, 4.46],
          [9.98, 4.48],
        ],
        ends: ['left'],
      },
      {
        at: [13.49, 18.89, -8.25, 1.49],
        height: [2.86, 2.86],
        wall: buff,
        garage: [16.27, 4.27, '#4e423a'],
        ends: ['right'],
      },
    ]),
    w176206705: illyria,
  },
  *paint(k) {
    for (const [name, line, depth, h] of plan.walls) {
      hedge(
        k,
        line,
        h,
        depth,
        name.endsWith('copper') ? '#785345' : name.endsWith('beech') ? '#617b44' : '#446839'
      )
      yield
    }
    // The broad aprons and narrow walks end just under the back of the
    // mapped footway at 4.43 m. Signed depth distinguishes the two sides.
    const drives: [number, number, number][] = [
      [7.3, -20.9, 5.2],
      [16.7, -20.93, 1.4],
      [50.48, -18.11, 3.68],
      [54.98, -15.94, 1.42],
      [89.2, -16.3, 1.45],
      [93.3, -16.3, 4.4],
      [115.84, -17.3, 1.42],
      [125.15, -15.61, 4.9],
      [140.4, -14.96, 3.33],
      [146.58, -17.35, 1.69],
      [28.68, 10.32, 1.49],
      [57.52, 12.62, 1.4],
      [64.8, 11.12, 5.49],
      [74.56, 11.16, 5.09],
      [87.7, 12.62, 1.47],
      [112.1, 12.46, 1.51],
      [124.77, 12.32, 5.26],
      [140.55, 12.32, 4.56],
      [149.42, 13.5, 1.5],
    ]
    for (const [s, r, w] of drives) {
      const a = s - w / 2,
        b = s + w / 2,
        v = Math.sign(r) * 4.4
      pave(
        k,
        [lane(a, v), lane(b, v), lane(b, r), lane(a, r)],
        -0.014,
        w > 2 ? 'aggregate:#ad9d85' : 'flags:#c3b8a4'
      )
      yield
    }
    pave(
      k,
      [
        [-1974.12, -1227.61],
        [-1969.51, -1226.6],
        [-1965.67, -1232.74],
        [-1971.05, -1235.71],
        [-1977.31, -1236.53],
        [-1981.91, -1232.47],
      ],
      -0.016,
      'aggregate:#bba377'
    )
  },
} satisfies Place
