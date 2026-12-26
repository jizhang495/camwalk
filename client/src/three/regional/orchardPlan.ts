import type { Vec2 } from '../../geo'
import { length, yawOf } from '../roadPlan'
import { corner, edge, offsetAt, ruler, type Corners, type Offsets, type Pavement } from './laidStreet'
import { frameAt, type Frame } from './solidSpans'

// Orchard Street between its real fronts. The map draws it 5.9 m wide on a line that
// runs 0.3 to 2 m from the cottages, so the usual pavement ends inside the walls. The
// kerbs, beds and railings follow photographs:
//   https://www.geograph.org.uk/photo/6606547 (17 September 2020), beds and both kerbs
//   https://www.geograph.org.uk/photo/5777146 (10 February 2018), railings of 12 and 13
//   https://www.geograph.org.uk/photo/5513928 (27 August 2017), front areas of 23 to 25
// The gaps between the walls agree with the 2022 height survey. Widths are estimates
// within about 0.3 m. Figures only: the painters and the route planner read them.
export const orchard = ruler([
  [625.7, -233],
  [693, -199],
  [713.7, -186.7],
  [747.1, -161.4],
])
const south = ruler([
  [747.1, -161.4],
  [703, -77.8],
])
const north = ruler([
  [757.4, -178.4],
  [747.1, -161.4],
])
const wide: Offsets = [
  [0, 3],
  [200, 3],
]

/** Metres to the right of the mapped line, which runs from west to east. */
export const kerbs = {
  north: [
    [0, -2.95],
    [6.4, -2.95],
    [9, -1.85],
    [30, -1.85],
    [66, -1.9],
    [76, -2],
    [87, -2.45],
    [95, -2.7],
    [101, -2.4],
    [113, -2.15],
    [141, -2.05],
  ],
  south: [
    [0, 2.95],
    [6.6, 2.95],
    [9, 1.8],
    [62, 1.72],
    [72, 1.95],
    [84, 1.9],
    [95, 1.6],
    [106, 1.72],
    [118, 1.72],
    [128, 1.6],
    [141, 1.5],
  ],
} satisfies Record<string, Offsets>
/** Walls behind the pavements, just inside their faces. */
export const backs = {
  north: [
    [6.4, -5.4],
    [8, -5.4],
    [8.1, -2.85],
    [17.4, -3.05],
    [17.5, -3.5],
    [28.2, -3.5],
    [75, -3.8],
    [86, -4.6],
    [95, -5.05],
    [99.4, -4.5],
    [110, -4.25],
    [132.6, -3.85],
  ],
  south: [
    [6.6, 4.5],
    [8, 4.5],
    [8.1, 2.9],
    [66.5, 2.75],
    [68, 2.75],
    [68.1, 4.45],
    [75, 4.45],
    [95, 3.5],
    [99.5, 3.8],
    [110, 3.45],
    [135.6, 2.6],
  ],
} satisfies Record<string, Offsets>

const cornerNorth = corner(
  { street: orchard, line: kerbs.north, s: 134, towards: 1 },
  { street: north, line: wide, s: 13, towards: 1 },
  1.4
)
const cornerSouth = corner(
  { street: south, line: wide, s: 7, towards: -1 },
  { street: orchard, line: kerbs.south, s: 133.5, towards: 1 },
  1.4
)
const along = orchard.yaw(120)
export const pavements: Pavement[] = [
  {
    kerb: [...edge(orchard, kerbs.north, 6.4, 132), ...cornerNorth],
    back: [...edge(orchard, backs.north, 6.4, 132.6), orchard.at(136.4, -3.2), north.at(13, 4.9)],
    yaw: along,
    finish: 'tar',
  },
  {
    kerb: [...cornerSouth, ...edge(orchard, kerbs.south, 131.5, 6.6)],
    back: [south.at(7, 5.6), [741.1, -162.4], ...edge(orchard, backs.south, 135.6, 6.6)],
    yaw: along,
    finish: 'tar',
  },
]
export const road: Vec2[] = [
  ...edge(orchard, kerbs.north, 6.2, 132),
  ...cornerNorth.slice(0, -1),
  ...cornerSouth.slice(1),
  ...edge(orchard, kerbs.south, 131.5, 6.4),
]
export const clarendonNorth = north

// Mapped corners of the two rows, in the order of the map.
export const cottages: Vec2[] = [
  [711.3, -194],
  [742.3, -169.7],
  [746, -174.9],
  [714.3, -199.4],
  [654.4, -229],
  [651.9, -223.4],
]
export const fronts: Vec2[] = [
  [703.8, -180.3],
  [707.9, -177.8],
  [731.4, -160.6],
  [738.1, -156],
  [741.3, -162.7],
  [706.5, -187.3],
  [682, -199.8],
  [679.6, -193.9],
]
export const frame = (ring: Vec2[], edge: number): Frame => {
  const a = ring[edge]
  return frameAt(a, yawOf(a, ring[(edge + 1) % ring.length]))
}
export const run = (ring: Vec2[], edge: number) => length(ring[edge], ring[(edge + 1) % ring.length])

