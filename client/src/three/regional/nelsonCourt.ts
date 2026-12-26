import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import {
  coat,
  flat,
  ground,
  lid,
  on,
  panel,
  slope,
  wall,
  type Light,
  type Look,
  type Point,
} from './defrevilleParts'
import { sapling, tree, type Species } from './sidgwickPlanting'
import { edging, glazing, lowRange, louvres, planting } from './trafalgarParts'
import { courtBench, courtTree, nelsonGate as plan } from './trafalgarPlan'

// The two blocks of flats in the yard of Nelson Court by Studio 24 Architects.
// u runs along the courtyard from north to south, v into the plot. The fronts
// follow the architects' photographs in the RIBA listing
// (https://find-an-architect.architecture.com/studio-24-architects-llp/cambridge/nelson-court):
// pale brick walls bent along the path, folding louvred shutters, dark metal
// roof storeys and a white stair between the blocks. Heights come from the
// Environment Agency survey of 2022. The rear walls are an estimate.
const buff: Look = { brick: coat('gault:#d0bb95'), red: coat('gault:#d0bb95'), stone: '#b09a76' }
const zinc = coat('zinc:#4c4647'),
  seam = '#443b3e',
  frame = '#2e2a28',
  bronze = '#ab9883'

/** The slender tree of the architects' photographs, with light between its leaves. */
const young: Species = {
  ...sapling,
  height: 5,
  clear: 1.7,
  radius: 0.8,
  leaves: 125,
  size: 0.36,
  tints: ['#cfd98f', '#bccb7e', '#dbe0a2', '#a9bb70'],
  bark: 'matte:#6f6253',
}

type Bay = {
  x: number
  w: number
  low: number
  top: number
  glass: 'left' | 'right' | 'none'
  wide?: number
  door?: boolean
}
const opening = ({ x, w, low, top }: Bay): Light => ({
  x,
  w,
  low,
  top,
  panes: 'open',
  head: 'none',
  deep: 0.12,
})
/** Shutters which fold beside a dark window or door. */
function bay(k: Kit, { x, w, low, top, glass, wide = 0.95, door }: Bay) {
  let [l, r] = [x - w / 2, x + w / 2]
  if (glass !== 'none') {
    const [a, b] = glass === 'left' ? [l, l + wide] : [r - wide, r]
    glazing(k, a, b, low, top, -0.1, { frame, bar: 0.07, rails: door ? [top - 0.38] : [low + 0.95] })
    if (door) k.box(b - 0.18, low + 1.05, -0.03, 0.03, 0.4, 0.04, 'metal:#b9bcbc')
    if (glass === 'left') l = b
    else r = a
  }
  louvres(k, l + 0.02, r - 0.02, low, top, Math.max(2, Math.round((r - l) / 0.62)), bronze, -0.05)
  k.box(x, top + 0.02, 0.01, w + 0.06, 0.05, 0.05, frame)
  k.box(x, low - 0.02, 0.02, w + 0.06, 0.05, 0.09, frame)
}
const storeys = (x: number, w: number, glass: Bay['glass'], door = false): Bay[] => [
  { x, w, low: 0.06, top: 2.3, glass, door },
  { x, w, low: 3.05, top: 5.2, glass },
]
function front(k: Kit, a: Vec2, b: Vec2, tops: Vec2, bays: Bay[]) {
  const w = Math.hypot(b[0] - a[0], b[1] - a[1])
  wall(
    k,
    a,
    b,
    [
      [0, tops[0]],
      [w, tops[1]],
    ],
    buff,
    {
      base: -0.3,
      lights: bays.map(opening),
      more: () => {
        bays.forEach((o) => bay(k, o))
        const turn = Math.atan2(tops[1] - tops[0], w)
        k.box(
          w / 2,
          (tops[0] + tops[1]) / 2 + 0.03,
          -0.08,
          Math.hypot(w, tops[1] - tops[0]) + 0.05,
          0.08,
          0.3,
          '#403a39',
          0,
          0,
          turn
        )
      },
    }
  )
}

