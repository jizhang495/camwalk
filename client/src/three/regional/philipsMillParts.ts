import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { panel } from '../wallPanel'
import { coat } from './homeFinish'
import { box4, facade } from './kingstonTerraces'
import { lid, roof, run } from './romseyShopParts'
import { type P3 } from './placeParts'

// Shared by the Mill Road corners at Malta Road and Cyprus Road and the houses behind them. In
// each frame X runs along a front, Y up from the floor and a place D metres behind it is Z = -D.

/** A colour as photographed, on the scan of its material. */
export const as = (finish: string) => coat(finish).tint
export const white = '#ecebe6',
  black = '#26282a',
  lead = 'metal:#74787a'

/** Draw with the loose faces of one finish brighter than its scan. Boxes keep the scan. */
export function lit(k: Kit, tint: string, gain: number, paint: () => void) {
  const plain = k.tri,
    own = Object.hasOwn(k, 'tri')
  k.tri = (a, b, c, colour, uv, shade) =>
    plain.call(k, a, b, c, colour, uv, colour === tint ? [gain, gain, gain] : shade)
  try {
    paint()
  } finally {
    if (own) k.tri = plain
    else delete (k as { tri?: Kit['tri'] }).tri
  }
}

/** A line of places moved outwards, with mitred corners. It runs left to right as seen from outside. */
export function outset(line: Vec2[], by: number): Vec2[] {
  const normal = (i: number): Vec2 => {
    const [a, b] = [line[i], line[i + 1]],
      n = Math.hypot(b[0] - a[0], b[1] - a[1])
    return [(b[1] - a[1]) / n, (a[0] - b[0]) / n]
  }
  return line.map(([u, d], i) => {
    const p = normal(Math.max(0, i - 1)),
      q = normal(Math.min(line.length - 2, i)),
      s = by / (1 + p[0] * q[0] + p[1] * q[1])
    return [u + (p[0] + q[0]) * s, d + (p[1] + q[1]) * s]
  })
}

/** Upright band round a line of places, `out` metres before it. */
export function band(k: Kit, line: Vec2[], [low, high]: Vec2, out: number, finish: string) {
  const p = outset(line, out)
  for (let i = 1; i < p.length; i++)
    run(k, p[i - 1], p[i], (w) => panel(k, w / 2, (low + high) / 2, 0, w, high - low, finish))
}
/** Ledge between two bands: its face, top and underside. */
export function ledge(
  k: Kit,
  line: Vec2[],
  [low, high]: Vec2,
  [back, front]: Vec2,
  finish: string,
  top = finish
) {
  band(k, line, [low, high], front, finish)
  const p = outset(line, back),
    q = outset(line, front)
  for (let i = 1; i < p.length; i++) {
    lid(k, [q[i - 1], q[i], p[i], p[i - 1]], high, top)
    lid(k, [q[i], q[i - 1], p[i - 1], p[i]], low, finish)
  }
}
/** Side of a shed roof or a cheek: any upright face through places [u, d, y]. */
export const cheek = (k: Kit, finish: string, ...points: P3[]) => roof(k, finish, ...points)

/** Corbel under a shop cornice. */
export function corbel(k: Kit, x: number, y: number, paint: string, cap = paint) {
  k.box(x, y - 0.07, 0.17, 0.13, 0.14, 0.24, cap)
  k.box(x, y - 0.22, 0.13, 0.11, 0.18, 0.15, paint)
  k.box(x, y - 0.38, 0.1, 0.09, 0.16, 0.08, paint)
}

/** Two courses of small bricks under the eaves, with a plain course between them. */
export function dentils(k: Kit, w: number, y: number, brick: string, inset = 0.05) {
  k.box(w / 2, y + 0.2, 0.05, w - 0.02, 0.08, 0.1, brick)
  const n = Math.round((w - 2 * inset) / 0.23)
  for (let i = 0; i < n; i++)
    k.box(inset + ((i + 0.5) * (w - 2 * inset)) / n, y + 0.1, 0.035, 0.115, 0.12, 0.07, brick)
}

/** Slats of a vertical blind behind a shop window. */
export function blind(k: Kit, [l, r]: Vec2, [low, high]: Vec2, z: number, tint = '#b4b8b0') {
  const n = Math.max(2, Math.round((r - l) / 0.13))
  for (let i = 0; i < n; i++)
    k.box(l + ((i + 0.5) * (r - l)) / n, (low + high) / 2, z, 0.11, high - low, 0.012, tint, 0, 0.45)
}

/** Case of an air conditioner on brackets. */
export function cooler(k: Kit, x: number, y: number) {
  k.box(x, y, 0.28, 0.86, 0.6, 0.32, '#d9d8d0')
  k.cyl(x - 0.12, y, 0.445, 0.23, 0.23, 0.02, '#8e908c', 14, Math.PI / 2)
  k.box(x + 0.31, y, 0.445, 0.16, 0.46, 0.02, '#c5c4bc')
  for (const s of [-0.3, 0.3]) k.box(x + s, y - 0.34, 0.24, 0.05, 0.05, 0.46, '#a9aaa6')
}

/** Upright wall between two places, from its foot to a slope between two heights. */
export const slopeWall = (
  k: Kit,
  a: Vec2,
  b: Vec2,
  foot: number,
  [left, right]: Vec2,
  finish: string,
  openings: Parameters<typeof facade>[3] = []
) =>
  run(k, a, b, (w) =>
    facade(
      k,
      [
        [0, foot],
        [w, foot],
        [w, right],
        [0, left],
      ],
      finish,
      openings
    )
  )
/** Gabled end wall with its peak `mid` metres from the left. */
export const gable = (
  k: Kit,
  a: Vec2,
  b: Vec2,
  [foot, left, right]: P3,
  [mid, peak]: Vec2,
  finish: string,
  openings: Parameters<typeof facade>[3] = []
) =>
  run(k, a, b, (w) =>
    facade(
      k,
      [
        [0, foot],
        [w, foot],
        [w, right],
        [mid, peak],
        [0, left],
      ],
      finish,
      openings
    )
  )
export { box4 }
