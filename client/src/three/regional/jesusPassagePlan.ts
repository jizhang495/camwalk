import type { Feature, Vec2 } from '../../geo'
import type { OpenFloor } from './homePlan'
import { libraryPorch, porchCorner } from './jesusRingsPlan'
import { frameAt } from './solidSpans'

// The ways through the ranges of Jesus College, for their painters and for
// the people who walk there. Nothing here draws. Mapped paths end at both
// mouths of every passage. The gatehouse and the way into the cloister stand
// open in the views of 12 May 2007 and 28 August 2009.
// https://www.geograph.org.uk/photo/1062931
// https://www.geograph.org.uk/photo/4261737
// https://www.british-history.ac.uk/rchme/cambs/pp81-98
export type Passage = {
  site: string
  /** Middle of the arch in the face of the wall, at both ends. */
  from: Vec2
  to: Vec2
  /** Half of the clear width where it is narrowest. */
  half: number
}
export const passages = {
  /** From the Chimney into Outer Court, under the gate tower. */
  gate: { site: 'w161063724', from: [403.75, -561.05], to: [404.75, -569.55], half: 1.3 },
  /** From Outer Court into the west walk of the cloister. */
  cloister: { site: 'w161063728', from: [416.12, -586.3], to: [425.07, -586.29], half: 0.92 },
  /** From Outer Court to Pump Court, under the link beside the north range. */
  pump: { site: 'w161063728', from: [416.47, -607.18], to: [420.05, -606.9], half: 0.98 },
  /** The old dark entry at the end of the Hall. The map has steps at both of
   * its ends, although the Royal Commission found it walled up in 1959. */
  entry: { site: 'w161063719', from: [446.8, -588.15], to: [447.0, -597.44], half: 0.52 },
  /** From the east walk into Chapel Court. */
  chapel: { site: 'w161063735', from: [457.67, -575.1], to: [448.28, -575.1], half: 1.08 },
  /** From Pump Court into the north side of Chapel Court. */
  north: { site: 'w161063735', from: [458.5, -632.1], to: [449.2, -632.2], half: 1.08 },
  /** Carpenter’s tower, from Chapel Court to the avenue. */
  avenue: { site: 'w161063746', from: [524.25, -602.1], to: [535.1, -601.9], half: 1.46 },
  /** Waterhouse’s tower, from Second Court to the gardens. */
  second: { site: 'w161063754', from: [423.81, -660.4], to: [426, -668.95], half: 0.82 },
} satisfies Record<string, Passage>

/** The inner corner between Carpenter’s north range and its wing, by its place in
 * the outline. A wall with two staircase doors cuts it off, as far along both sides. */
export const cutCorner = { site: 'w161063746', at: 34, cut: 2.7 }
/** Both ends of that wall, from the wing to the range. */
export function cutEnds(ring: Vec2[]): [Vec2, Vec2] {
  const { at, cut } = cutCorner
  return [out(ring[at], ring[at - 1], -cut), out(ring[at], ring[at + 1], -cut)]
}

/** Both ends of the wall with the door of the lodge beside the gate tower. */
export function porchEnds(ring: Vec2[]): [Vec2, Vec2] {
  const { at, left, cut } = porchCorner
  return [out(ring[at - 1], ring[at], -left), out(ring[at], ring[at + 1], -cut)]
}

/** The gate towards the avenue has one leaf shut, as on 26 December 2025. The
 * other end of the passage is always open.
 * https://www.geograph.org.uk/photo/8221935 */
export const shutLeaf = { in: 1.5, thick: 0.16 }

/** The way under the terrace of the Quincentenary Library turns once. */
export const libraryId = 'w13208132'
/** Inner faces of its walls by map X and Z, then the mouths in the two fronts. */
export const coveredWay = { west: 463.85, east: 465.95, south: -517.92, north: -519.97 }
/** Corners of the open way between the library and Library Court. */
export const libraryGap: [Vec2, Vec2, Vec2, Vec2] = [
  [467, -484.2],
  [467, -487.2],
  [473.06, -487.2],
  [473, -484.1],
]

