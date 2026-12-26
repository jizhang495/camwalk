import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { coat, dim, sheet, type Coat, type Point } from './homeFinish'
import { onEdge, wall, type Opening, type Site } from './gwydirParts'

// Shopfronts, arched heads and flanks for the west end of Norfolk Street, 5 to 17, and the
// house behind it in Caroline Place. X runs along a front from its east end, +Z looks at the street.

export const slates = coat('slate:#5f6266'),
  black = '#26282a',
  lead = 'metal:#6f7479',
  sooty = coat('gault:#877558'),
  grimy = coat('gault:#75654c')

/** Four corners, anticlockwise as seen from the side that shows. */
export function quad(k: Kit, [a, b, c, d]: Point[], tint: string) {
  k.tri(a, b, c, tint)
  k.tri(a, c, d, tint)
}

/** Curved stone head with a keystone. It hides the upper corners of the opening. */
export function keyed(k: Kit, { x, w, top, deep }: Opening, tint: string, rise = 0.17, high = 0.29) {
  const n = 8,
    out = 0.02
  const at = (i: number, up: number, z = out): Point => {
    const t = (2 * i) / n - 1
    return [x + t * (w / 2 + up * 0.5), top - rise * t * t + up * (1 - 0.1 * t * t), z]
  }
  const under = dim(tint, 0.6)
  for (let i = 0; i < n; i++) {
    quad(k, [at(i, 0), at(i + 1, 0), at(i + 1, high), at(i, high)], dim(tint, i % 2 ? 0.98 : 1.02))
    quad(k, [at(i, high), at(i + 1, high), at(i + 1, high, 0), at(i, high, 0)], tint)
    quad(k, [at(i, 0, -deep), at(i + 1, 0, -deep), at(i + 1, 0), at(i, 0)], under)
  }
  for (const i of [0, n]) {
    const foot: Point[] = [at(i, 0), at(i, high), at(i, high, 0), at(i, 0, 0)]
    quad(k, i ? foot : foot.reverse(), dim(tint, 0.9))
  }
  k.box(x, top + high * 0.56, 0.028, 0.17, high + 0.1, 0.056, tint)
}

/** Upright board with a sunk panel, a plinth and a cap. */
export function pilaster(
  k: Kit,
  x: number,
  w: number,
  [low, top]: Vec2,
  paint: string,
  { out = 0.12, foot = 0.62, badge = false, panel = true }: { out?: number; foot?: number; badge?: boolean; panel?: boolean } = {}
) {
  k.box(x, (low + top) / 2, out / 2 - 0.03, w, top - low, out + 0.06, paint)
  k.box(x, low + foot / 2, out / 2 - 0.01, w + 0.07, foot, out + 0.08, paint)
  k.box(x, low + foot + 0.03, out / 2 - 0.01, w + 0.03, 0.06, out + 0.06, dim(paint, 1.05))
  k.box(x, top - 0.05, out / 2, w + 0.09, 0.1, out + 0.12, paint)
  k.box(x, top - 0.16, out / 2 - 0.01, w + 0.05, 0.05, out + 0.07, dim(paint, 0.94))
  if (!panel) return
  const [a, b, y, Y] = [x - w * 0.29, x + w * 0.29, low + foot + 0.2, top - 0.32]
  sheet(k, a, b, y, Y, out + 0.004, dim(paint, 0.72))
  sheet(k, a + 0.022, b - 0.012, y + 0.012, Y - 0.024, out + 0.01, dim(paint, 0.97))
  // Shield at the head of each panel.
  if (badge) k.cyl(x, Y - 0.2, out + 0.008, w * 0.25, w * 0.25, 0.024, dim(paint, 1.02), 12, Math.PI / 2)
}

/** Name board under its cornice and a lead flashing that runs up to the brickwork. */
export function fascia(
  k: Kit,
  [l, r]: Vec2,
  [low, top]: Vec2,
  paint: string,
  { cornice = paint, out = 0.16, crown = 0.12, over = 0.14, flash = 0.16 }: { cornice?: string; out?: number; crown?: number; over?: number; flash?: number } = {}
) {
  const [x, w] = [(l + r) / 2, r - l]
  k.box(x, (low + top) / 2, out / 2 - 0.03, w, top - low, out + 0.06, paint)
  k.box(x, top + crown * 0.3, (out + over * 0.5) / 2 - 0.02, w + 0.04, crown * 0.6, out + over * 0.5 + 0.04, cornice)
  k.box(x, top + crown * 0.8, (out + over) / 2 - 0.02, w + 0.08, crown * 0.4, out + over + 0.04, cornice)
  const [y, z] = [top + crown + 0.004, out + over + 0.03]
  quad(
    k,
    [
      [l - 0.05, y, z],
      [r + 0.05, y, z],
      [r + 0.05, y + flash, 0.012],
      [l - 0.05, y + flash, 0.012],
    ],
    lead
  )
  for (const [u, s] of [
    [l - 0.05, -1],
    [r + 0.05, 1],
  ]) {
    const side: Point[] = [
      [u, y, z],
      [u, y, 0],
      [u, y + flash, 0.012],
    ]
    k.tri(side[0], side[s > 0 ? 1 : 2], side[s > 0 ? 2 : 1], lead)
  }
}