type Loft = {
  u: Vec2
  v: Vec2
  crown: number
  low: Vec2
  high: number
  /** Where the metal starts over the brick of the rear wall and of the two sides. */
  foot: { rear: number; sides: Vec2 }
}
/** Metal roof storey: a steep side to the north, a long shallow one to the south and a gable half in glass. */
function loft(k: Kit, { u, v, crown, low, high, foot }: Loft, deck: number) {
  const P = (x: number, y: number, z: number): Point => [x, y, -z]
  slope(k, [P(u[0], low[0], v[0]), P(u[0], low[0], v[1]), P(crown, high, v[1]), P(crown, high, v[0])], zinc)
  slope(k, [P(u[1], low[1], v[0]), P(u[1], low[1], v[1]), P(crown, high, v[1]), P(crown, high, v[0])], zinc)
  // Standing seams.
  for (let z = v[0]; z <= v[1] + 0.01; z += (v[1] - v[0]) / Math.round((v[1] - v[0]) / 0.55)) {
    k.rod(...P(u[0], low[0] + 0.015, z), ...P(crown, high + 0.015, z), 0.016, seam, 4)
    k.rod(...P(crown, high + 0.015, z), ...P(u[1], low[1] + 0.015, z), 0.016, seam, 4)
  }
  const outline = (flip: boolean): Vec2[] => {
    const x = (at: number) => (flip ? u[1] - at : at - u[0])
    const line: Vec2[] = [
      [x(u[0]), low[0]],
      [x(crown), high],
      [x(u[1]), low[1]],
    ]
    return flip ? line.reverse() : line
  }
  const gable = (flip: boolean, paint?: () => void) =>
    on(k, [flip ? u[1] : u[0], v[flip ? 1 : 0]], [flip ? u[0] : u[1], v[flip ? 1 : 0]], (w) => {
      const line = outline(flip),
        base = flip ? foot.rear : deck
      for (const [a, b] of [
        [line[0], line[1]],
        [line[1], line[2]],
      ]) {
        const corners: Point[] = [
          [a[0], base, 0],
          [b[0], base, 0],
          [b[0], b[1], 0],
          [a[0], a[1], 0],
        ]
        k.tri(corners[0], corners[1], corners[2], zinc.tint)
        k.tri(corners[0], corners[2], corners[3], zinc.tint)
      }
      const y = (x: number) => {
        const [a, b] = x < line[1][0] ? [line[0], line[1]] : [line[1], line[2]]
        return a[1] + ((x - a[0]) / (b[0] - a[0])) * (b[1] - a[1])
      }
      for (let x = 0.4; x < w; x += 0.45) k.box(x, (base + y(x)) / 2, 0.012, 0.025, y(x) - base, 0.028, seam)
      for (const [a, b] of [
        [line[0], line[1]],
        [line[1], line[2]],
      ])
        k.rod(a[0], a[1] - 0.02, 0.05, b[0], b[1] - 0.02, 0.05, 0.07, seam, 4)
      paint?.()
    })
  gable(true)
  gable(false, () => {
    // Glass from the ridge down the long side, with doors to the terrace below.
    const [l, r] = [crown - u[0] + 0.1, crown - u[0] + 3.3]
    const y = (x: number) => high - ((x - (crown - u[0])) / (u[1] - crown)) * (high - low[1]) - 0.2
    const corners: Point[] = [
      [l, deck + 0.06, 0.035],
      [r, deck + 0.06, 0.035],
      [r, y(r), 0.035],
      [l, y(l), 0.035],
    ]
    k.tri(corners[0], corners[1], corners[2], 'glass:#3b4a57')
    k.tri(corners[0], corners[2], corners[3], 'glass:#3b4a57')
    for (const x of [l, l + 1.05, l + 2.1, r]) k.box(x, (deck + y(x)) / 2, 0.05, 0.07, y(x) - deck, 0.05, frame)
    k.box((l + r) / 2, deck + 2.15, 0.05, r - l, 0.07, 0.05, frame)
    k.rod(l, y(l), 0.05, r, y(r), 0.05, 0.04, frame, 4)
  })
  for (const [i, side] of [u[0], u[1]].entries())
    on(k, i ? [side, v[0]] : [side, v[1]], i ? [side, v[1]] : [side, v[0]], (w) =>
      panel(k, 0, w, foot.sides[i], low[i], 0, zinc)
    )
  k.box(crown, high + 0.03, -(v[0] + v[1]) / 2, 0.16, 0.06, v[1] - v[0], seam)
}

