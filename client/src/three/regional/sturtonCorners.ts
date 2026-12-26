import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { coat, dim, face, sheet, type Coat, type Point } from './homeFinish'
import { onEdge, type Opening, type Site } from './gwydirParts'
import type { Piece } from './sturtonCornersPlan'

// Parts for the pub, the shops, the villa, the flats and the bakehouse on the
// corners of Sturton Street that the parts of Gwydir Street do not have.

/** Circle through both feet of a flat arch that rises by `rise` over a width of `w`. */
function arch(w: number, rise: number) {
  const radius = (w * w) / 8 / rise + rise / 2
  return { radius, half: Math.asin(w / 2 / radius) }
}
/** Fills the corners over a flat arch at the head of an opening and closes its soffit. */
export function flatArch(k: Kit, { x, w, top, deep }: Opening, rise: number, wall: Coat, n = 8) {
  const { radius, half } = arch(w, rise),
    y = top - radius
  const at = (i: number): Vec2 => {
    const t = -half + (2 * half * i) / n
    return [x + radius * Math.sin(t), y + radius * Math.cos(t)]
  }
  for (let i = 0; i < n; i++) {
    const [a, b] = [at(i), at(i + 1)]
    face(
      k,
      [
        [a[0], a[1], 0],
        [b[0], b[1], 0],
        [b[0], top, 0],
        [a[0], top, 0],
      ],
      wall,
      [a, b, [b[0], top], [a[0], top]]
    )
    face(
      k,
      [
        [b[0], b[1], 0],
        [a[0], a[1], 0],
        [a[0], a[1], -deep],
        [b[0], b[1], -deep],
      ],
      { ...wall, gain: wall.gain * 0.55 },
      [
        [b[0], 0],
        [a[0], 0],
        [a[0], deep],
        [b[0], deep],
      ]
    )
  }
}
/** Stone ring round a flat arch. */
export function archStones(
  k: Kit,
  { x, w, top }: Opening,
  rise: number,
  tint: string,
  wide = 0.22,
  out = 0.03,
  n = 8
) {
  const { radius, half } = arch(w, rise),
    y = top - radius
  const at = (i: number, r: number, z: number): Point => {
    const t = -half + (2 * half * i) / n
    return [x + r * Math.sin(t), y + r * Math.cos(t), z]
  }
  const quad = (a: Point, b: Point, c: Point, d: Point, by = 1) => {
    k.tri(a, b, c, dim(tint, by))
    k.tri(a, c, d, dim(tint, by))
  }
  for (let i = 0; i < n; i++) {
    const [j, r] = [i + 1, radius + wide]
    quad(at(i, radius, out), at(j, radius, out), at(j, r, out), at(i, r, out), i % 3 ? 1 : 0.96)
    quad(at(i, r, out), at(j, r, out), at(j, r, 0), at(i, r, 0), 0.9)
    quad(at(j, radius, out), at(i, radius, out), at(i, radius, 0), at(j, radius, 0), 0.7)
  }
}
/** Bricks on end over a flat arch, fanned round its centre. A rise of zero sets them level. */
export function gaugedBricks(
  k: Kit,
  x: number,
  low: number,
  w: number,
  rise: number,
  high: number,
  tints: string[],
  out = 0.012
) {
  const n = Math.round(w / 0.078)
  for (let i = 0; i < n; i++) {
    const s = (i + 0.5) / n - 0.5
    let [u, v, turn] = [x + s * w, low + high / 2, 0]
    if (rise) {
      const { radius, half } = arch(w, rise),
        t = 2 * s * half,
        r = radius + high / 2
      ;[u, v, turn] = [x + r * Math.sin(t), low + rise - radius + r * Math.cos(t), -t]
    }
    k.box(u, v, out / 2, 0.066, high, out, tints[(i * 5 + (i >> 2)) % tints.length], 0, 0, turn)
  }
}

/** Free-standing wall along a line, in level bays that step with the ground. */
export function boundary(
  k: Kit,
  s: Site,
  { from, to, high, deep }: Piece,
  finish: (k: Kit, w: number, h: number, foot: number) => void
) {
  onEdge(k, from, to, (w) => {
    const bays = Math.max(1, Math.round(w / 2.6)),
      step = w / bays
    for (let i = 0; i < bays; i++) {
      const at = (i + 0.5) / bays
      const y = s.grade(from[0] + (to[0] - from[0]) * at, from[1] + (to[1] - from[1]) * at)
      k.at((i + 0.5) * step, y, 0, 0, () => finish(k, step, high, deep))
    }
  })
}
/** Brick wall with an oversailing course and a coping. Its courses run on over the bays. */
export const brickWall =
  (finish: string, coping: string, { cap = 0.1, over = 0.05, round = false } = {}) =>
  (k: Kit, w: number, h: number, deep: number) => {
    const top = h - cap,
      brick = coat(finish).tint
    k.box(0, top / 2 - 0.15, 0, w, top + 0.3, deep, brick)
    k.box(0, top - 0.04, 0, w, 0.075, deep + 0.05, brick)
    if (round) k.cyl(0, top + 0.02, 0, deep / 2 + 0.02, deep / 2 + 0.02, w, coping, 8, 0, 0, Math.PI / 2)
    else k.box(0, top + cap / 2, 0, w, cap, deep + 2 * over, coping)
  }
