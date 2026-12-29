import type { Feature, Vec2 } from '../../geo'
import { region } from '../../geo/region'
import { terrainHeight } from '@camwalk/shared'
import { boundarySpan } from './boundarySpan'
import { plot, type Floor } from './placeFloors'

// Positions shared by the walk and the models of the larger buildings on
// Sturton Street: the chapel at 58 with its hall, Linnett House and the dance
// studio on St Matthew's Piece. The map outlines of the last two differ from
// what stands there, so walkers get the outline of the lower walls. All sizes
// come from the Environment Agency survey, which was flown after the studio
// was rebuilt.
type Point = (u: number, d: number) => Vec2
/** Map position from metres along a front, left to right from outside, and metres behind it. */
function behind(a: Vec2, b: Vec2): Point {
  const w = Math.hypot(b[0] - a[0], b[1] - a[1]),
    [x, z] = [(b[0] - a[0]) / w, (b[1] - a[1]) / w]
  return (u, d) => [a[0] + u * x + d * z, a[1] + u * z - d * x]
}
const outline = (id: string) => region.buildings.find((b) => b.id === id)?.points ?? []

/** From the porch of the chapel, 7.9 m wide. */
export const chapelPoint = behind([1608, 152.2], [1609.2, 160])
export const hallPoint = behind([1626.9, 159.3], [1629.3, 174.2])
/** Flat link between the two and the low rooms behind the chapel: from and to along the hall, and behind its front. */
export const links = {
  front: { u: [-1.84, 0], d: [1.9, 3.03] },
  link: { u: [-4.2, 0], d: [3.03, 10.6] },
  rooms: { u: [-9.64, -4.2], d: [3.03, 7.6] },
} satisfies Record<string, { u: Vec2; d: Vec2 }>
/** Board fence of the garden south of the forecourt. */
export const chapelFence: Vec2[] = [
  [12.2, -6.2],
  [12.3, 10],
  [23.5, 10.3],
]

// April 2019, https://www.geograph.org.uk/photo/6654631. The ironwork
// returns from No. 60’s garden. Leave the full drive open between posts.
export const chapelDrive = { left: 2.54, right: 5.36, front: -12.94 }
export const chapelRails: [Vec2, Vec2][] = [
  [
    [1.24, -13.65],
    [1.24, chapelDrive.front],
  ],
  [
    [1.24, chapelDrive.front],
    [chapelDrive.left, chapelDrive.front],
  ],
  [
    [chapelDrive.right, chapelDrive.front],
    [8.12, chapelDrive.front],
  ],
]
export const chapelBoards: Vec2[] = [
  [0.81, -12.55],
  [6.47, -12.55],
]

export const linnettPoint = behind([1565, -10.1], [1570.6, 13.3])
/** Linnett House along and behind its street front. */
export const linnett = {
  /** The first floor reaches the house at the north end, over the way to the yard. */
  north: -1.97,
  notch: [8.1, 10.1],
  south: 24.06,
  inset: 1.6,
  door: 2.8,
  depth: 14.05,
  rear: 13.5,
  soffit: 2.5,
  wing: { north: 9.75, near: 13.4, south: 17.2, from: 20.8, end: 40.1 },
} as const

export const studioPoint = behind([1484, -311.1], [1517.8, -323.1])
/** The dance studio along and behind the south side of its plot. */
export const studio = {
  u: [8.4, 35.9],
  v: [2.4, 37.1],
  terrace: { edge: 4.9, north: 19.4, foot: 29.6, south: 0.4, end: 9.2, rise: 0.6 },
  steps: { top: 5.6, foot: 4.4 },
} as const

const box = (id: string, point: Point, [u, U]: Vec2, [d, D]: Vec2, height: number) => ({
  id,
  tags: {},
  points: [point(u, d), point(u, D), point(U, D), point(U, d)],
  height,
})
const span = (id: string, a: Vec2, b: Vec2, wide: number, height: number) => ({
  ...boundarySpan(a, b, wide),
  id,
  height,
})
const { terrace, steps } = studio,
  [west, east] = studio.u,
  north = studio.v[1]