/** Flat terrace over a ring of points, and the inside of the parapet in front of it. */
function terrace(k: Kit, ring: Vec2[], y: number) {
  lid(k, ring.map(([u, v]): Vec2 => [u, -v]).reverse(), y, '#a49c90')
}

function blocks(k: Kit) {
  const deep = 10.4,
    deck = 5.75
  // North block, its front bent twice.
  const north: Vec2[] = [
    [2.2, 1.0],
    [5.7, 1.35],
    [10.4, 0.95],
  ]
  front(k, north[0], north[1], [6.05, 6.05], storeys(1.72, 2.55, 'none'))
  front(k, north[1], north[2], [6.05, 6.05], storeys(2.35, 3.55, 'right', true))
  terrace(k, [...north, [10.4, deep], [2.2, deep]], deck)
  const under = deck - 0.05
  loft(
    k,
    {
      u: [2.2, 10.4],
      v: [3.3, deep],
      crown: 3.75,
      low: [8.1, 8.55],
      high: 9.8,
      foot: { rear: 6.1, sides: [6.05, under] },
    },
    under
  )
  // Glass guard on the terrace, with a steel rail.
  for (const [a, b] of [
    [north[0], north[1]],
    [north[1], north[2]],
  ])
    on(k, a, b, (w) => {
      k.box(w / 2, 6.5, -0.16, w - 0.1, 0.82, 0.02, 'plateGlass:#a1b7be')
      k.box(w / 2, 6.94, -0.16, w, 0.04, 0.05, 'metal:#a3a6a7')
      for (let i = 0; i <= 4; i++) k.box((i * w) / 4, 6.5, -0.19, 0.04, 0.88, 0.03, 'metal:#a3a6a7')
    })
  // South block: its parapet climbs to the tall corner.
  const south: Vec2[] = [
    [12.2, 1.25],
    [14.95, 1.0],
    [17.6, 0.05],
  ]
  front(k, south[0], south[1], [6.35, 6.5], storeys(1.45, 2.6, 'left', true))
  const last = storeys(1.45, 2.45, 'right', true)
  front(k, south[1], south[2], [6.5, 7.35], [last[0], { ...last[1], glass: 'none' }])
  terrace(k, [...south, [17.6, 1.7], [21.5, 1.8], [21.5, deep], [12.2, deep]], deck)
  loft(
    k,
    {
      u: [12.2, 21.5],
      v: [2.5, deep],
      crown: 13.9,
      low: [8.2, 8.55],
      high: 9.8,
      foot: { rear: 6.1, sides: [under, 6.2] },
    },
    under
  )
  // South corner: passage to the cycles under a white wall, beside a brick pier.
  wall(
    k,
    [17.6, 0.05],
    [17.6, 1.72],
    [
      [0, 7.35],
      [1.67, 7.2],
    ],
    buff,
    { base: -0.3 }
  )
  wall(
    k,
    [17.6, 1.72],
    [21.5, 1.82],
    6.2,
    { ...buff, brick: coat('render:#e9e7e1') },
    {
      base: -0.3,
      lights: [{ x: 1.15, w: 1.7, low: 0.02, top: 2.25, panes: 'open', head: 'none', deep: 0.4 }],
      more: (w) => {
        k.box(1.15, 1.13, -0.42, 1.7, 2.24, 0.03, '#2c2b2a')
        for (const x of [0.75, 1.5]) {
          k.rod(x, 0, -0.2, x, 0.75, -0.2, 0.022, 'metal:#a3a6a7', 6)
          k.rod(x, 0.75, -0.2, x, 0.75, -0.38, 0.022, 'metal:#a3a6a7', 6)
        }
        panel(k, 2.15, w, -0.3, 6.2, 0.03, buff.brick)
        k.box(2.15, 2.95, 0.015, 0.02, 6.5, 0.05, '#a08a66')
        k.box(w / 2, 6.22, -0.05, w, 0.07, 0.25, '#403a39')
      },
    }
  )
  // White stair between the blocks, set back in the shade.
  on(k, [10.4, 2.6], [12.2, 2.6], (w) => {
    panel(k, 0, w, -0.3, 6.1, 0, coat('render:#eceae4'))
    k.box(0.95, 1.1, 0.02, 1.0, 2.1, 0.05, frame)
    k.box(0.95, 1.25, 0.05, 0.72, 1.6, 0.02, 'glass:#354153')
    k.cyl(0.32, 2.35, 0.06, 0.13, 0.13, 0.08, '#d8dcdc', 10, Math.PI / 2)
    k.box(w / 2, 4.3, 0.02, 0.9, 1.5, 0.05, frame)
    k.box(w / 2, 4.3, 0.05, 0.76, 1.36, 0.02, 'glass:#354153')
  })
  on(k, [10.4, deep], [10.4, 0.95], (w) => panel(k, 0, w, -0.3, 6.05, 0, coat('render:#e4e2db')))
  wall(k, [10.4, 0.95], [10.4, 2.6], 6.05, buff, { base: -0.3 })
  wall(k, [12.2, 2.6], [12.2, 1.25], 6.35, buff, { base: -0.3 })
  slope(
    k,
    [
      [10.4, 6.08, -2.6],
      [12.2, 6.08, -2.6],
      [12.2, 6.08, -deep],
      [10.4, 6.08, -deep],
    ],
    flat('#8a8680')
  )
  k.rod(10.42, 6.1, -2.6, 12.2, 6.1, -2.6, 0.05, '#403a39', 4)
  // North and south ends and the plain back.
  wall(k, [2.2, deep], [2.2, 1.0], 6.05, buff, { base: -0.3 })
  wall(k, [21.5, 1.82], [21.5, deep], 6.2, buff, { base: -0.3 })
  const windows = (xs: number[]): Bay[] =>
    xs.flatMap((x): Bay[] => [
      { x, w: 1.5, low: 0.9, top: 2.2, glass: 'none' },
      { x, w: 1.5, low: 3.7, top: 5.1, glass: 'none' },
    ])
  for (const [a, b, xs] of [
    [21.5, 12.2, [5.6, 8]],
    [12.2, 10.4, []],
    [10.4, 2.2, [2, 5.2]],
  ] as [number, number, number[]][])
    wall(k, [a, deep], [b, deep], 6.1, buff, {
      base: -0.3,
      lights: windows(xs).map(opening),
      more: () =>
        windows(xs).forEach(({ x, w, low, top }) =>
          glazing(k, x - w / 2, x + w / 2, low, top, -0.1, { posts: [x], frame, bar: 0.06 })
        ),
    })
  edging(k, [2.2, 6.08, -deep], [21.5, 6.12, -deep], '#403a39', 0.06)
  // The lower wing in the south-east corner.
  lowRange(
    k,
    [
      [17.35, deep],
      [21.6, deep],
      [21.95, 17.3],
      [17.27, 17.15],
    ],
    6.2,
    { brick: buff.brick, roof: '#8a8680', edge: '#403a39', walls: [1, 2, 3] }
  )
  on(k, [21.6, deep], [21.95, 17.3], () => {
    for (const x of [1.8, 4.9])
      for (const y of [0.95, 3.6]) {
        k.box(x, y + 0.62, 0.01, 1.3, 1.34, 0.05, frame)
        k.box(x, y + 0.62, 0.035, 1.16, 1.2, 0.02, 'glass:#354153')
      }
  })
  // Low rooms between the north block and the back of the shops.
  lowRange(
    k,
    [
      [0, 0.02],
      [2.2, 0.02],
      [2.2, 1.0],
      [2.2, 10.7],
      [0, 10.7],
    ],
    3.45,
    { brick: buff.brick, roof: '#8a8680', edge: '#403a39', walls: [0, 1] }
  )
  for (const s of [-1, 1]) k.box(6.6 + s * 1.9, 8.98, -6.5, 0.8, 0.12, 1.1, 'glass:#8297a1', 0, 0, -0.185)
}

