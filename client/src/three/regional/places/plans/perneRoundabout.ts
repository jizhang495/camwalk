import { withinCity } from '@camwalk/shared'
import type { Vec2 } from '../../../../geo'
import { region } from '../../../../geo/region'
import type { PlacePlan } from '../../places'
import { frameAt, type Frame } from '../../solidSpans'
import type { Quad } from '../../yardPlan'

// Kerbed islands between the two directions of each road, with a sign at both
// ends. Those on Cherry Hinton Road leave a flush gap where the map has the
// crossing. The other two are paved and have none. Lengths and widths are
// estimated from the photographs.
// https://www.geograph.org.uk/photo/4942413 (19 February 2016, west)
// https://www.geograph.org.uk/photo/7371899 (31 December 2022, east)
// https://www.geograph.org.uk/photo/7694202 (23 January 2024, Perne Road)
// https://www.geograph.org.uk/photo/5244432 (1 October 2016, Mowbray Road)
type Splitter = {
  /** Middle of the end by the roundabout, and of the end facing traffic. */
  near: Vec2
  far: Vec2
  wide: number
  /** Metres from the near end to the flush gap, and its length. */
  gap?: [from: number, long: number]
  paved: string
}
const tarmac = 'asphalt:#8b8782',
  brick = 'flags:#a3968a'
const roads: Splitter[] = [
  { near: [2385.95, 1909.07], far: [2379.65, 1907.52], wide: 1.3, gap: [1.7, 1.8], paved: tarmac },
  { near: [2416.7, 1915.1], far: [2425.2, 1917.95], wide: 1.7, gap: [3.6, 2], paved: tarmac },
  { near: [2402.55, 1896.1], far: [2403.67, 1891.2], wide: 1.6, paved: brick },
  { near: [2395.45, 1926.1], far: [2393.6, 1932.1], wide: 1.5, paved: brick },
]

export const foot = 0.12
export const splitters = roads.map((road) => {
  const { near, far, wide, gap } = road
  const long = Math.hypot(far[0] - near[0], far[1] - near[1])
  const yaw = Math.atan2(near[1] - far[1], far[0] - near[0])
  const outline = (from: number, to: number, inset: number): Vec2[] => {
    const [a, b, w] = [from + inset, to - inset, wide / 2 - inset]
    // Free ends are narrow. Ends at the gap are square.
    const [c, d] = [from > 0 ? 0.06 : 0.42, to < long ? 0.06 : 0.42]
    return [
      [a, c - w],
      [a, w - c],
      [a + c, w],
      [b - d, w],
      [b, w - d],
      [b, d - w],
      [b - d, -w],
      [a + c, -w],
    ]
  }
  const parts = gap
    ? [
        [0, gap[0]],
        [gap[0] + gap[1], long],
      ]
    : [[0, long]]

  return {
    ...road,
    yaw,
    at: frameAt(near, yaw),
    signs: [0.75, long - 0.75],
    parts: parts.map(([a, b]) => ({ edge: outline(a, b, 0), inner: outline(a, b, 0.13) })),
  }
})

// The playable boundary follows the western arc of the roundabout. The
// centre and The Gables remain beyond it. The approach islands, terraces
// and gardens on the south side of Cherry Hinton Road are now reachable.
// Keep both flush crossings, the gated paths and the veranda open.
type Guard = NonNullable<PlacePlan['solids']>[number]
type Wall = NonNullable<PlacePlan['walls']>[number]
const solids: Guard[] = []
const walls: Wall[] = []
function box(id: string, at: Frame, u: number, v: number, w: number, d: number, h: number) {
  const a = u - w / 2,
    b = u + w / 2,
    c = v - d / 2,
    e = v + d / 2
  solids.push([id, [at(a, c), at(b, c), at(b, e), at(a, e)], h])
}
for (const [i, { at, parts, signs }] of splitters.entries()) {
  // The eastern approach is still wholly beyond the playable boundary.
  if (!parts.some(({ edge }) => edge.some(([u, v]) => withinCity(...at(u, v))))) continue
  for (const [j, { edge }] of parts.entries()) {
    const p = edge.map(([u, v]) => at(u, v))
    // Three quadrilaterals retain both chamfered ends of each raised part.
    const pieces: Quad[] = [
      [p[0], p[7], p[2], p[1]],
      [p[7], p[6], p[3], p[2]],
      [p[6], p[5], p[4], p[3]],
    ]
    pieces.forEach((points, m) => solids.push([`island-${i}-${j}-${m}`, points, foot]))
  }
  signs.forEach((s, j) => box(`sign-${i}-${j}`, at, s, 0, 0.21, 0.44, 1.165 + foot))
}

// Same corners and local directions as house() in perneHouses.ts.
// Positive v here is towards the street, as it is in kit.at.
function front(id: string, left: number) {
  const p = region.buildings.find((b) => b.id === id)!.points,
    a = p[left],
    b = p[left + 1]
  return { at: frameAt(a, Math.atan2(a[1] - b[1], b[0] - a[0])), width: Math.hypot(b[0] - a[0], b[1] - a[1]) }
}
function wall(id: string, at: Frame, line: Vec2[], d: number, h: number) {
  walls.push([id, line.map(([u, v]) => at(u, v)), d, h])
}
const terrace = front('w171778358', 13).at
export const terraceWidth = 34.13 / 7
export const terraceBays = Array.from({ length: 7 }, (_, i) => {
  const w = 2.92,
    from =
      i === 0 ? (terraceWidth - w) / 2 : i % 2 ? terraceWidth * i + 0.46 : terraceWidth * (i + 1) - 0.46 - w
  return { from, w, out: i ? 0.26 : 0.4 }
})
terraceBays.forEach(({ from, w, out }, i) =>
  box('terrace-bay-' + i, terrace, from + w / 2, out / 2, w, out, 5.36)
)