/** Low walls, rails and rooms outside the mapped outlines. */
export const sturtonEdges: (Feature & { height: number })[] = [
  ...Object.entries(links).map(([name, { u, d }]) =>
    box('sturton-' + name, hallPoint, [...u], [...d], name === 'rooms' ? 2.8 : 3.4)
  ),
  ...chapelFence
    .slice(1)
    .map((p, i) => span('sturton-fence-' + i, chapelPoint(...chapelFence[i]), chapelPoint(...p), 0.12, 1.8)),
  ...chapelRails.map(([a, b], i) => span('chapel-rail-' + i, chapelPoint(...a), chapelPoint(...b), 0.088, 1.2)),
  ...chapelBoards.map(([u, d], i) =>
    box('chapel-board-' + i, chapelPoint, [u - 0.57, u + 0.57], [d - 0.05, d + 0.09], 2.13)
  ),
  // Retaining wall of the terrace and of the ramp, which run into the lawn.
  span('studio-terrace', studioPoint(terrace.edge, 2.5), studioPoint(terrace.edge, terrace.north), 0.2, 1.1),
  span(
    'studio-ramp',
    studioPoint(terrace.edge, terrace.north),
    studioPoint(terrace.edge, terrace.foot),
    0.2,
    1
  ),
  span(
    'studio-landing',
    studioPoint(steps.top, terrace.south),
    studioPoint(terrace.end, terrace.south),
    0.1,
    1.1
  ),
  span('studio-end', studioPoint(terrace.end, terrace.south), studioPoint(terrace.end, 2.4), 0.1, 1.1),
]
// The rail beside the steps falls with them.
for (const [i, u] of [steps.foot, (steps.foot + steps.top) / 2].entries())
  sturtonEdges.push(
    span(
      'studio-steps-' + i,
      studioPoint(u, terrace.south),
      studioPoint(u + (steps.top - steps.foot) / 2, terrace.south),
      0.1,
      0.75 + 0.3 * i
    )
  )
/** Grey brick screen that stands out from the east side by the bins, along and behind the south side. */
export const studioScreen: Vec2[] = [
  [east + 0.02, 34.6],
  [east + 2.3, 34.6],
]
sturtonEdges.push(
  ...studioScreen
    .slice(1)
    .map((p, i) => span('studio-screen-' + i, studioPoint(...studioScreen[i]), studioPoint(...p), 0.22, 2.1))
)
/** Cycle hoops: middle, and along which axis of the studio each one stands. */
export const studioHoops = [
  ...Array.from({ length: 23 }, (_, i) => ({ u: 10.2 + i * 1.08, v: north + 0.95, along: 'v' as const })),
  ...Array.from({ length: 6 }, (_, i) => ({ u: west - 0.95, v: 36 - i * 1.08, along: 'u' as const })),
]

sturtonEdges.push(
  ...studioHoops.map(({ u, v, along }, i) => {
    const [a, b] = along === 'v' ? [0, 0.38] : [0.38, 0]
    return span('studio-hoop-' + i, studioPoint(u - a, v - b), studioPoint(u + a, v + b), 0.06, 0.8)
  })
)
/** Two wheeled bins stand in the shelter of that screen, two more by the fence of the chapel. */
export const studioBins: Vec2[] = [
  [east + 0.5, 33.95],
  [east + 1.2, 33.95],
]
export const chapelBins: Vec2[] = [
  [0.15, -5.4],
  [0.15, -6.1],
]
sturtonEdges.push(
  box('studio-bins', studioPoint, [east + 0.2, east + 1.5], [33.65, 34.25], 1.04),
  box('chapel-bins', chapelPoint, [-0.15, 0.45], [-6.4, -5.1], 1.04),
  // Under the overhang of Linnett House, against its wall.
  box('linnett-bins', linnettPoint, [0.12, 1.42], [linnett.inset - 0.74, linnett.inset], 0.9)
)
/** The porch of the chapel is narrower than the front behind it: its ends, and its depth. */
export const chapelPorch = { from: 1, to: 6.9, deep: 2.1 }

