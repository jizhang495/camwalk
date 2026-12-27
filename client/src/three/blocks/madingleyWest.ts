import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'

type Point = [number, number, number]

export function along(a: Vec2, b: Vec2, f: number): Vec2 {
  return [a[0] + f * (b[0] - a[0]), a[1] + f * (b[1] - a[1])]
}

export function wallFace(k: Kit, a: Vec2, b: Vec2, h: number, wall: string, decorate: (w: number) => void) {
  const dx = b[0] - a[0],
    dz = b[1] - a[1],
    w = Math.hypot(dx, dz)
  k.at((a[0] + b[0]) / 2, 0, (a[1] + b[1]) / 2, Math.atan2(-dz, dx), () => {
    // All five sites have less than 24 cm of relief below their datum.
    k.box(0, (h - 0.28) / 2, -0.102, w + 0.025, h + 0.28, 0.204, wall)
    decorate(w)
  })
}

// Coordinates run from the low gutter up the slope, including on the skew yard range.
export function roofSlope(
  k: Kit,
  a: Vec2,
  b: Vec2,
  c: Vec2,
  d: Vec2,
  eave: number,
  peak: number,
  tiles: string
) {
  const base = ([x, z]: Vec2): Point => [x, eave, z]
  const top = ([x, z]: Vec2): Point => [x, peak, z]
  const w = Math.hypot(b[0] - a[0], b[1] - a[1])
  const rise = peak - eave
  const left = Math.hypot(d[0] - a[0], d[1] - a[1], rise)
  const right = Math.hypot(c[0] - b[0], c[1] - b[1], rise)
  k.tri(base(a), base(b), top(c), tiles, [
    [0, 0],
    [w, 0],
    [w, right],
  ])
  k.tri(base(a), top(c), top(d), tiles, [
    [0, 0],
    [w, right],
    [0, left],
  ])
}

// First edge runs left to right when looking at the principal eave.
export function gabledRange(
  k: Kit,
  corners: Vec2[],
  h: number,
  rise: number,
  wall: string,
  tiles: string,
  decorate: (edge: number, w: number) => void
) {
  const [a, b, c, d] = corners,
    l = along(a, d, 0.5),
    r = along(b, c, 0.5),
    peak = h + rise
  roofSlope(k, a, b, r, l, h, peak, tiles)
  roofSlope(k, c, d, l, r, h, peak, tiles)
  k.rod(l[0], peak, l[1], r[0], peak, r[1], 0.074, tiles, 6)
  corners.forEach((start, i) =>
    wallFace(k, start, corners[(i + 1) % 4], h, wall, (w) => {
      if (i % 2) {
        k.tri([-w / 2, h, 0], [w / 2, h, 0], [0, peak, 0], wall, [
          [0, h],
          [w, h],
          [w / 2, peak],
        ])
        for (const s of [-1, 1]) {
          k.box(
            (s * w) / 4,
            h + rise / 2,
            0.035,
            Math.hypot(w / 2, rise) + 0.17,
            0.132,
            0.16,
            'matte:#67544a',
            0,
            0,
            -s * Math.atan2(rise, w / 2)
          )
        }
      } else {
        k.box(0, h - 0.075, 0.048, w + 0.125, 0.152, 0.2, 'matte:#57473f')
        k.box(0, h - 0.091, 0.181, w + 0.26, 0.108, 0.118, 'metal:#3b3937')
      }
      decorate(i, w)
    })
  )
}

export function rainpipe(k: Kit, x: number, base: number, top: number) {
  k.cyl(x, (base + top) / 2, 0.106, 0.047, 0.047, top - base, 'metal:#484649', 7)
  for (const y of [base + 0.41, top - 0.38]) k.box(x, y, 0.073, 0.136, 0.074, 0.159, 'enamel:#484445')
}
