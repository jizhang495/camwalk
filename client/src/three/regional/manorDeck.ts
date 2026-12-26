import type { Vec2 } from '../../geo'
import { terrainHeight } from '@camwalk/shared'
import { yawOf } from '../streetPlan'
import type { Kit } from '../kit'
import { manorBrick } from './manorPlaceNorth'
import { sheet } from './magdaleneCourt'
import { foliage, leafyShrub } from '../plants'
import {
  bed,
  edges,
  flight,
  flights,
  guards,
  onWalk,
  railHigh,
  ramp,
  stairs,
  walkTop,
  walkway,
} from './manorDeckPlan'

// The raised brick walk of Manor Place with its flights, ramp and planting. See
// the plan for the evidence. Brick paving, steel rails and plants are an
// estimate, because no photograph shows the walk from close by.
const paving = 'herringbone:#cdb79a',
  brick = manorBrick,
  coping = 'stock:#c9b393',
  tread = 'stock:#e6d3b4',
  steel = 'metal:#4b5357'
const leaves = ['#56713d', '#6b8347', '#4c6639']

/** Paint in metres along and in front of the flats, with y = 0 on the walk. */
export function raisedWalk(k: Kit, level: number) {
  const [a, b] = [onWalk(0, 0), onWalk(80, 0)]
  // Paving runs in to the foot of each stair.
  for (const frame of stairs) {
    const [o, p] = [frame(0, 0), frame(1, 0)]
    k.at(o[0], walkTop - level, o[1], yawOf(o, p), () =>
      sheet(k, [-1, 0.003, 0], [1, 0.003, 0], [1, 0.003, -1.95], [-1, 0.003, -1.95], paving, [
        [0, 0],
        [2, 0],
        [2, 1.95],
        [0, 1.95],
      ])
    )
  }
  k.at(a[0], walkTop - level, a[1], yawOf(a, b), () => {
    const low = (u: number, v: number) => terrainHeight(...onWalk(u, v)) - walkTop - 0.15
    const { from, to, inner, outer } = walkway
    const flat = (l: number, r: number, n: number, f: number, y = 0.005) =>
      sheet(k, [l, y, f], [r, y, f], [r, y, n], [l, y, n], paving, [
        [l, f],
        [r, f],
        [r, n],
        [l, n],
      ])
    const face = (l: number, r: number, v: number, high = 0) =>
      sheet(k, [l, low(l, v), v], [r, low(r, v), v], [r, high, v], [l, high, v], brick, [
        [l, low(l, v)],
        [r, low(r, v)],
        [r, high],
        [l, high],
      ])
    const cross = (u: number, n: number, f: number) =>
      sheet(k, [u, low(u, n), n], [u, low(u, f), f], [u, 0, f], [u, 0, n], brick, [
        [n, low(u, n)],
        [f, low(u, f)],
        [f, 0],
        [n, 0],
      ])
    for (let u = from; u < to - 0.01; u += 14) flat(u, Math.min(u + 14, to), 0, inner)
    for (const { from: l, to: r, v } of edges) {
      if (v === outer) {
        flat(l, r, inner, outer)
        for (const u of [l, r]) if (u < to) cross(u, inner, outer)
      }
      const parts = Math.max(1, Math.round((r - l) / 8))
      for (let i = 0; i < parts; i++) {
        const [p, q] = [l + ((r - l) * i) / parts, l + ((r - l) * (i + 1)) / parts]
        face(p, q, v)
        k.box((p + q) / 2, 0.035, v - 0.08, q - p, 0.09, 0.26, coping)
      }
    }
    cross(from, 0, inner)
    k.box(from + 0.08, 0.035, inner / 2, 0.26, 0.09, inner, coping)
    rail(k, [from + 0.08, 0.08, 0.1], [from + 0.08, 0.08, inner - 0.08])
    for (const [p, q] of guards) {
      // The shrubs take the place of the rail beside the bed.
      const cuts = p[0] < bed.from && q[0] > bed.to ? [p, [bed.from, p[1]], [bed.to, q[1]], q] : [p, q]
      for (let i = 0; i < cuts.length; i += 2)
        rail(k, [cuts[i][0], 0.08, cuts[i][1]], [cuts[i + 1][0], 0.08, cuts[i + 1][1]])
    }

    const { half, treads, run } = flight
    for (const u of flights) {
      const end = inner + treads * run,
        foot = low(u, end) + 0.16,
        rise = -foot / treads
      for (let i = 0; i < treads; i++) {
        // The top tread is level with the walk.
        const y = i ? -rise * i : -0.004
        k.box(u, (y + foot - 0.15) / 2, inner + (i + 0.5) * run, 2 * half, y - foot + 0.15, run, tread)
        k.box(u, y - 0.02, inner + (i + 1) * run - 0.02, 2 * half + 0.004, 0.05, 0.06, coping)
      }
      for (const s of [-1, 1]) {
        const x = u + s * (half + 0.05)
        // Brick cheek beside the treads.
        k.tri([x, 0.09, inner], [x, foot - 0.1, inner], [x, foot - 0.1, end + 0.1], brick, [
          [inner, 0.09],
          [inner, foot],
          [end, foot],
        ])
        rail(k, [x, 0.02, inner], [x, foot + 0.04, end])
      }
    }

    // Ramp along the west end wall.
    const { long } = ramp,
      foot = low((ramp.from + ramp.to) / 2, -long) + 0.165
    sheet(
      k,
      [ramp.from, 0.005, 0],
      [ramp.to, 0.005, 0],
      [ramp.to, foot, -long],
      [ramp.from, foot, -long],
      paving,
      [
        [0, 0],
        [1.6, 0],
        [1.6, long],
        [0, long],
      ]
    )
    const n = 6
    for (let i = 0; i < n; i++) {
      const [p, q] = [(-long * i) / n, (-long * (i + 1)) / n],
        [y, v] = [(foot * i) / n, (foot * (i + 1)) / n]
      sheet(
        k,
        [ramp.from, low(ramp.from, p), p],
        [ramp.from, low(ramp.from, q), q],
        [ramp.from, v + 0.08, q],
        [ramp.from, y + 0.08, p],
        brick,
        [
          [p, low(ramp.from, p)],
          [q, low(ramp.from, q)],
          [q, v + 0.08],
          [p, y + 0.08],
        ]
      )
    }
    const tilt = Math.atan2(foot, long)
    k.box(ramp.from + 0.08, foot / 2 + 0.06, -long / 2, 0.2, 0.08, Math.hypot(long, foot), coping, -tilt)
    rail(k, [ramp.from + 0.08, 0.08, -0.1], [ramp.from + 0.08, foot + 0.08, -long + 0.1])

    // Bed of loose shrubs.
    const { from: l, to: r, out, high } = bed
    for (let i = 0; i < 3; i++) face(l + ((r - l) * i) / 3, l + ((r - l) * (i + 1)) / 3, out, 0.05)
    for (const u of [l, r]) {
      cross(u, outer, out)
      k.box(u, 0.055, (outer + out) / 2, 0.24, 0.09, out - outer, coping)
    }
    k.box((l + r) / 2, 0.06, out - 0.11, r - l, 0.09, 0.24, coping)
    sheet(k, [l, 0.03, out], [r, 0.03, out], [r, 0.03, outer], [l, 0.03, outer], 'matte:#5b4c3b')
    const count = Math.round((r - l) / 1.05)
    for (let i = 0; i < count; i++) {
      const s = ((i * 37) % 17) / 17
      leafyShrub(
        k,
        [l + 0.6 + i * 1.05, 0.02, (outer + out) / 2 + 0.24 * (s - 0.5)],
        1.15 + 0.3 * s,
        high * (0.7 + 0.45 * (((i * 11) % 7) / 7)),
        foliage(leaves[i % 3]),
        { seed: i, cards: 60 }
      )
    }
  })
}

type P = [number, number, number]
/** Steel hand rail with one lower bar and slim posts. */
function rail(k: Kit, [x, y, z]: P, [u, v, w]: P) {
  const run = Math.hypot(u - x, w - z),
    n = Math.max(1, Math.round(run / 1.6))
  for (const h of [railHigh - 0.05, 0.5]) k.rod(x, y + h, z, u, v + h, w, 0.022, steel, 6)
  for (let i = 0; i <= n; i++) {
    const t = i / n
    k.box(x + (u - x) * t, y + (v - y) * t + railHigh / 2 - 0.05, z + (w - z) * t, 0.04, railHigh, 0.04, steel)
  }
}
