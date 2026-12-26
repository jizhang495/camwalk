import type { Vec2 } from '../../geo'
import { toWorld, type Frame } from './homePlan'
import { solidLine, solidPost, solidQuad, solidShrub, type Solid } from './solidSpans'

// Ground plans of the flats off Corrie Road and of the hut beside the path to
// Rustat Road. Walkers and routes need the walls, porches and fences before
// the district is drawn, so keep drawing code out of here. In every plan U
// runs along the front from left to right as seen from outside and V back
// from it, in metres.
function along([x, z]: Vec2, [u, v]: Vec2, by = 0, back = 0): Frame {
  const d = Math.hypot(u - x, v - z),
    [dx, dz] = [(u - x) / d, (v - z) / d]
  return { x: x + by * dx + back * dz, z: z + by * dz - back * dx, dx, dz }
}
const ringOn = (frame: Frame, ring: Vec2[]) => ring.map((p) => toWorld(frame, p))

// Four blocks of six flats follow one plan. An agent's floor plan of number 42
// and one of a flat in the south block give 9.4 m of depth, 4 m for each side
// of the front and 0.4 m for the recess between them. The 1 m height survey
// flown on 11 December 2019 gives roofs of 13.2 by 10 m. The map draws the
// block at number 42 deeper, since its outline takes in the porch, and the
// next one longer.
export const wide = 12.6,
  deep = 9.4
export const middle: Vec2 = [4, 8.6]
export const porch = { u: [3.85, 8.75] as Vec2, out: 1.6 }
/**
 * Handrail before the door of each porch, on the left as one comes to it. The porch of the northern
 * block stands on the pavement of Corrie Road, which its rail leaves open.
 */
export const rail = {
  u: (middle[0] + middle[1]) / 2 - 1.08,
  out: (id: string) => (id === 'w172658458' ? 0.4 : 0.98),
}
export const squares: Record<string, Frame> = {
  w172658458: along([1803.9, 1051.3], [1815.9, 1054], -0.15, 1.5),
  w172654072: along([1814.4, 1064.2], [1811.1, 1078], 0.8),
  w172654073: along([1809, 1078.6], [1805.7, 1091.1], 0.16),
  w172654082: along([1804, 1092.4], [1801, 1104.7], 0.03),
}
const square: Vec2[] = [
  [0, 0],
  [porch.u[0], 0],
  [porch.u[0], -porch.out],
  [porch.u[1], -porch.out],
  [porch.u[1], 0],
  [wide, 0],
  [wide, deep],
  [0, deep],
]

// The lower flats stand round three sides of a court which opens to the south.
// U runs east from the south-west corner of the west arm.
export const court: Frame = {
  x: 1803.5,
  z: 992.3,
  dx: along([1805.1, 977.5], [1816.1, 980.2]).dx,
  dz: along([1805.1, 977.5], [1816.1, 980.2]).dz,
}
export const arms = {
  west: [0, 6.25] as Vec2,
  east: [16.3, 22.36] as Vec2,
  /** Fronts to the south of both arms. */
  south: [0, 4.7] as Vec2,
  /** The range between them, from its west gable to the end of the north gable. */
  range: [7.7, 14.78] as Vec2,
  gable: -1.93,
  north: 17.35,
  /** The two models meet here, between two windows and 0.8 m east of the outlines of the map. */
  joint: 10.2,
}
/** Doorway set back beside the inner corner of each arm. */
export const entry = { v: 5.85, back: 0.9 }
const [w0, w1] = arms.west,
  [e0, e1] = arms.east,
  [r0, r1] = arms.range
export const wings: Record<string, Vec2[]> = {
  w172658454: [
    [w0, arms.south[0]],
    [w1, arms.south[0]],
    [w1, entry.v],
    [w1 - entry.back, entry.v],
    [w1 - entry.back, r0],
    [arms.joint, r0],
    [arms.joint, r1],
    [arms.gable, r1],
    [arms.gable, r0],
    [w0, r0],
  ],
  w173054752: [
    [arms.joint, r0],
    [e0 + entry.back, r0],
    [e0 + entry.back, entry.v],
    [e0, entry.v],
    [e0, arms.south[1]],
    [e1, arms.south[1]],
    [e1, arms.north],
    [e0, arms.north],
    [e0, r1],
    [arms.joint, r1],
  ],
}
/** Walking outlines in place of those of the map. */
export const corrieRings = new Map<string, Vec2[]>([
  ...Object.entries(squares).map(([id, frame]): [string, Vec2[]] => [id, ringOn(frame, square)]),
  ...Object.entries(wings).map(([id, ring]): [string, Vec2[]] => [id, ringOn(court, ring)]),
])

