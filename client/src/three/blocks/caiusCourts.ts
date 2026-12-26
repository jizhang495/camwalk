import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { length, yawOf } from '../roadPlan'

type Point = [number, number, number]

export function midpoint(a: Vec2, b: Vec2): Vec2 {
  return [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]
}

// The apse and the change of direction by Senate House Passage follow
// individual map edges, including short ones omitted from facadeRing.
export function onEdge(k: Kit, a: Vec2, b: Vec2, paint: (width: number) => void) {
  const [x, z] = midpoint(a, b)
  k.at(x, 0, z, yawOf(a, b), () => paint(length(a, b)))
}

// Fan and moulding share a spring line. The ring can also stand open,
// as on the eight faces of the Chapel belfry.
export function archedHead(
  k: Kit,
  x: number,
  y: number,
  z: number,
  radius: number,
  rise: number,
  rim: number,
  stone: string,
  infill?: string
) {
  const steps = radius > 0.6 ? 12 : 6
  const point = (i: number, offset: number): Point => {
    const t = (Math.PI * i) / steps
    return [x + (radius + offset) * Math.cos(t), y + (rise + offset) * Math.sin(t), z]
  }
  for (let i = 0; i < steps; i++) {
    const a = point(i, 0),
      b = point(i + 1, 0),
      c = point(i, rim),
      d = point(i + 1, rim)
    if (infill) k.tri([x, y, z], a, b, infill)
    k.tri(a, c, d, stone)
    k.tri(a, d, b, stone)
  }
}

// A slate pitch between two mapped eaves and the corresponding section
// of ridge. Keep the courses parallel to the eaves on each side of a bend.
export function pitch(
  k: Kit,
  a: Vec2,
  b: Vec2,
  left: Vec2,
  right: Vec2,
  h: number,
  ridge: number,
  slate: string
) {
  const span = length(a, b)
  const uv = (p: Vec2): Vec2 => {
    const u = ((b[0] - a[0]) * (p[0] - a[0]) + (b[1] - a[1]) * (p[1] - a[1])) / span
    const v = ((b[1] - a[1]) * (p[0] - a[0]) - (b[0] - a[0]) * (p[1] - a[1])) / span
    return [u, Math.hypot(v, ridge - h)]
  }
  const p: Point = [a[0], h, a[1]],
    q: Point = [b[0], h, b[1]]
  const l: Point = [left[0], ridge, left[1]],
    r: Point = [right[0], ridge, right[1]]
  k.tri(p, q, r, slate, [[0, 0], [span, 0], uv(right)])
  k.tri(p, r, l, slate, [[0, 0], uv(right), uv(left)])
}

export function gable(k: Kit, w: number, h: number, ridge: number, stone: string, cap: string) {
  k.tri([-w / 2, h, 0], [w / 2, h, 0], [0, ridge, 0], stone)
  for (const side of [-1, 1]) {
    k.box(
      (side * w) / 4,
      (h + ridge) / 2,
      0,
      Math.hypot(w / 2, ridge - h) + 0.21,
      0.164,
      0.29,
      cap,
      0,
      0,
      -side * Math.atan2(ridge - h, w / 2)
    )
  }
}

export function hopper(k: Kit, x: number, y: number, base: number) {
  const lead = 'metal:#4c4c50'
  k.cyl(x, (y + base) / 2, 0.169, 0.052, 0.052, y - base, lead, 8)
  k.box(x, y - 0.095, 0.117, 0.25, 0.19, 0.23, lead)
  k.box(x, y, 0.119, 0.31, 0.049, 0.26, lead)
  for (const t of [0.14, 0.53, 0.88]) k.box(x, y * t, 0.119, 0.182, 0.067, 0.23, lead)
}
