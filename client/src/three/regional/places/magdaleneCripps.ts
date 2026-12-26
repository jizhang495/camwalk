import type { Vec2 } from '../../../geo'
import { absolute, rigid, terrain, type Kit } from '../../kit'
import { yawOf } from '../../roadPlan'
import { bedCorner, court, gallerySide, terraceTop, tiers } from '../magdaleneCrippsPlan'
import type { Place } from '../placePainters'
import { along, shrub } from '../placeParts'
import { masonry, paintYard, rails } from '../yardParts'
import { foliage, leafyShrub } from '../../plants'
import { arch, backLeaves, backPiers, beds, benches, coping, driveLeaves, drivePiers, gardenLeaves, gaultWall, houseRails, lawn, leaves, oldWall, piers, pinkFlags, plants, pondBox, railings, soil, yard } from './plans/magdaleneCripps' // prettier-ignore

// Walls, gates, terrace and planting of Cripps Court. The plan names the photographs and says
// what is an estimate.
const iron = 'enamel:#23282b',
  brick = masonry(gaultWall),
  slab = '#cbbda6',
  treadStone = '#988a7b'
type High = [x: number, y: number, z: number]

/** Level surface at a height above the zero of the map, with sides down to LOW. */
function level(k: Kit, ring: Vec2[], y: number, finish: string, low?: number) {
  const p = ([x, z]: Vec2, h = y): High => [x, h, z]
  const area = ring.reduce((sum, [x, z], i) => {
    const [X, Z] = ring[(i + 1) % ring.length]
    return sum + x * Z - X * z
  }, 0)
  const r = area > 0 ? ring.slice().reverse() : ring
  for (let i = 2; i < r.length; i++) k.tri(p(r[0]), p(r[i - 1]), p(r[i]), finish)
  if (low === undefined) return
  r.forEach((a, i) => {
    const b = r[(i + 1) % r.length]
    k.tri(p(a, low), p(b, low), p(b), brick)
    k.tri(p(a, low), p(b), p(a), brick)
  })
}
/** Pier of brick with a stone cap, under a ball or a low point. */
function pier(k: Kit, { at: [x, z], yaw, w, high, ball }: (typeof piers)[number], tint: string) {
  rigid(k, k.ground(x, z), () =>
    k.at(x, 0, z, yaw, () => {
      k.box(0, high / 2 - 0.15, 0, w, high + 0.3, w, masonry(tint))
      k.box(0, 0.14, 0, w + 0.08, 0.34, w + 0.08, masonry(tint))
      k.box(0, high + 0.06, 0, w + 0.18, 0.12, w + 0.18, slab)
      if (ball) {
        k.box(0, high + 0.16, 0, w + 0.02, 0.1, w + 0.02, slab)
        k.cyl(0, high + 0.27, 0, 0.13, 0.2, 0.14, slab, 14)
        k.ball(0, high + 0.6, 0, 0.3, 0.3, 0.3, slab)
      } else {
        // Four-sided point.
        const r = w / 2 + 0.09,
          y = high + 0.12,
          top: High = [0, y + 0.24, 0]
        const c: High[] = [[-r, y, r], [r, y, r], [r, y, -r], [-r, y, -r]] // prettier-ignore
        c.forEach((a, i) => k.tri(a, c[(i + 1) % 4], top, slab))
      }
    })
  )
}
type Leaf = { from: Vec2; to: Vec2; high: number; shield?: boolean }
/** Iron leaf between a hanging stile and a meeting stile, with a rising head. */
function ironLeaf(k: Kit, { from, to, high, shield }: Leaf) {
  const w = Math.hypot(to[0] - from[0], to[1] - from[1])
  rigid(k, k.ground(...from), () =>
    k.at(from[0], 0, from[1], yawOf(from, to), () => {
      for (const x of [0.03, w - 0.03]) k.box(x, high / 2 + 0.04, 0, 0.045, high, 0.045, iron)
      for (const y of [0.14, 0.95, 1.08, high - 0.15]) k.box(w / 2, y, 0, w, 0.04, 0.03, iron)
      const n = Math.round(w / 0.12)
      for (let i = 1; i < n; i++) k.box((i * w) / n, high / 2 + 0.06, 0, 0.017, high - 0.08, 0.017, iron)
      if (shield) {
        k.box(w / 2, 1.42, 0.02, 0.26, 0.24, 0.03, '#8e2f2c')
        k.box(w / 2, 1.27, 0.02, 0.16, 0.1, 0.03, '#8e2f2c')
      }
    })
  )
}
function boardLeaf(k: Kit, { from, to, high }: Leaf) {
  const w = Math.hypot(to[0] - from[0], to[1] - from[1]),
    wood = 'matte:#8f8068'
  rigid(k, k.ground(...from), () =>
    k.at(from[0], 0, from[1], yawOf(from, to), () => {
      k.box(w / 2, high / 2 + 0.05, 0, w, high - 0.08, 0.035, wood)
      const n = Math.round(w / 0.14)
      for (let i = 1; i < n; i++)
        k.box((i * w) / n, high / 2 + 0.05, 0, 0.012, high - 0.1, 0.042, 'matte:#665b49')
      for (const y of [0.3, high / 2, high - 0.2]) k.box(w / 2, y, 0, w, 0.12, 0.08, wood)
      for (const x of [0.05, w - 0.05]) k.box(x, high / 2 + 0.05, 0, 0.1, high - 0.06, 0.08, wood)
    })
  )
}
function oakBench(k: Kit, w = 1.6) {
  const oak = 'wood:#b08d5c'
  for (const s of [-1, 1]) {
    k.box(s * (w / 2 - 0.05), 0.2, 0.2, 0.07, 0.42, 0.07, oak)
    k.box(s * (w / 2 - 0.05), 0.45, -0.2, 0.07, 0.9, 0.07, oak, -0.08)
    k.box(s * (w / 2 - 0.05), 0.63, 0.02, 0.07, 0.05, 0.5, oak)
  }
  for (let i = 0; i < 4; i++) k.box(0, 0.43, 0.2 - i * 0.12, w, 0.035, 0.1, oak)
  k.box(0, 0.88, -0.23, w, 0.09, 0.05, oak)
  k.box(0, 0.52, -0.2, w, 0.06, 0.04, oak)
  for (let i = 1; i < 14; i++) k.box((i / 14 - 0.5) * w, 0.7, -0.215, 0.045, 0.32, 0.025, oak)
}