export type Box = { u: Vec2; v: Vec2; high: number }
/** Store south of the west arm with a covered way between them. */
export const store: Box = { u: [0.1, 5.3], v: [-3.7, -1.15], high: 2.45 }
/** Dark steel box for bicycles behind the range. */
export const cycleBox: Box = { u: [2.2, 5.1], v: [15.5, 16.4], high: 1.35 }

// The hut runs back from its west gable. The path passes 6 m in front of it.
export const hut = along([1767, 971.2], [1765.1, 978.5])
export const hutSize: Vec2 = [7.54, 19.9]
/** Two flat stores beside it, known only from the height survey. */
export const hutStores: Box[] = [
  { u: [1.4, 7.6], v: [20, 23.6], high: 2.65 },
  { u: [-8.6, -4.1], v: [16.9, 21.2], high: 2.15 },
]
/** Green mesh fence across the front, with a gate at its north end, and back along the north side. */
export const hutFence: Vec2[] = [
  [11, -1.6],
  [-1.5, -1.6],
  [-3, -1.6],
  [-3, 16.4],
]

const box = (id: string, frame: Frame, { u, v, high }: Box) => {
  const [a, b, c, d] = ringOn(frame, [
    [u[0], v[0]],
    [u[1], v[0]],
    [u[1], v[1]],
    [u[0], v[1]],
  ])
  return solidQuad(id, [a, b, c, d], high)
}

// The garden behind number 42 has a brick wall, and a boarded gate beside the
// east side of the block. Both are in the agent's pictures. Where the wall
// turns is an estimate from their perspective and the road. The tall hedge on
// the west side is in places/brackynGreen.ts.
export type Boundary = { id: string; line: Vec2[]; high: number; kind: 'wall' | 'boards' | 'hedge' }
const [north, first, second, third] = Object.keys(squares)
const beside = (id: string, ...line: Vec2[]) => ringOn(squares[id], line)
export const boundaries: Boundary[] = [
  {
    id: north + '-gate',
    kind: 'boards',
    high: 1.7,
    line: beside(north, [wide, 3.55], [wide + 1.05, 3.55]),
  },
  {
    id: north + '-wall',
    kind: 'wall',
    high: 1.85,
    line: beside(
      north,
      [wide + 1.05, 3.55],
      [wide + 8.4, 3.55],
      [wide + 8.4, 11.6],
      [wide + 6.2, 13.9],
      [-1.3, 13.6]
    ),
  },
  // Boarded fences close the gardens and the ways between the other three.
  { id: first + '-hedge', kind: 'hedge', high: 1.4, line: beside(first, [-1.5, 0.4], [-1.5, 12.6]) },
  { id: first + '-garden', kind: 'boards', high: 1.8, line: beside(first, [0, deep], [0, 13.4], [14.2, 13.4]) },
  {
    id: first + '-way',
    kind: 'boards',
    high: 1.8,
    line: [...beside(first, [wide, 0.5]), ...beside(second, [0, 5.4])],
  },
  {
    id: second + '-garden',
    kind: 'boards',
    high: 1.8,
    line: [...beside(first, [14.2, 13.4]), ...beside(second, [14.1, 16])],
  },
  {
    id: third + '-garden',
    kind: 'boards',
    high: 1.8,
    line: [...beside(third, [0, deep]), ...beside(second, [14.1, 16])],
  },
  {
    id: third + '-yard',
    kind: 'boards',
    high: 1.8,
    line: [...beside(second, [14.1, 16]), ...beside(third, [13.4, 16.4], [13.4, 0.5], [wide, 0.5])],
  },
]