/** Outlines of the lower walls. A resurvey of the map falls back to its own outline. */
export const sturtonRings: [string, Vec2[]][] = []
if (outline('w50926432').length === 12) {
  const { notch, south, inset, door, depth, rear, wing } = linnett
  const ring: Vec2[] = [
    [south, 0],
    [south, rear],
    [wing.near, rear],
    [wing.near, wing.from],
    [wing.south, wing.from],
    [wing.south, wing.end],
    [wing.north, wing.end],
    [wing.north, depth],
    [0, depth],
    [0, inset],
    [notch[0], inset],
    [notch[0], door],
    [notch[1], door],
    [notch[1], 0],
  ]
  sturtonRings.push(['w50926432', ring.map(([u, d]) => linnettPoint(u, d))])
}
const chapelRing = outline('w134241457')
if (chapelRing.length === 4) {
  const { from, to, deep } = chapelPorch,
    wide = Math.hypot(1.2, 7.8)
  sturtonRings.push([
    'w134241457',
    [
      ...[
        [from, 0],
        [to, 0],
        [to, deep],
        [wide, deep],
      ].map(([u, d]) => chapelPoint(u, d)),
      chapelRing[1],
      chapelRing[2],
      ...[
        [0, deep],
        [from, deep],
      ].map(([u, d]) => chapelPoint(u, d)),
    ],
  ])
}
if (outline('w32543572').length === 4) {
  const { u, v } = studio
  sturtonRings.push([
    'w32543572',
    [studioPoint(u[0], v[0]), studioPoint(u[1], v[0]), studioPoint(u[1], v[1]), studioPoint(u[0], v[1])],
  ])
}

/** First floor of Linnett House over the way to the yard and its recessed front. */
export const linnettCeilings = (() => {
  const { north, notch, inset, depth, soffit } = linnett
  const floor = terrainHeight(...linnettPoint(-1, 7))
  const piece = ([u, U]: Vec2, [d, D]: Vec2) => ({
    roof: [linnettPoint(u, d), linnettPoint(U, d), linnettPoint(U, D), linnettPoint(u, D)],
    low: floor + soffit,
    high: floor + 5.5,
  })
  return [piece([north, 0], [0, depth]), piece([0, notch[0]], [0, inset])]
})()

/** Level of the terrace in front of the studio, in metres over the river. */
export const terraceLevel = terrainHeight(...studioPoint(west, 12)) - 0.14 + terrace.rise
/** Terrace, ramp and steps as walking floors, listed in `placedFloors` in bridgeDecks.ts. */
export const studioFloors: Floor[] = (() => {
  const toMap = ([v, w]: Vec2) => studioPoint(-w, v)
  const ground = (u: number, v: number) => terrainHeight(...studioPoint(u, v)) + 0.03
  const way = 'studio-terrace'
  return [
    plot(toMap, way, [2.4, terrace.north], [-west, -terrace.edge], terraceLevel, 'w'),
    plot(
      toMap,
      way,
      [terrace.north, terrace.foot],
      [-west, -terrace.edge],
      (v, w) => (v === terrace.north ? terraceLevel : ground(-w, v)),
      'w'
    ),
    plot(toMap, way, [terrace.south, 2.4], [-terrace.end, -steps.top], terraceLevel, 'es'),
    plot(
      toMap,
      way,
      [terrace.south, 2.4],
      [-steps.top, -steps.foot],
      (v, w) => (w === -steps.top ? terraceLevel : ground(-w, v)),
      'ns'
    ),
  ]
})()
