import { sheet, type Point } from '../blocks/botolphMasonry'
import type { Kit } from '../kit'
import { outline } from './jesusLaneHouses'
import { slope } from './wesleyCourt'

/** A coped gable that stands above its roof. `top` lists [distance, height]
 * points as for `outline`. The inner face shows from behind and from above. */
export function copedGable(
  k: Kit,
  w: number,
  base: number,
  top: [number, number][],
  tint: string,
  coping: string,
  inner = base
) {
  outline(k, w, base, top, tint, coping)
  const z = -0.22
  for (let i = 1; i < top.length; i++) {
    const [a, h] = top[i - 1],
      [b, H] = top[i]
    if (b - a > 0.001 && Math.max(h, H) > inner)
      sheet(
        k,
        [b - w / 2, inner, z],
        [a - w / 2, inner, z],
        [a - w / 2, Math.max(h, inner), z],
        [b - w / 2, Math.max(H, inner), z],
        tint
      )
  }
}

/** A flat lead roof of four corners. Rolls run from its first edge to the opposite one. */
export function leads(k: Kit, tint: string, corners: Point[], pitch = 0.75) {
  slope(k, tint, ...corners)
  const [a, b, c, d] = corners
  const between = (p: Point, q: Point, t: number): Point => [
    p[0] + (q[0] - p[0]) * t,
    p[1] + (q[1] - p[1]) * t + 0.012,
    p[2] + (q[2] - p[2]) * t,
  ]
  const n = Math.max(2, Math.round(Math.hypot(b[0] - a[0], b[2] - a[2]) / pitch))
  for (let i = 1; i < n; i++) k.rod(...between(a, b, i / n), ...between(d, c, i / n), 0.028, tint, 5)
}
