import type { Vec2 } from '../../geo'
import { bayRing, solidLine, solidQuad, solidShrub, type Solid } from './solidSpans'

// Seven single houses of Lichfield Road, Nos 1, 1a, 2a, 4a, 30, 30a and 36, with the
// garden walls, bays and porches a walker has to go round. This file holds no
// drawing code, because the route planner loads it.
//
// U runs along the front from its left end, seen from the street. V runs into the
// plot, so whatever stands before the front has a negative V.

export type Plot = { id: string; a: Vec2; b: Vec2 }
/** Map position of a plan point. */
export function toMap({ a, b }: Plot, [u, v]: Vec2): Vec2 {
  const w = Math.hypot(b[0] - a[0], b[1] - a[1]),
    [x, z] = [(b[0] - a[0]) / w, (b[1] - a[1]) / w]
  return [a[0] + x * u + z * v, a[1] + z * u - x * v]
}
/** Plan point of a map position. */
export function toPlan({ a, b }: Plot, [x, z]: Vec2): Vec2 {
  const w = Math.hypot(b[0] - a[0], b[1] - a[1]),
    [s, t] = [(b[0] - a[0]) / w, (b[1] - a[1]) / w]
  return [(x - a[0]) * s + (z - a[1]) * t, (x - a[0]) * t - (z - a[1]) * s]
}

export type Edging = {
  kind: 'wall' | 'fence' | 'palisade' | 'rail' | 'hedge'
  line: Vec2[]
  high: number
  tint: string
  /** Coping of a wall. */
  cap?: string
  /** A pier at each end of a wall. */
  piers?: boolean
  thick?: number
}
export type Shrub = { at: Vec2; size: number; tint: string }
type House = Plot & {
  edgings: Edging[]
  shrubs?: Shrub[]
  /** Parts outside the mapped outline, as four corners with their height. */
  parts?: [name: string, ring: [Vec2, Vec2, Vec2, Vec2], height: number][]
}
const rect = (u0: number, u1: number, v0: number, v1: number): [Vec2, Vec2, Vec2, Vec2] => [
  [u0, v0],
  [u1, v0],
  [u1, v1],
  [u0, v1],
]

const redWall = 'brick:#8d5a48',
  redCap = 'brick:#9a6550',
  buffWall = 'gault:#bd9670',
  paleWall = 'painted:#cbb993'

/** Splayed bays: middle, half the width at the wall and in front, and depth. */
export const bays = {
  corner: { at: 5.15, half: 1.42, front: 0.88, out: 0.72 },
  render: { at: 1.85, half: 1.42, front: 0.86, out: 0.74 },
}
/** Porch of No 36, between the bay and the east end of the front. */
export const cornerPorch = { from: 0.2, to: 3.55, out: 1.25 }
/** No 36: the house itself, the glazed passage beside it and the rooms behind. */
export const corner36 = { w: 6.95, d: 10.5, side: 8.29, back: 15.34, north: 0.32 }
/** No 30a: the recessed porch in its front. */
export const porch30a = { at: 8.2, w: 1.75, deep: 1.15 }
/** No 1a: rooms added in 2016 to the left of the gabled wing. */
export const wing1a = { left: -3.45, front: 1.5, porch: 0.62, low: 2.86 }
/** No 1: the roof runs out over the door on this post. */
export const porch1 = { post: [-5.6, 2.85] as Vec2 }