export default {
  *paint(k) {
    yield* paintYard(k, yard)
    yield
    // Chesterton Road.
    for (const line of railings) {
      rails(k, line, 2.1, brick, masonry(coping), 0.83)
      yield
    }
    for (const line of houseRails) rails(k, line, 1.45, masonry(oldWall), masonry(coping), 0.4)
    for (const item of piers) pier(k, item, gaultWall)
    for (const item of [...backPiers, ...drivePiers]) pier(k, item, oldWall)
    for (const item of [...leaves, ...driveLeaves, ...gardenLeaves]) ironLeaf(k, item)
    for (const item of backLeaves) boardLeaf(k, item)
    // Pergola of grey oak behind the gate on Magrath Avenue, on two posts inside the piers
    {
      const [a, b] = backPiers.map((p) => p.at),
        wood = 'matte:#7d7264',
        w = Math.hypot(b[0] - a[0], b[1] - a[1])
      rigid(k, Math.max(k.ground(...a), k.ground(...b)), () =>
        k.at((a[0] + b[0]) / 2, 0, (a[1] + b[1]) / 2, yawOf(a, b), () => {
          for (const x of [-1, 1]) for (const z of [0.42, 1.5]) k.box(x * (w / 2 + 0.02), 1.55, z, 0.13, 3.3, 0.13, wood)
          for (const z of [0.42, 1.5]) k.box(0, 3.16, z, w + 0.7, 0.2, 0.07, wood)
          for (let i = 0; i < 9; i++) k.box((i / 8 - 0.5) * (w + 0.3), 3.33, 0.96, 0.06, 0.16, 1.9, wood)
        })
      )
    }
    yield
    // Arch of iron over the garden gate of Wentworth House, whose leaf stands open.
    {
      const { from, to, high } = arch,
        w = Math.hypot(to[0] - from[0], to[1] - from[1]),
        yaw = yawOf(from, to)
      rigid(k, k.ground(...from), () =>
        k.at(from[0], 0, from[1], yaw, () => {
          for (const x of [0, w]) k.box(x, (high - w / 2) / 2, 0, 0.04, high - w / 2 + 0.1, 0.04, iron)
          const N = 10,
            r = w / 2
          for (const R of [r, r - 0.14])
            for (let i = 0; i < N; i++) {
              const [a, b] = [i, i + 1].map((j) => (Math.PI * j) / N)
              k.rod(r - R * Math.cos(a), high - r + R * Math.sin(a), 0, r - R * Math.cos(b), high - r + R * Math.sin(b), 0, 0.012, iron, 5) // prettier-ignore
            }
        })
      )
    }
    yield

    // Terrace, corner bed and pond.
    const g = (u0: number, u1: number, v0: number, v1: number) => [gallerySide(u0, v0), gallerySide(u1, v0), gallerySide(u1, v1), gallerySide(u0, v1)] // prettier-ignore
    const { far, near, rise, tread, count, end, side } = tiers,
      top = terraceTop,
      low = 5.6
    absolute(k, () => {
      level(k, [court(14.7, 0.03), court(35.95, 0.03), gallerySide(far, 0), gallerySide(far, 18.95)], top, pinkFlags, low) // prettier-ignore
      level(k, g(far, 30.35, 0, near), top, pinkFlags, low)
      const [ax, az] = gallerySide(0, 0),
        yaw = yawOf(gallerySide(0, 0), gallerySide(1, 0))
      k.at(ax, 0, az, yaw, () => {
        const block = (u0: number, u1: number, v0: number, v1: number, y: number) => {
          k.box((u0 + u1) / 2, (y - 0.06 + low) / 2, (v0 + v1) / 2, u1 - u0, y - 0.06 - low, v1 - v0, brick)
          k.box((u0 + u1) / 2, y - 0.032, (v0 + v1) / 2, u1 - u0 + 0.07, 0.064, v1 - v0 + 0.07, treadStone)
        }
        // Edge of the terrace, then seven tiers. The lowest run into the ground.
        for (let i = 0; i <= count; i++) {
          const d = i * tread + tread / 2,
            y = top - i * rise - (i ? 0 : 0.004)
          block(far + 0.002, far + d, near + (i ? 0.002 : 0), side, y)
          block(far + d, end, near + 0.002, near + d, y)
          if (!i) continue
          // Half steps with a lamp in the riser, where people climb.
          const half = (u: number, v: number, turn: boolean) => {
            const [w, deep] = turn ? [0.3, 1.15] : [1.15, 0.3]
            k.box(u, y + rise / 2 - 0.09, v, w, 0.17, deep, brick)
            k.box(u, y + rise / 2 - 0.02, v, w + 0.05, 0.045, deep + 0.05, treadStone)
            if (turn) k.box(u + 0.155, y + 0.045, v, 0.012, 0.07, 0.36, '#e9e6d6')
            else k.box(u, y + 0.045, v + 0.155, 0.36, 0.07, 0.012, '#e9e6d6')
          }
          for (const v of [12.6, 7.3]) half(far + d - tread + 0.15, v, true)
          for (const u of [18.7, 21.5]) half(u, near + d - tread + 0.15, false)
        }
        // Walls that end the tiers and close the strip beside the gallery.
        block(end, end + 0.28, near, 6, top + 0.12)
        block(end + 0.28, 30.35, near, near + 0.28, top + 0.85)
        // Corner bed behind its own wall.
        const [u0, u1] = bedCorner.u,
          [v0, v1] = bedCorner.v
        for (const [a, b, c, d] of [[u0, u1, v0, v0 + 0.3], [u0, u1, v1 - 0.3, v1], [u0, u0 + 0.3, v0 + 0.3, v1 - 0.3], [u1 - 0.3, u1, v0 + 0.3, v1 - 0.3]]) block(a, b, c, d, top + 0.42) // prettier-ignore
        k.box((u0 + u1) / 2, top - 0.6, (v0 + v1) / 2, u1 - u0 - 0.5, 1.9, v1 - v0 - 0.5, soil)
      })
      for (const { u, v } of beds) level(k, g(u[0], u[1], v[0], v[1]), top + 0.03, soil, top - 0.02)
      // Grass round the pond.
      for (const [a, b, c, d] of [[17.8, 21.2, 0.9, 8.1], [24.9, 27.8, 0.9, 8.1], [21.2, 24.9, 5.9, 8.1]]) level(k, [court(a, c), court(b, c), court(b, d), court(a, d)], top + 0.02, lawn) // prettier-ignore
      k.at(pondBox.at[0], top, pondBox.at[1], pondBox.yaw, () => {
        const { w, d } = pondBox
        for (const t of [-1, 1]) {
          k.box(0, 0.24, t * (d / 2 - 0.16), w, 0.48, 0.32, brick)
          k.box(0, 0.5, t * (d / 2 - 0.16), w + 0.06, 0.05, 0.38, slab)
          k.box(t * (w / 2 - 0.16), 0.24, 0, 0.32, 0.48, d - 0.64, brick)
          k.box(t * (w / 2 - 0.16), 0.5, 0, 0.38, 0.05, d - 0.7, slab)
        }
        k.box(0, 0.34, 0, w - 0.64, 0.04, d - 0.64, 'glass:#2d3a3c')
      })
      // Two steps up from the climbing path.
      k.at(...raise(court(14.42, 5.1), 0), yawOf(court(0, 0), court(1, 0)), () => {
        k.box(0, (top - 0.14 + low) / 2, 0, 0.56, top - 0.14 - low, 1.7, slab)
      })
      for (const { at, yaw } of benches) k.at(at[0], top, at[1], yaw, () => oakBench(k))
      plants.forEach(({ at: [x, z], size, tint }, i) =>
        leafyShrub(k, [x, top + (i < 4 ? 0.3 : 0), z], 1.2 * size, 0.95 * size, foliage(tint), { seed: i % 6 })
      )
    })
    yield
  },
} satisfies Place

const raise = ([x, z]: Vec2, y: number): High => [x, y, z]