/** Recess of a shop door: both sides, the ceiling and the step. */
export function lobby(
  k: Kit,
  [l, r]: Vec2,
  [low, top]: Vec2,
  deep: number,
  side: string | false,
  { floor = 'stone:#a39b8d', foot = low - 0.3, tiles }: { floor?: string; foot?: number; tiles?: [string, string] } = {}
) {
  if (side) {
    quad(
      k,
      [
        [l, low, 0],
        [l, low, -deep],
        [l, top, -deep],
        [l, top, 0],
      ],
      side
    )
    quad(
      k,
      [
        [r, low, -deep],
        [r, low, 0],
        [r, top, 0],
        [r, top, -deep],
      ],
      side
    )
  }
  quad(
    k,
    [
      [l, top, -deep],
      [r, top, -deep],
      [r, top, 0],
      [l, top, 0],
    ],
    '#b9b3a6'
  )
  k.box((l + r) / 2, (low + foot) / 2, 0.03 - deep / 2, r - l, low - foot, deep + 0.06, floor)
  if (!tiles) return
  const across = Math.max(2, Math.round((r - l) / 0.2)),
    down = Math.max(2, Math.round(deep / 0.2))
  for (let i = 0; i < across; i++)
    for (let j = 0; j < down; j++)
      k.box(
        l + ((i + 0.5) * (r - l)) / across,
        low + 0.004,
        0.05 - ((j + 0.5) * (deep + 0.04)) / down,
        (r - l) / across - 0.004,
        0.01,
        deep / down - 0.004,
        tiles[(i + j) % 2]
      )
}

/** Part of a wall between two stations on it, from `base` up. */
export function strip(
  k: Kit,
  s: Site,
  p: Vec2,
  q: Vec2,
  [from, to]: Vec2,
  work: Parameters<typeof wall>[4],
  paint?: (w: number) => void
) {
  const d = Math.hypot(q[0] - p[0], q[1] - p[1])
  const at = (u: number): Vec2 => [p[0] + ((q[0] - p[0]) * u) / d, p[1] + ((q[1] - p[1]) * u) / d]
  wall(k, s, at(from), at(to), { phase: from, ...work }, paint)
}

/** Course of bricks on end under the eaves, every other one standing out. */
export function cogs(k: Kit, [l, r]: Vec2, y: number, tint: string, step = 0.23) {
  const n = Math.round((r - l) / step)
  for (let i = 0; i < n; i++) k.box(l + ((i + 0.5) * (r - l)) / n, y, 0.045, 0.11, 0.11, 0.09, tint)
  k.box((l + r) / 2, y + 0.085, 0.06, r - l, 0.06, 0.12, tint)
}

/** Pierced clay tiles along a ridge. */
export function crest(k: Kit, a: Point, b: Point, tint = '#8f4a38') {
  const d = Math.hypot(b[0] - a[0], b[2] - a[2]),
    n = Math.round(d / 0.19),
    yaw = Math.atan2(a[2] - b[2], b[0] - a[0])
  k.rod(a[0], a[1], a[2], b[0], b[1], b[2], 0.075, tint, 6)
  k.at(a[0], a[1], a[2], yaw, () => {
    for (let i = 0; i < n; i++) k.box(((i + 0.5) * d) / n, 0.12, 0, 0.1, 0.1, 0.03, tint, 0, 0, Math.PI / 4)
    k.box(d / 2, 0.19, 0, d, 0.025, 0.03, tint)
  })
}

/** Wall of one flank from the front to the back, seen from outside. */
export function flank(
  k: Kit,
  s: Site,
  p: Vec2,
  q: Vec2,
  tops: Vec2[] | number,
  brick: Coat,
  ops: Opening[] = [],
  paint?: (w: number) => void,
  base?: number
) {
  wall(k, s, p, q, { tops, bands: [[99, brick]], ops, base }, paint)
}
export { onEdge }