/** Paving, beds and a bench in the court. */
function court(k: Kit) {
  if (k.scope === 'building') return
  const setts = 'setts:#9a9a99',
    gravel = 'aggregate:#b5a68f'
  ground(
    k,
    [
      [2.75, -8.9],
      [5.15, -8.9],
      [5.15, -2.7],
      [2.75, -2.7],
    ],
    setts
  )
  ground(
    k,
    [
      [0.05, -1.75],
      [2.75, -1.95],
      [5.15, -2.7],
      [5.15, 1.3],
      [0.05, 0.1],
    ],
    setts
  )
  ground(
    k,
    [
      [5.15, -2.75],
      [9.2, -3.4],
      [9.2, 1.2],
      [5.15, 1.3],
    ],
    setts
  )
  ground(
    k,
    [
      [9.2, -3.4],
      [14.2, -4.5],
      [15.1, 1.0],
      [12.2, 2.6],
      [9.2, 2.6],
    ],
    setts
  )
  ground(
    k,
    [
      [14.2, -4.5],
      [18.6, -3.2],
      [21.5, 1.85],
      [15.1, 1.0],
    ],
    setts
  )
  ground(
    k,
    [
      [14.2, -4.5],
      [16.5, -9],
      [22.4, -9],
      [18.6, -3.2],
    ],
    gravel
  )
  ground(
    k,
    [
      [18.6, -3.2],
      [22.4, -9],
      [22.4, 1.85],
      [21.5, 1.85],
    ],
    gravel
  )
  planting(k, [6.0, 0.62], [10, 0.5], 0.42, 7)
  planting(k, [12.6, 0.75], [16.4, -0.1], 0.42, 7)
  planting(k, [6.4, -2.35], [9.4, -2.75], 0.85, 4)
  planting(k, [20.6, -7.6], [21.6, -1.6], 1.05, 5)
  // A small tree in the gravel, between two short stakes.
  const [u, v] = courtTree
  tree(k, u, -v, young)
  for (const x of [-0.24, 0.24]) k.cyl(u + x, k.ground(u, -v) + 0.45, -v, 0.045, 0.045, 1.1, '#9b7a55', 8)
  k.at(courtBench.u, 0, -courtBench.v, courtBench.turn, () => {
    for (const z of [-0.2, -0.07, 0.07, 0.2]) k.box(0, 0.45, z, courtBench.w, 0.05, 0.1, '#9b6a44')
    for (const x of [-0.8, 0.8]) k.box(x, 0.21, 0, 0.09, 0.42, 0.42, '#53504d')
  })
}