type Ring = Vec2[]
/** The part of a ring to the left of the line from a to b, moved outwards by `by` metres. */
function beside(ring: Ring, a: Vec2, b: Vec2, by: number, side: -1 | 1): Ring {
  const l = Math.hypot(b[0] - a[0], b[1] - a[1]),
    [u, v] = [(b[1] - a[1]) / l, (a[0] - b[0]) / l]
  const over = ([x, z]: Vec2) => side * ((x - a[0]) * u + (z - a[1]) * v) - by
  const result: Ring = []
  ring.forEach((p, i) => {
    const q = ring[(i + 1) % ring.length],
      [s, t] = [over(p), over(q)]
    if (s >= 0) result.push(p)
    if (s >= 0 !== t >= 0) {
      const f = s / (s - t)
      result.push([p[0] + f * (q[0] - p[0]), p[1] + f * (q[1] - p[1])])
    }
  })
  return result
}
const out = (a: Vec2, b: Vec2, by: number): Vec2 => {
  const l = Math.hypot(b[0] - a[0], b[1] - a[1])
  return [a[0] - ((b[0] - a[0]) * by) / l, a[1] - ((b[1] - a[1]) * by) / l]
}
/** Four corners of a strip along the way, between two distances from its first mouth. */
export function strip({ from: a, to: b }: Passage, l: number, r: number, near: number, far: number): Ring {
  const w = Math.hypot(b[0] - a[0], b[1] - a[1]),
    [u, v] = [(b[0] - a[0]) / w, (b[1] - a[1]) / w]
  const at = (s: number, t: number): Vec2 => [a[0] + u * t - v * s, a[1] + v * t + u * s]
  return [at(l, near), at(r, near), at(r, far), at(l, far)]
}
export const span = ({ from, to }: Passage) => Math.hypot(to[0] - from[0], to[1] - from[1])

function floorOf(site: Feature): OpenFloor {
  const ways: Passage[] = Object.values(passages).filter((p) => p.site === site.id)
  const ring = site.points
  let solid: Ring[] = [
    site.id === cutCorner.site
      ? [...ring.slice(0, cutCorner.at), ...cutEnds(ring), ...ring.slice(cutCorner.at + 1)]
      : site.id === passages.gate.site
        ? [...ring.slice(0, porchCorner.at), ...porchEnds(ring), ...ring.slice(porchCorner.at + 1)]
        : ring,
  ]
  // Each way divides the piece that it runs through.
  for (const { from, to, half } of ways)
    solid = solid.flatMap((ring) =>
      ([-1, 1] as const).map((side) => beside(ring, from, to, half, side)).filter((r) => r.length > 2)
    )
  if (site.id === passages.avenue.site) {
    // Seen from the avenue the leaf on the right is shut.
    const w = span(passages.avenue),
      { half } = passages.avenue
    solid.push(strip(passages.avenue, -half - 0.05, 0, w - shutLeaf.in - shutLeaf.thick, w - shutLeaf.in))
  }
  return {
    solid,
    ceilings: ways.map((p) => strip(p, -p.half, p.half, 0.1, span(p) - 0.1)),
    walks: ways.map((p) => {
      const line = [out(p.from, p.to, 1.4), out(p.to, p.from, 1.4)]
      if (p.site !== passages.avenue.site) return line
      const [a, b] = strip(p, 0, p.half / 2, -1.4, span(p) + 1.4).slice(1, 3)
      return [p.from, a, b].slice(1)
    }),
  }
}

function libraryFloor({ points: p }: Feature): OpenFloor {
  const { west, east, south, north } = coveredWay,
    [, , outer] = libraryGap
  const x = (z: number) => p[10][0] + ((p[11][0] - p[10][0]) * (z - p[10][1])) / (p[11][1] - p[10][1])
  const middle = (south + north) / 2,
    turn: Vec2 = [(west + east) / 2, middle]
  // The glazed screen of the porch stands back in the court front.
  const front = frameAt(p[10], Math.atan2(p[10][1] - p[11][1], p[11][0] - p[10][0])),
    { x: door, w, deep } = libraryPorch,
    [l, r] = [door - w / 2, door + w / 2]
  const porch = [front(l, 0), front(l, -deep), front(r, -deep), front(r, 0)]
  return {
    solid: [
      [...p.slice(0, 9), libraryGap[1], outer, ...porch, [x(south), south], [456.05, south], ...p.slice(13)],
      [[west, south], [west, -521.12], p[12], [456.05, south]],
      [[x(north), north], p[11], [east, -521.08], [east, north]],
    ],
    ceilings: [
      [
        [west, south],
        [x(south), south],
        [x(north), north],
        [west, north],
      ],
      [
        [west, north],
        [east, north],
        [east, -521.08],
        [west, -521.12],
      ],
    ],
    walks: [
      [[x(middle) + 1.4, middle], turn, [turn[0], -522.5]],
      [
        [474.4, -485.75],
        [465.6, -485.35],
      ],
    ],
  }
}

/** Buildings with a way through them. */
export const jesusOpen = new Set([...Object.values(passages).map((p) => p.site), libraryId])
/** Solid parts of the ground floor, ceilings and ways through, for `openGround`. */
export const jesusFloor = (site: Feature) => (site.id === libraryId ? libraryFloor(site) : floorOf(site))