/** One of the thirteen cottages: its part of a front, then door and sashes from its left end. */
export type Cottage = { edge: 5 | 0; l: number; r: number; door: number; lights: [number, number] }
// The survey puts a chimney on every party wall, 8 to 8.5 m apart from the west end.
export const stacks = {
  west: [6.5, 14.5, 23, 31.5, 39.5, 48.5, 56.5, 64.5],
  east: [6.4, 14.5, 22.5, 30.5, 38.55],
}
const [westEnd, eastEnd] = [run(cottages, 5), run(cottages, 0)]
const whole = (edge: 5 | 0, l: number, r: number): Cottage => {
  const w = r - l
  return { edge, l, r, door: w * 0.5, lights: [w * 0.5 - 2.15, w * 0.5 + 2.15] }
}
export const homes: Cottage[] = [
  ...stacks.west.map((r, i) => whole(5, i ? stacks.west[i - 1] : 0, r)),
  // The tenth stands round the bend, with its first metres before it.
  { edge: 0, l: 0, r: stacks.east[0], door: 2.95, lights: [0.95, 5.1] },
  ...stacks.east.slice(1).map((r, i) => whole(0, stacks.east[i], i === 3 ? eastEnd : r)),
]
export const lastStretch = { l: stacks.west[7], r: westEnd }

/**
 * Beds between the fronts and the pavement: how far they reach out, and the height of
 * their railing. The paths to the doors stay open. 12 and 13 have tall spear railings.
 */
export type Bed = { edge: 5 | 0; l: number; r: number; out: number; high: number }
const pathHalf = 0.62
export const beds: Bed[] = homes.flatMap(({ edge, l, r, door }, i) => {
  const at = frame(cottages, edge)
  const out = (u: number) => {
    // From the wall to the line of the railings, which keeps one metre from the kerb.
    let d = 0.3
    while (d < 1.3) {
      const [x, z] = at(u, d)
      if (offAxis(x, z) > -limit(x, z)) break
      d += 0.05
    }
    return d
  }
  const tall = i > 10
  return [
    { l: l + (i ? 0 : 0.15), r: l + door - pathHalf },
    { l: l + door + pathHalf, r: i === 12 ? eastEnd : r },
  ]
    .filter(({ l, r }) => r - l > 0.8)
    .map(({ l, r }) => ({ edge, l, r, out: Math.min(out(l), out(r)), high: tall ? 1.08 : 0.55 }))
})
/** Distance along the street and to its right. The bends are gentle enough to measure by legs. */
export function measure(x: number, z: number): { s: number; right: number } {
  const bends: Vec2[] = [
    [625.7, -233],
    [693, -199],
    [713.7, -186.7],
    [747.1, -161.4],
  ]
  let best = { s: 0, right: Infinity, d: Infinity },
    from = 0
  bends.slice(1).forEach((b, i) => {
    const a = bends[i],
      w = length(a, b),
      [u, v] = [(b[0] - a[0]) / w, (b[1] - a[1]) / w],
      t = Math.max(0, Math.min(w, (x - a[0]) * u + (z - a[1]) * v)),
      right = (z - a[1]) * u - (x - a[0]) * v,
      d = Math.hypot(x - a[0] - t * u, z - a[1] - t * v)
    if (d < best.d) best = { s: from + t, right: Math.sign(right) * d, d }
    from += w
  })
  return best
}
function offAxis(x: number, z: number) {
  return measure(x, z).right
}
function limit(x: number, z: number) {
  return -offsetAt(kerbs.north, measure(x, z).s) + 1
}

const quad = (at: Frame, l: number, r: number, near: number, far: number): Corners => [
  at(l, near),
  at(r, near),
  at(r, far),
  at(l, far),
]
type Solid = [name: string, outline: Corners, height: number]
export const bedSolids: Solid[] = beds.map(({ edge, l, r, out, high }, i) => [
  'bed-' + i,
  quad(frame(cottages, edge), l, r, -0.05, out + 0.03),
  high,
])
/** Garden wall of No. 13 along Clarendon Street, from the end of its bed to Elm Street. */
export const gardenWall = {
  line: [
    [744.75, -166.95],
    [751.9, -178.75],
  ] as Vec2[],
  high: 0.92,
  deep: 0.24,
}
/** Railing on that corner, from the wall round to the last bed. */
export const cornerBed: Vec2[] = [
  [744.6, -167],
  [743.35, -168.1],
  [741.88, -169.16],
]
/** Shrubs of that garden: metres along the wall and behind it, height and width. A laurel and a
 * red-leaved climber stood there in February 2022, the two low ones are estimates. */
export const cornerShrubs: { at: Vec2; high: number; wide: number }[] = (
  [
    [0.58, 1.1, 2.9, 2.6],
    [0.84, 0.7, 2, 1.7],
    [0.28, 0.8, 0.8, 1],
    [0.4, 0.75, 1, 1.1],
  ] as const
).map(([t, back, high, wide]) => {
  const [[x, z], [u, v]] = gardenWall.line,
    w = Math.hypot(u - x, v - z)
  return { at: [x + (u - x) * t + ((v - z) / w) * back, z + (v - z) * t - ((u - x) / w) * back], high, wide }
})

export type Lamp = { at: Vec2; yaw: number }
export const lamps: Lamp[] = [24, 60, 91, 119].map((s) => ({
  at: orchard.at(s, offsetAt(kerbs.north, s) - 0.88),
  yaw: orchard.yaw(s),
}))
export { offsetAt }
