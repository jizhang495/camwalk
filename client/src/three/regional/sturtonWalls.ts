import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { coat, face, sheet, type Point } from './homeFinish'

// Garden walls with stepped tops and the scalloped heads of Sturton Street. The
// photographs named in the street files show both. X runs along the front of a
// home and Z out over the pavement, from the height of the street.

/** Wall along X from 0 whose top steps up and down, two bricks at a time. */
export function steppedWall(k: Kit, long: number, high: number, brick: string, pale?: string) {
  const { tint } = coat(brick),
    step = 0.07,
    thick = 0.255,
    top = high - step
  k.box(long / 2, (top - 0.25) / 2, 0, long, top + 0.25, thick, tint)
  // One course of paler bricks below the steps.
  if (pale) k.box(long / 2, top - 0.19, 0, long - 0.3, 0.15, thick + 0.012, coat(pale).tint)
  const n = Math.max(1, Math.round(long / 0.31)),
    each = long / n
  for (let i = 0; i < n; i++) k.box((i + 0.5) * each, high - step / 2, 0, each * 0.54, step, thick, tint)
}
/** Square brick pier with a flat top. */
export function pier(k: Kit, x: number, z: number, high: number, wide: number, brick: string, cap: string) {
  k.box(x, (high - 0.25) / 2, z, wide, high + 0.25, wide, coat(brick).tint)
  k.box(x, high + 0.025, z, wide + 0.03, 0.05, wide + 0.03, coat(cap).tint)
}

const lobe = 0.058
/** Two shallow curves under the head of an opening, with a point between them. */
export function scallops(k: Kit, [l, r]: Vec2, foot: number, paint: string) {
  const white = coat(paint),
    m = (l + r) / 2,
    z = 0.013
  sheet(k, l - 0.02, r + 0.02, foot - 0.012, foot + 0.02, z, white.tint)
  for (const [a, b] of [
    [l, m],
    [m, r],
  ]) {
    const n = 7
    // The curve hangs lowest at the middle of each half.
    const at = (i: number): Point => [
      a + ((b - a) * i) / n,
      foot - 0.012 - lobe * Math.pow(Math.sin((Math.PI * i) / n), 0.7),
      z,
    ]
    for (let i = 0; i < n; i++) {
      const [p, q] = [at(i), at(i + 1)]
      const ring: Point[] = [p, q, [q[0], foot, z], [p[0], foot, z]]
      face(
        k,
        ring,
        white,
        ring.map(([x, y]): Vec2 => [x, y])
      )
    }
  }
}