export const sideWall: Vec2[] = [
  [-6.6, -13.6],
  [-6.2, -7.2],
  [-5.2, 0.4],
  [-4.3, 3.8],
]
export const cornerFence: Vec2[] = [
  [-4.2, 4],
  [-2.2, 7],
  [0.4, 8.5],
  [12.2, 8.5],
]
export const shortFence: Vec2[] = [
  [14.4, 8.5],
  [19, 8.5],
]
export const lowWall: Vec2[] = [
  [30.3, 8.5],
  [34, 8.5],
]
export const hedges: [Vec2, Vec2, number, number][] = [
  [[0.1, 6.9], [3.4, 6.9], 1.9, 0.7],
  [[20.6, 8.1], [27.4, 8.1], 1.35, 0.7],
  [[34.6, 7.6], [34.6, 0.4], 1.75, 0.6],
]
export const bushes = [
  [-1.7, -3.2, 2.3, 2.6],
  [9.3, 6.3, 2.1, 1.9],
  [18.4, 4.2, 2, 1.8],
  [23.4, 5.4, 2.4, 2.1],
]
export const stems: Vec2[] = [
  [6.6, 5],
  [32, 5.6],
  [-3.6, -9.5],
]
wall('terrace-side', terrace, sideWall, 0.27, 1.63)
wall('terrace-corner', terrace, cornerFence, 0.1, 1.25)
wall('terrace-fence', terrace, shortFence, 0.1, 1.15)
wall('terrace-wall', terrace, lowWall, 0.27, 0.93)
hedges.forEach(([a, b, h, d], i) => wall('hedge-' + i, terrace, [a, b], d, h))
bushes.forEach(([x, z, w, h], i) => box('bush-' + i, terrace, x, z, 0.7 * w, 0.7 * w, h))
stems.forEach(([x, z], i) => box('stem-' + i, terrace, x, z, 0.33, 0.33, 3))

const villa = front('w171778354', 1).at
export const annex = { from: -3.9, front: -1, high: 2.72, end: 12.4 }
export const villaBays: Vec2[] = [
  [3.6, 6.36],
  [8.16, 10.92],
]
export const posts = [annex.from - 0.15, -2.2, -0.4, 1.05, 3.12, 4.7, 6.45, 9, 10.9, 13.5, 14.55]
export const postLine = 1.55
export const forecourt = 7.9
export const piers = [2.8, 5.8, 8.8, 11.8, 14.8]
export const sparePier = -3.6
box(
  'annex',
  villa,
  annex.from / 2,
  -(annex.front + annex.end) / 2,
  -annex.from,
  annex.end - annex.front,
  annex.high
)
box('rear', villa, 6.85, -(8.57 + annex.end) / 2, 13.7, annex.end - 8.57, annex.high)
villaBays.forEach(([a, b], i) =>
  solids.push([
    'villa-bay-' + i,
    [villa(a, 0), villa(b, 0), villa(b - 0.38, 0.55), villa(a + 0.38, 0.55)],
    4.98,
  ])
)
posts.forEach((x, i) => box('veranda-' + i, villa, x, postLine, 0.13, 0.13, 2.33))
box('double-doors', villa, 2.08, postLine + 0.04, 1.71, 0.078, 2.2)
wall(
  'forecourt',
  villa,
  [
    [piers[0], forecourt],
    [piers.at(-1)!, forecourt],
  ],
  0.23,
  0.9
)
for (const [i, x] of [sparePier, ...piers].entries()) box('pier-' + i, villa, x, forecourt, 0.37, 0.37, 1.28)

const end = front('w171778347', 3)
export const endHedge: Vec2[] = [
  [-0.91, 1.2],
  [-0.91, 3.79],
  [-0.49, 4.34],
  [2.47, 4.48],
  [4.05, 4.37],
  [6.83, 4.54],
  [8.71, 4.41],
  [10.77, 4.54],
  [11.3, 4.29],
]
export const endShrubs = [
  [-1.41, 1.65, 3.21, '#698c49'],
  [-3.54, 3.22, 3.8, '#566f3d'],
] as const
export const endBays = [2.66, end.width - 2.66]
export const endPosts = [-1.289, 1.289]
wall('end-hedge', end.at, endHedge, 1.21, 2.16)
endShrubs.forEach(([x, z, h], i) => box('end-bush-' + i, end.at, x, z, 2.33, 2.33, h))
endBays.forEach((x, i) =>
  solids.push([
    'end-bay-' + i,
    [end.at(x - 1.43, 0), end.at(x + 1.43, 0), end.at(x + 0.68, 0.78), end.at(x - 0.68, 0.78)],
    6.66,
  ])
)
endPosts.forEach((x, i) => box('porch-' + i, end.at, end.width / 2 + x, 1.49, 0.108, 0.137, 2.92))

export default { bounds: [2378, 1889, 2427, 1934], walls, solids } satisfies PlacePlan
