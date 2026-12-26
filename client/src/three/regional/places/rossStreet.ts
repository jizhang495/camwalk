import type { Vec2 } from '../../../geo'
import { region } from '../../../geo/region'
import { terrain, type Kit } from '../../kit'
import { length, yawOf } from '../../streetPlan'
import { homePlans, toWorld } from '../homePlan'
import { kerbside, type Kerbside } from '../kerbside'
import { streetParking } from '../parking'
import type { Place } from '../placePainters'
import { roadSection } from '../roadSection'
import { strip } from '../ruralParts'
import { bays, east, end, gates, kerbAt, lines, on, west, type Edge } from './plans/rossStreet'

// The surface of Ross Street north of St Philip's Road. Photographs:
// - tarmac pavements, cars half on them inside broken white marks and double yellow
//   lines before 113: https://www.geograph.org.uk/photo/7667480 (December 2023) and
//   https://www.geograph.org.uk/photo/5231450 (December 2016)
// - yellow lines at the mouth of Bill Briggs Court:
//   https://www.geograph.org.uk/photo/8092207 (18 June 2025)
// Estimated: the exact ends of bays and lines, and the boards between the terraces.
const way = 'w143755560'
const yellow = 'marking:#cbb057',
  pale = 'marking:#d3d1c8'

/** Place along the street and beside it of a point on the map. */
function station([x, z]: Vec2) {
  let best: { s: number; r: number } | undefined
  let start = 0
  const { points } = region.roads.find((f) => f.id === way)!
  points.slice(1).forEach(([u, v], i) => {
    const [a, b] = points[i],
      d = Math.hypot(u - a, v - b),
      [dx, dz] = [(u - a) / d, (v - b) / d]
    const t = Math.max(0, Math.min(d, (x - a) * dx + (z - b) * dz)),
      [ox, oz] = [x - a - dx * t, z - b - dz * t],
      r = Math.hypot(ox, oz) * Math.sign(dx * oz - dz * ox)
    if (!best || Math.abs(r) < Math.abs(best.r)) best = { s: start + t, r }
    start += d
  })
  return best
}
/** Dropped kerbs in front of the drives of the council houses, read from the gates of their gardens. */
let dropped: Record<'west' | 'east', Vec2[]> | undefined
function drives() {
  if (dropped) return dropped
  dropped = { west: [], east: [] }
  for (const p of homePlans.near({ west: 2130, east: 2290, north: 210, south: 400 })) {
    if (p.way.id !== way) continue
    const front = p.garden?.path?.[0][1]
    if (front === undefined) continue
    for (const [a, b] of p.garden!.gates) {
      if (b - a < 1.9) continue
      const [q, r] = [a, b].map((u) => station(toWorld(p.frame, [u, front])))
      if (!q || !r) continue
      dropped[q.r > 0 ? 'east' : 'west'].push([Math.min(q.s, r.s), Math.max(q.s, r.s)])
    }
  }
  return dropped
}
const side = (edge: Edge, drives: Vec2[], mouths: Vec2[] = []): Kerbside => ({
  line: edge.map(([s, kerb, back]) => [s, kerb, kerb, back]),
  open: [[0, 5], ...mouths, [end - 6, end]],
  drives,
})

/** Strips along one side, `inset` metres into the road from the kerb. */
function along(
  k: Kit,
  which: -1 | 1,
  from: number,
  to: number,
  inset: number,
  wide: number,
  finish: string,
  y = -0.003
) {
  const edge = which > 0 ? east : west
  const section = roadSection(region.roads.find((road) => road.id === way)!, 0)
  const cuts = [from, ...edge.map((p) => p[0]).filter((s) => s > from && s < to), to]
  cuts.slice(1).forEach((q, j) => {
    const p = cuts[j]
    const at = (out: number): Vec2 => [which * (kerbAt(edge, p) - out), which * (kerbAt(edge, q) - out)]
    strip(k, section, at(inset - wide / 2), at(inset + wide / 2), finish, y, p / section.d, q / section.d)
  })
}
/** Height of the pavement over the ground, as in kerbside.ts. */
const pavement = (r: number) => (r < 2.95 ? 0.018 : 0.03 + (0.036 * (r - 2.95)) / 1.48)

/** Upright boards from one map point to another. */
function planks(k: Kit, a: Vec2, b: Vec2, high: number, tints: string[]) {
  const w = length(a, b),
    n = Math.max(2, Math.round(w / 0.15))
  k.at(a[0], 0, a[1], yawOf(a, b), () => {
    for (let i = 0; i < n; i++)
      k.box(
        ((i + 0.5) * w) / n,
        high / 2 - 0.03,
        i % 2 ? 0.012 : 0,
        w / n + 0.01,
        high - (i % 3) * 0.008,
        0.022,
        tints[(i * 5 + (i >> 2)) % tints.length]
      )
  })
}
const boards = [
  ['#6b5a49', '#63533f', '#735f4b'],
  ['#5d4436', '#553d31', '#654b3b'],
]
/** How far the marks of a bay run on over the kerb. */
const onto = 0.4

const place: Place = {
  ribbon(k, f, index, section) {
    kerbside(k, f, index, section, -1, side(west, drives().west, [[70.5, 78]]))
    kerbside(k, f, index, section, 1, side(east, drives().east))
    streetParking(k, f.id, index)
  },
  *paint(k) {
    terrain(k, () => {
      for (const [which, from, to] of lines)
        for (const inset of [0.2, 0.33]) along(k, which, from, to, inset, 0.05, yellow)
      for (const [which, from, to] of bays)
        for (let s = from; s < to - 0.5; s += 2) {
          along(k, which, s, s + 0.95, 2.05 - onto, 0.07, pale)
          const r = kerbAt(which > 0 ? east : west, s) + onto + 0.12
          along(k, which, s + 0.2, s + 0.75, -onto - 0.12, 0.06, pale, pavement(r) + 0.004)
        }
    })
    yield
    terrain(k, () =>
      gates.forEach(([, from, to, high], i) =>
        planks(k, on(...from), on(...to), high, boards[i % boards.length])
      )
    )
  },
}
export default place