/** Upright boards between two rails. */
export const boards =
  (tint: string, wide = 0.145) =>
  (k: Kit, w: number, h: number) => {
    const n = Math.max(1, Math.round(w / wide))
    for (let i = 0; i < n; i++)
      k.box(
        (i + 0.5 - n / 2) * (w / n),
        h / 2,
        0,
        w / n - 0.012,
        h,
        0.035,
        dim(tint, 0.93 + ((i * 7) % 5) * 0.03)
      )
    for (const y of [0.35, h - 0.3]) k.box(0, y, -0.035, w, 0.08, 0.04, dim(tint, 0.8))
  }
/** Iron railing with plain round heads on a kerb or a low wall `from` metres high. */
export const irons =
  (from = 0.06, tint = '#1c1d1f', gap = 0.115) =>
  (k: Kit, w: number, h: number) => {
    const n = Math.max(2, Math.round(w / gap))
    for (let i = 0; i < n; i++)
      k.box((i + 0.5 - n / 2) * (w / n), (from + h) / 2, 0, 0.016, h - from, 0.016, tint)
    for (const y of [from + 0.1, h - 0.06]) k.box(0, y, 0, w, 0.03, 0.03, tint)
    for (const x of [-w / 2, w / 2]) k.box(x, (from + h) / 2 + 0.02, 0, 0.045, h - from + 0.06, 0.045, tint)
  }

/**
 * Leaves and flowers in a loose heap against a wall. `size` is width, height
 * and depth. The leaves are cards of the photographed twig.
 */
export function blossom(
  k: Kit,
  [x, y, z]: Point,
  [w, h, d]: Point,
  leaves: string[],
  flowers: string[],
  seed = 1,
  thick = 1
) {
  const some = (i: number, by: number) => {
    const v = Math.sin(i * by + seed * 7.13) * 43758.5453
    return v - Math.floor(v) - 0.5
  }
  const spot = (i: number): Point => {
    const [a, b] = [some(i, 12.9), some(i, 78.2)]
    return [x + a * w * (1 - 1.5 * b * b), y + b * h * (1 - 1.2 * a * a), some(i, 37.7) + 0.5]
  }
  const count = Math.round(w * h * 75 * thick)
  for (let i = 0; i < count; i++) {
    const [u, v, deep] = spot(i)
    const turn = some(i, 5.31) * 5,
      lean = 0.15 + (some(i, 9.77) + 0.5) * 0.7,
      long = 0.24 + (some(i, 3.17) + 0.5) * 0.16
    const [c, n] = [Math.cos(turn), Math.sin(turn)],
      out = z + 0.02 + deep * d * 0.8
    // Root, tip and the flat side of the twig.
    const [tx, ty, tz] = [long * c * Math.cos(lean), long * n * Math.cos(lean), long * Math.sin(lean)],
      [sx, sy] = [-n * long * 0.8, c * long * 0.8]
    const at = (t: number, side: number): Point => [
      u + t * tx + side * sx - tx / 2,
      v + t * ty + side * sy - ty / 2,
      out + t * tz,
    ]
    const tint = 'xuLeaves:' + leaves[i % leaves.length]
    k.tri(at(0, -0.33), at(0, 0.67), at(1, 0.67), tint, [
      [0, 0],
      [1, 0],
      [1, 1],
    ])
    k.tri(at(0, -0.33), at(1, 0.67), at(1, -0.33), tint, [
      [0, 0],
      [1, 1],
      [0, 1],
    ])
  }
  if (!flowers.length) return
  for (let i = 0; i < count * 1.7; i++) {
    const [u, v, deep] = spot(i + 500)
    const s = 0.034 + (some(i, 4.4) + 0.5) * 0.022
    k.box(u, v, z + 0.09 + deep * d, s, s, 0.014, flowers[i % flowers.length], some(i, 8.8), some(i, 6.1), i)
  }
}
/** Pale blind behind the panes of an opening. */
export const blind = (k: Kit, o: Opening, low: number, top: number, tint = '#cfccc0') =>
  sheet(k, o.x - o.w / 2 + 0.07, o.x + o.w / 2 - 0.07, low, top, -o.deep + 0.009, tint)
/** Asphalt between two lines of points, laid just over the ground where the footway leaves a gap at a wall. */
export function paved(k: Kit, s: Site, inner: Vec2[], outer: Vec2[], tint = 'asphalt:#a9a5a1') {
  const at = ([x, z]: Vec2): Point => [x, s.grade(x, z) + 0.014, z]
  const uv = ([x, z]: Vec2): Vec2 => [x / 2, -z / 2]
  const tri = (a: Vec2, b: Vec2, c: Vec2) => {
    const up = (b[1] - a[1]) * (c[0] - a[0]) - (b[0] - a[0]) * (c[1] - a[1])
    const [p, q] = up > 0 ? [b, c] : [c, b]
    if (Math.abs(up) > 1e-4) k.tri(at(a), at(p), at(q), tint, [uv(a), uv(p), uv(q)])
  }
  for (let i = 1; i < inner.length; i++) {
    tri(inner[i - 1], outer[i - 1], outer[i])
    tri(inner[i - 1], outer[i], inner[i])
  }
}
