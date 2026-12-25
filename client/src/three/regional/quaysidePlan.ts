import type { Feature, Vec2 } from '../../geo'
import { region } from '../../geo/region'

// Plan of the 1989 Quayside blocks and of the three ways through the ground
// floors here: Richmond Terrace under the east front, the service way under
// the half-timbered house and the carriage arch of the Pickerel. Nothing in
// this file draws anything, so that navigation can read it.

/** Metres along a wall from A to B, and in behind it. */
export function axes(a: Vec2, b: Vec2) {
  const w = Math.hypot(b[0] - a[0], b[1] - a[1]),
    [u, v] = [(b[0] - a[0]) / w, (b[1] - a[1]) / w]
  return {
    w,
    map: ([s, d]: Vec2): Vec2 => [a[0] + s * u + d * v, a[1] + s * v - d * u],
    local: ([x, z]: Vec2): Vec2 => [(x - a[0]) * u + (z - a[1]) * v, (x - a[0]) * v - (z - a[1]) * u],
  }
}
export type Axes = ReturnType<typeof axes>

export const mainId = 'w500913818',
  eastId = 'w500913666',
  archId = 'w191541524',
  pubId = 'w137992313'
const site = (id: string) => region.buildings.find((b) => b.id === id)

/** Ways through, in metres along the front with the opening and to both sides of it. */
export const ways = {
  [eastId]: { edge: 3, l: 7.05, r: 9.45, clear: 2.95 },
  [archId]: { edge: 8, l: 0.85, r: 6.2, clear: 3.4 },
  [pubId]: { edge: 1, l: 10.45, r: 13.8, clear: 3.35 },
}

type Open = { solid: Vec2[][]; ceilings: Vec2[][]; walks: Vec2[][] }
/** Ground floors with a way through, for navigation. */
export const quaysideOpen = new Map<Feature, Open>()
function open(
  id: keyof typeof ways,
  corners: number,
  solid: (p: Vec2[], at: (s: number, d: number) => Vec2) => Vec2[][],
  depth: number
) {
  const f = site(id)
  // A resurvey of the map leaves the building closed until this plan follows it.
  if (f?.points.length !== corners) return
  const p = f.points,
    { edge, l, r } = ways[id],
    frame = axes(p[edge], p[(edge + 1) % corners]),
    at = (s: number, d: number) => frame.map([s, d]),
    mid = (l + r) / 2
  quaysideOpen.set(f, {
    solid: solid(p, at),
    ceilings: [[at(l, 0), at(r, 0), at(r, depth), at(l, depth)]],
    walks: [[at(mid, -2), at(mid, depth + 1.6)]],
  })
}
open(
  eastId,
  5,
  (p, at) => {
    const { l, r } = ways[eastId]
    return [
      [p[0], at(r, 12.1), at(r, 0), p[4]],
      [at(l, 11.95), p[2], p[3], at(l, 0)],
    ]
  },
  12.05
)
open(
  archId,
  11,
  (p, at) => {
    const { l, r } = ways[archId]
    return [
      [p[7], p[8], at(l, 0), at(l + 0.04, 5.98)],
      [...p.slice(0, 7), at(r, 5.95), at(r, 0), p[9], p[10]],
    ]
  },
  5.95
)
open(
  pubId,
  4,
  (p, at) => {
    const { l, r } = ways[pubId]
    return [
      [p[0], p[1], at(l, 0), at(l, 5.45)],
      [at(r, 0), p[2], p[3], at(r, 5.25)],
    ]
  },
  5.35
)