/** Dark canopy, slatted gate and post boxes between the wing and 2a Trafalgar Road, in the frame of the shops. */
export function nelsonGate(k: Kit) {
  const {
    u: gate,
    v: [n, s],
  } = plan
  on(k, [gate, n], [gate, s], (w) => {
    const timber = '#74452f'
    for (const [l, r] of [
      [0.1, 0.86],
      [0.9, 1.3],
    ]) {
      for (let i = 0; i < 21; i++)
        k.box((l + r) / 2, 0.14 + i * 0.105, 0, r - l - 0.05, 0.088, 0.035, i % 3 ? timber : '#683d29')
      for (const x of [l + 0.03, r - 0.03]) k.box(x, 1.2, 0.012, 0.07, 2.32, 0.06, timber)
    }
    k.box(0.7, 2.44, 0.01, 1.3, 0.12, 0.08, timber)
    k.box(0.05, 1.25, 0, 0.1, 2.5, 0.1, timber)
    panel(k, 1.33, w, -0.3, 2.65, 0.02, buff.brick)
    on(k, [1.33, 0.25], [1.33, -0.02], (d) => panel(k, 0, d, -0.3, 2.65, 0, buff.brick))
    k.box(1.83, 1.42, 0.05, 0.72, 1.26, 0.09, '#2f2c2b')
    for (const x of [1.66, 2.0])
      for (let i = 0; i < 8; i++) {
        k.box(x, 0.9 + i * 0.15, 0.098, 0.31, 0.135, 0.01, '#3b3735')
        k.box(x, 0.94 + i * 0.15, 0.105, 0.2, 0.018, 0.01, '#191817')
      }
  })
  const canopy = (y: number, h: number, inset: number, tint: string) =>
    k.box((31 + 36.7) / 2, y, -(n + s) / 2, 5.7 - inset, h, s - n - inset * 0.2, tint)
  canopy(2.9, 0.26, 0, '#393634')
  canopy(2.75, 0.04, 0.2, '#cfcdc6')
  if (k.scope === 'building') return
  ground(
    k,
    [
      [29.5, n],
      [36.6, n],
      [37.5, s],
      [29.5, s],
    ],
    'setts:#9a9a99'
  )
}

export function nelsonCourt(k: Kit) {
  blocks(k)
  court(k)
}