/** Cars in the bays before the three blocks and in the court. Their colours and most places are illustrative. */
export const cars: { at: Vec2; yaw: number; paint: number }[] = [
  ...(
    [
      [third, 4.3, 2],
      [third, 8.8, 6],
      [third, 11.3, 4],
      [second, 2.4, 0],
      [second, 10.8, 1],
      [first, 11, 7],
    ] as [string, number, number][]
  ).map(([id, u, paint]) => ({
    at: toWorld(squares[id], [u, -5.8]),
    yaw: Math.atan2(-squares[id].dz, squares[id].dx) + (u > 9 ? Math.PI : 0),
    paint,
  })),
  { at: toWorld(court, [13.6, 1.9]), yaw: Math.atan2(-court.dz, court.dx), paint: 3 },
]
const parked = cars.map(({ at: [x, z], yaw }, i): Solid => {
  const [s, c] = [Math.sin(yaw) * 2.1, Math.cos(yaw) * 2.1]
  const [span] = solidLine(
    `corrie-car-${i}`,
    [
      [x - s, z - c],
      [x + s, z + c],
    ],
    1.8,
    1.45,
    9
  )
  return span
})
/** Street lamp in the bed by the inner corner of the court. */
export const lamp: Vec2 = toWorld(court, [9.6, 5.6])

/** Birch on the lawn west of the store, on both listings of the lower flats. */
export const birch = { at: toWorld(court, [-3.6, -1.6]), h: 9.2 }

/** Shrubs in the plan of the blocks and of the court: middle, size and leaves. */
export type Shrub = [u: number, v: number, size: number, tint?: string]
const paired: Shrub[] = [
  [2.4, -0.9, 1.2, '#64843f'],
  [0.8, -1.6, 1.5, '#6c8a3f'],
  [10.4, -1, 1.4, '#7a9845'],
  [12, -1.3, 1.2, '#5e7f45'],
]
export const shrubs: Record<string, Shrub[]> = {
  [north]: [
    [9.75, -0.95, 1.55, '#4f7d3a'],
    [12, -0.4, 1.5, '#6e9a3f'],
    [2.7, -1, 1.5, '#5b7f4b'],
    [1.2, -1.2, 1.2, '#668c55'],
    [3.2, -2, 0.6, '#8a6a6c'],
    [0.3, -0.9, 1.1, '#55763f'],
  ],
  [first]: paired,
  [second]: paired,
  [third]: [
    [1.2, -1.6, 1.6, '#6c8a3f'],
    [1.4, -4.2, 2.5, '#6f8f3e'],
    [1.7, -6.4, 2, '#7a9845'],
    [9.7, -0.8, 1, '#5e7f45'],
    // The survey shows a low hedge here, between the parked cars and the garages.
    [13.1, -1, 1.6, '#6b8a42'],
    [12.95, -3, 1.25, '#73923f'],
    [12.95, -4.8, 1.25, '#6b8a42'],
  ],
  // Beds by the two arms of the court, then the pair beside the store
  w172658454: [
    [10.6, 6.3, 1.25, '#7f9670'],
    [11.7, 5.9, 1.05, '#738c62'],
    [10, 5.5, 0.85, '#86987a'],
    [7, 1.2, 0.8, '#6c7f4e'],
    [7.2, 4.2, 0.7, '#7a8a5a'],
    [6.6, -2.1, 2, '#4f7040'],
    [6.9, -3.6, 1.7, '#587a45'],
  ],
  w173054752: [
    [11.6, 6.8, 0.9, '#6f8c5f'],
    [14, 6.9, 1, '#64824f'],
    [15.6, 5, 0.9, '#6f8c5f'],
  ],
}

export const corrieEdges: Solid[] = [
  solidPost('w172658454-birch', birch.at, 0.3, 3),
  ...Object.entries(squares).map(([id, frame]) =>
    box(`${id}-rail`, frame, {
      u: [rail.u - 0.04, rail.u + 0.04],
      v: [-porch.out - rail.out(id), -porch.out],
      high: 1,
    })
  ),
  box('w172658454-store', court, store),
  ...solidLine(
    'w172658454-way',
    ringOn(court, [
      [0.2, -1.15],
      [0.2, 0],
    ]),
    0.1,
    2.1
  ),
  box('w172658454-cycles', court, cycleBox),
  ...hutStores.map((b, i) => box('w172658463-store-' + i, hut, b)),
  ...solidLine('w172658463-fence', ringOn(hut, hutFence), 0.08, 1.8),
  ...boundaries.flatMap(({ id, line, high, kind }) =>
    solidLine(id, line, kind === 'hedge' ? 1.1 : kind === 'wall' ? 0.24 : 0.12, high)
  ),
  solidPost('w172658454-lamp', lamp, 0.2, 3),
  ...parked,
  ...Object.entries(shrubs).flatMap(([id, list]) =>
    list.flatMap(([u, v, size], i) =>
      solidShrub(`${id}-shrub-${i}`, toWorld(squares[id] ?? court, [u, v]), 1.2 * size, size)
    )
  ),
]
