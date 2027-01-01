import type { Kit } from '../kit'
import { curtains, glass, pierced, plane, quad } from './clareHallParts'
import type { Point } from './homeFinish'
import { hole, type Hole } from './wychfieldParts'

// The replacements at 89 and 95 have flat dormers and deep, dark cheeks.
// Work in metres along the eaves with the roof rising away in -Z.
type Course = [left: number, right: number, d: number, y: number]
type Dormer = [x: number, wide: number, setback: number, top: number, lights: number]
export const ivory = '#f3ede1',
  iron = 'metal:#2c292b',
  graphite = '#49515a'

/** Slope from the eaves to a ridge. Each opening stops at the plane
 * where its flat lid meets the tiles, leaving two triangular cheeks. */
export function slopeWithDormers(
  k: Kit,
  [l, r, d, y]: Course,
  [a, b, D, Y]: Course,
  cover: string,
  lights: Dormer[],
  frame = ivory,
  obscure = false
) {
  const gradient = (Y - y) / (D - d)
  let start = l,
    back = a
  const slope = (end: number, far: number) => {
    plane(
      k,
      [
        [start, d, y],
        [end, d, y],
        [far, D, Y],
        [back, D, Y],
      ],
      cover
    )
  }
  for (const [x, w, z, top, n] of lights) {
    const left = x - w / 2,
      right = x + w / 2,
      foot = y + (z - d) * gradient,
      join = d + (top - y) / gradient
    slope(left, left)
    plane(
      k,
      [
        [left, d, y],
        [right, d, y],
        [right, z, foot],
        [left, z, foot],
      ],
      cover
    )
    plane(
      k,
      [
        [left, join, top],
        [right, join, top],
        [right, D, Y],
        [left, D, Y],
      ],
      cover
    )
    const cheek = 'zinc:#48454a'
    const points = (u: number): [Point, Point, Point] => [
      [u, foot, -z],
      [u, top, -z],
      [u, top, -join],
    ]
    k.tri(...points(left), cheek)
    const [p, q, s] = points(right)
    k.tri(s, q, p, cheek)
    k.box(x, top + 0.044, -(z + join) / 2 + 0.05, w + 0.15, 0.102, join - z + 0.21, iron)
    k.at(0, 0, -z, 0, () => {
      const h = hole(x, w - 0.27, foot + 0.105, top - foot - 0.227)
      pierced(k, [left, right], [foot, top], [h], frame, 0.082)
      glass(k, h, -0.08, { frame, lights: n, bars: [0.5], bar: 0.057, tint: 'plateGlass:#9db2c3' })
      quad(k, h.l, h.r, h.y, h.Y, -0.26, obscure ? '#b2b9b6' : '#414044')
      k.box(x, foot + 0.032, 0.025, w + 0.056, 0.076, 0.185, frame)
      if (frame === ivory)
        for (let i = 0; i < n; i++) {
          const u = h.l + ((h.r - h.l) * (i + 0.5)) / n
          k.box(u, (h.y + h.Y) / 2, -0.025, 0.023, h.Y - h.y, 0.024, frame)
        }
    })
    start = back = right
  }
  slope(r, b)
}

/** Casements at the Lake House, with pale curtains behind the frames. */
export function casement(k: Kit, h: Hole, n: number, seed: number, frame = graphite) {
  const depth = h.deep ?? 0.14
  glass(k, h, -depth, { frame, lights: n, bars: [0.56], bar: 0.062, tint: 'plateGlass:#93a8b5' })
  curtains(k, h, [0.48, 0.94, 0.35, 0.19, 0.65][seed % 5], ['#b8b7ad', '#8d8a85'])
  quad(k, h.l, h.r, h.y, h.Y, -0.31, ['#292b2a', '#36363a', '#222326'][seed % 3])
  k.box((h.l + h.r) / 2, h.y - 0.039, 0.005, h.r - h.l + 0.135, 0.078, 0.34, 'stone:#988774')
}

/** Sash with a meeting rail and finer glazing bars on either side. */
export function sash(k: Kit, h: Hole, seed: number, clear = false) {
  const x = (h.l + h.r) / 2,
    wide = h.r - h.l,
    tall = h.Y - h.y
  glass(k, h, -0.14, { frame: ivory, lights: 1, bars: [0.5], bar: 0.073, tint: 'plateGlass:#b6c5c7' })
  for (const t of [-1, 1]) {
    k.box(x + (t * wide) / 6, h.y + tall / 2, -0.088, 0.027, tall - 0.089, 0.03, ivory)
    k.box(x, h.y + tall * (0.5 + t * 0.25), -0.088, wide - 0.072, 0.028, 0.03, ivory)
  }
  // Short slats, in groups, on the shaded sides of the front sashes.
  const fraction = clear ? 0.13 : [0.31, 0.74, 0.58, 0.17, 0.84, 0.36][seed % 6]
  for (let j = 0; j < (fraction * tall) / 0.065; j++) {
    const y = h.Y - 0.05 - j * 0.065
    quad(k, h.l, h.r, y - 0.045, y, -0.19, j % 2 ? '#938e84' : '#a9a49a')
  }
  if (!clear) quad(k, h.l, h.r, h.y, h.Y, -0.24, ['#3d403e', '#434344', '#4f5053'][seed % 3])
  k.box(x, h.y - 0.037, -0.01, wide + 0.085, 0.074, 0.325, 'stone:#c9b69c')
}
