import type { Feature, Vec2 } from '../../geo'
import { foundationLevel, wallFooting } from '../foundations'
import type { Kit } from '../kit'
import { length, yawOf } from '../streetPlan'
import { walkHeight } from '../walkHeight'

export type Threshold = (x: number) => number
export type RoofPoint = [number, number, number]

// All five outlines run left to right when seen from outdoors. Keep the
// grade at a doorway independent of the slope under the rest of its wall.
export function hawthornWall(
  k: Kit,
  site: Feature,
  a: Vec2,
  b: Vec2,
  h: number,
  finish: string,
  detail: (width: number, grade: Threshold) => void
) {
  const x = (a[0] + b[0]) / 2,
    z = (a[1] + b[1]) / 2
  const w = length(a, b),
    yaw = yawOf(a, b)
  const level = foundationLevel(site)
  const bottom = k.scope === 'building' ? -0.12 : wallFooting(a, b, level, -0.12)
  k.at(x, 0, z, yaw, () => {
    k.box(0, (bottom + h) / 2, -0.106, w + 0.024, h - bottom, 0.212, finish)
    detail(w, (u) =>
      k.scope === 'building'
        ? 0
        : walkHeight(
            x + u * Math.cos(yaw) + 0.32 * Math.sin(yaw),
            z - u * Math.sin(yaw) + 0.32 * Math.cos(yaw)
          ) - level
    )
  })
}

export function along(a: Vec2, b: Vec2, t = 0.5): Vec2 {
  return [a[0] + t * (b[0] - a[0]), a[1] + t * (b[1] - a[1])]
}
export function atHeight(p: Vec2, h: number): RoofPoint {
  return [p[0], h, p[1]]
}

// One pitched face, hip or gable. Keep courses level on every leg of
// the court and measure across each slope from its own eaves.
export function pitch(k: Kit, a: Vec2, b: Vec2, h: number, finish: string, left: RoofPoint, right?: RoofPoint) {
  const w = length(a, b)
  function uv(p: RoofPoint): Vec2 {
    const x = p[0] - a[0],
      z = p[2] - a[1]
    const u = (x * (b[0] - a[0]) + z * (b[1] - a[1])) / w
    const v = (z * (b[0] - a[0]) - x * (b[1] - a[1])) / w
    return [u, Math.hypot(v, p[1] - h)]
  }
  const start = atHeight(a, h),
    end = atHeight(b, h)
  k.tri(start, end, right ?? left, finish, [[0, 0], [w, 0], uv(right ?? left)])
  if (right) k.tri(start, right, left, finish, [[0, 0], uv(right), uv(left)])
}

// Eaves along AB and CD. The verge follows both skew end walls.
export function gables(
  k: Kit,
  a: Vec2,
  b: Vec2,
  c: Vec2,
  d: Vec2,
  h: number,
  crest: number,
  wall: string,
  roof: string
) {
  const l = atHeight(along(a, d), crest),
    r = atHeight(along(b, c), crest)
  pitch(k, a, b, h, roof, l, r)
  pitch(k, c, d, h, roof, r, l)
  pitch(k, b, c, h, wall, r)
  pitch(k, d, a, h, wall, l)
  k.rod(...l, ...r, 0.094, roof, 5)
  for (const [p, ridge] of [
    [a, l],
    [b, r],
    [c, r],
    [d, l],
  ] as const)
    k.rod(...atHeight(p, h), ...ridge, 0.082, 'metal:#595450', 4)
}

export function outerDoor(k: Kit, x: number, ground: number, paint: string, pair = false) {
  const n = pair ? 2 : 1,
    w = n * 0.94
  k.at(x, ground, 0, 0, () => {
    k.box(0, 1.113, 0.031, w + 0.21, 2.226, 0.086, '#3f3935')
    k.box(0, 0.01, 0.107, w + 0.28, 0.14, 0.263, 'stone:#b8b2a6')
    for (let i = 0; i < n; i++) {
      const cx = 0.94 * (i - (n - 1) / 2),
        s = i === 0 ? 1 : -1
      k.box(cx, 1.12, 0.085, 0.93, 2.09, 0.064, paint)
      k.box(cx, 1.29, 0.121, 0.72, 1.52, 0.024, 'glass:#354754')
      k.box(cx, 0.98, 0.14, 0.77, 0.089, 0.042, paint)
      k.box(cx + s * 0.37, 1.025, 0.175, 0.041, 0.49, 0.117, 'metal:#c8cac8')
      k.box(cx, 0.218, 0.123, 0.815, 0.204, 0.032, 'metal:#92908b')
    }
    for (const s of [-1, 1]) k.box(s * (w / 2 + 0.068), 1.12, 0.119, 0.082, 2.22, 0.116, paint)
  })
}