export const houses = {
  thirtySix: {
    id: 'w172664150',
    a: [2156.6, 1574.8],
    b: [2148.7, 1572.3],
    parts: [
      ['bay', bayRing(bays.corner.at, bays.corner), 5],
      ['porch', rect(0.2, 0.42, -cornerPorch.out, 0), 2.4],
      ['post', rect(3.42, 3.56, -cornerPorch.out, -cornerPorch.out + 0.14), 2.4],
    ],
    edgings: [
      {
        kind: 'wall',
        line: [
          [3.7, -4.02],
          [7.2, -4.12],
          [7.85, -3.85],
          [8.16, -3.2],
          [8.17, -1.9],
        ],
        high: 0.95,
        tint: redWall,
        cap: redCap,
      },
      // The high wall runs on to the garages, along the back of the footway of Cowper Road.
      {
        kind: 'wall',
        line: [
          [8.04, 15.34],
          [7.7, 21.2],
        ],
        high: 2.15,
        tint: redWall,
        cap: redCap,
      },
    ],
    shrubs: [
      { at: [5.4, -3.55], size: 0.85, tint: '#7c5560' },
      { at: [6.7, -3.6], size: 0.8, tint: '#6a8446' },
    ],
  },
  one: {
    id: 'w172660700',
    a: [1956.4, 1626.2],
    b: [1964.3, 1624.7],
    parts: [['post', rect(-5.68, -5.52, 2.77, 2.93), 2.3]],
    edgings: [
      { kind: 'rail', line: [[-5.9, 1.5], [-3.3, 0.35]], high: 0.75, tint: '#6b5140' },
      { kind: 'palisade', line: [[0.3, -1.35], [4.9, -3.05]], high: 0.9, tint: '#8d8a80' },
    ],
    shrubs: [
      { at: [1.5, -0.85], size: 1.5, tint: '#66803f' },
      { at: [3.4, -1.75], size: 0.9, tint: '#7f9152' },
      { at: [4.6, -2.2], size: 0.8, tint: '#5d7f45' },
    ],
  },
  oneA: {
    id: 'w172660660',
    a: [1971.4, 1625],
    b: [1976.7, 1624],
    parts: [
      ['rooms', rect(wing1a.left, 0.1, wing1a.front, 4.4), 5],
      ['porch', rect(wing1a.left, -0.12, wing1a.porch, wing1a.front + 0.1), 3],
    ],
    edgings: [
      { kind: 'wall', line: [[2.7, -3.5], [6.9, -3.6]], high: 0.62, tint: buffWall, cap: 'brick:#8f6a50', piers: true },
      { kind: 'hedge', line: [[2.8, -3.05], [6.8, -3.15]], high: 1.45, thick: 0.6, tint: '#5f7a3c' },
    ],
    shrubs: [{ at: [0.9, -0.55], size: 0.75, tint: '#a3a84f' }],
  },
  twoA: {
    id: 'w172664121',
    a: [1960.5, 1641.6],
    b: [1945.3, 1638.4],
    parts: [['pot', rect(5.35, 5.75, -0.54, -0.14), 1.1]],
    edgings: [
      { kind: 'wall', line: [[0.4, -1.12], [4, -0.86], [5.95, -0.88]], high: 0.66, tint: paleWall, cap: '#bdb8ae', piers: true },
      { kind: 'wall', line: [[7.25, -0.92], [11, -1.14], [15.2, -1.48]], high: 0.66, tint: paleWall, cap: '#bdb8ae', piers: true },
      // Hedge and tall fence of the garden to the west, up to the corner house.
      { kind: 'hedge', line: [[16, -1.35], [18.7, -1.5]], high: 1.9, thick: 0.7, tint: '#56703a' },
      { kind: 'fence', line: [[18.8, -1.62], [25.2, -1.98]], high: 1.8, tint: '#80725f' },
    ],
  },
  fourA: {
    id: 'w172664199',
    a: [1992.8, 1646],
    b: [1988.4, 1644.7],
    edgings: [
      { kind: 'wall', line: [[-0.2, -8.35], [2.7, -7.15]], high: 1.2, tint: redWall, cap: redCap, piers: true },
    ],
    shrubs: [
      { at: [3.3, -4.6], size: 1.5, tint: '#5a6f3a' },
      { at: [-0.7, -7.4], size: 1, tint: '#7a8a50' },
      { at: [1.4, -6.6], size: 0.85, tint: '#8f7f8a' },
    ],
  },
  thirty: {
    id: 'w172664119',
    a: [2103.1, 1562.2],
    b: [2097.6, 1566.1],
    parts: [['bay', bayRing(bays.render.at, bays.render), 5]],
    edgings: [
      { kind: 'palisade', line: [[-0.6, -3.55], [1.5, -3.5]], high: 1, tint: '#8f8574' },
      { kind: 'fence', line: [[6.9, -3.2], [10.4, -3]], high: 1, tint: '#a5774c' },
    ],
  },
  thirtyA: {
    id: 'w172664117',
    a: [2121.5, 1561.2],
    b: [2110.8, 1557.3],
    edgings: [
      {
        kind: 'wall',
        line: [
          [2.6, -3.36],
          [8.2, -3.06],
          [11.6, -2.8],
          [13.4, -2.25],
          [15, -1.55],
          [16.2, -0.75],
        ],
        high: 0.78,
        tint: buffWall,
        cap: 'brick:#8a5a44',
        piers: true,
      },
      { kind: 'hedge', line: [[2.7, -2.9], [4.3, -2.8]], high: 1.3, thick: 0.6, tint: '#556f37' },
    ],
  },
} satisfies Record<string, House>

export const all: House[] = Object.values(houses)
/** The low wall of No 36 climbs to the high one beside the glazed passage. */
export const ramp: Vec2[] = [
  [8.17, -1.9],
  [8.18, corner36.north],
]
const thickness = { wall: 0.22, fence: 0.1, palisade: 0.08, rail: 0.1, hedge: 0.6 }
export const thick = (e: Edging) => e.thick ?? thickness[e.kind]

export const lichfieldHouseSolids: Solid[] = all.flatMap((house) => {
  const { id, edgings, shrubs = [], parts = [] } = house
  const on = (p: Vec2) => toMap(house, p)
  return [
    ...edgings.flatMap((e, i) => solidLine(`${id}-${e.kind}-${i}`, e.line.map(on), thick(e), e.high, 3)),
    ...shrubs.flatMap(({ at, size }, i) => solidShrub(`${id}-shrub-${i}`, on(at), 1.2 * size, 0.95 * size)),
    ...parts.map(([name, ring, height]) =>
      solidQuad(`${id}-${name}`, ring.map(on) as [Vec2, Vec2, Vec2, Vec2], height)
    ),
    ...(house.id === houses.thirtySix.id ? solidLine(id + '-ramp', ramp.map(on), 0.22, 1.5, 0.8) : []),
  ]
})

/** The mapped outline of No 30a with its porch left open. */
export const lichfieldHouseRings: [string, Vec2[]][] = [
  [
    houses.thirtyA.id,
    [
      ...[
        [2107.3, 1565.2],
        [2111.5, 1563.2],
        [2119.4, 1566.9],
        [2121.5, 1561.2],
      ],
      ...[
        [porch30a.at - porch30a.w / 2, 0],
        [porch30a.at - porch30a.w / 2, porch30a.deep],
        [porch30a.at + porch30a.w / 2, porch30a.deep],
        [porch30a.at + porch30a.w / 2, 0],
      ].map((p) => toMap(houses.thirtyA as Plot, p as Vec2)),
      ...[
        [2110.8, 1557.3],
        [2105.1, 1559.9],
      ],
    ] as Vec2[],
  ],
]
