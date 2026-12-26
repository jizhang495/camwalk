import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { thick, type Post } from './bridgeArcadePlan'
import { lead } from './bridgeRow'
import { plate, rect } from './magdaleneRiver'

// Joinery of the covered walk under 6 to 9 Bridge Street, and the combed plaster of
// No. 9. Work in the frame of a front: X from its left end, +Z out to the street.
// https://commons.wikimedia.org/wiki/File:8-9_Bridge_Street,_Cambridge.jpg (14 August 2022)
// https://www.geograph.org.uk/photo/8272115 (16 March 2026)
const sides = [-1, 1]
export const soffit = 2.72

/** Square posts with a dark foot and a moulded head. The front face lies in the wall plane. */
export function posts(k: Kit, list: Post[], foot: (s: number) => number, paint: string, base: string) {
  for (const [l, r] of list) {
    const x = (l + r) / 2,
      w = r - l,
      g = foot(x),
      z = -thick / 2
    k.box(x, (g + 0.42 + soffit) / 2, z, w - 0.05, soffit - g - 0.42, thick - 0.05, paint)
    k.box(x, g + 0.13, z, w, 0.62, thick, base)
    k.box(x, g + 0.455, z, w - 0.025, 0.04, thick - 0.025, base)
    for (const [y, out, h] of [
      [soffit - 0.2, -0.015, 0.035],
      [soffit - 0.12, 0.01, 0.06],
      [soffit - 0.05, 0.045, 0.08],
    ])
      k.box(x, y, z, w + out, h, thick + out, paint)
  }
}

/** Fascia over the posts, with its cornice under a strip of lead. */
export function fascia(
  k: Kit,
  l: number,
  r: number,
  low: number,
  high: number,
  paint: string,
  breaks: number[] = []
) {
  const x = (l + r) / 2,
    w = r - l
  k.box(x, (low + high) / 2, -0.09, w, high - low, 0.22, paint)
  k.box(x, low + 0.035, 0.03, w, 0.07, 0.05, paint)
  k.box(x, high - 0.13, 0.035, w, 0.05, 0.06, paint)
  k.box(x, high - 0.07, 0.055, w, 0.08, 0.1, paint)
  k.box(x, high - 0.01, 0.09, w, 0.05, 0.17, paint)
  k.box(x, high + 0.045, 0.06, w, 0.03, 0.26, lead, 0.16)
  for (const s of breaks) k.box(s, (low + high) / 2 - 0.05, 0.035, 0.1, high - low - 0.2, 0.05, paint)
}

/** Lights with flat arches over a painted stall riser. The glass stands in the plane Z. */
export function archedLights(
  k: Kit,
  l: number,
  r: number,
  n: number,
  {
    foot,
    sill,
    head,
    z,
    paint,
    riser,
    glow = 'shopWindow:#b3a37f',
  }: {
    foot: number
    sill: number
    head: number
    z: number
    paint: string
    riser: string
    glow?: string
  }
) {
  const x = (l + r) / 2,
    w = r - l,
    each = w / n
  k.box(x, (foot - 0.1 + sill) / 2, z - 0.02, w, sill - foot + 0.1, 0.1, riser)
  k.box(x, sill + 0.02, z + 0.04, w + 0.04, 0.07, 0.2, paint)
  k.box(x, (sill + head) / 2, z - 0.07, w, head - sill, 0.02, glow)
  for (let i = 0; i <= n; i++) {
    const at = i === 0 ? 0.045 : i === n ? -0.045 : 0
    k.box(l + i * each + at, (sill + head) / 2, z, 0.09, head - sill, 0.12, paint)
  }
  const top = head - 0.02,
    spring = head - 0.38,
    m = 6
  for (let i = 0; i < n; i++) {
    const a = l + i * each + 0.05,
      b = l + (i + 1) * each - 0.05,
      curve = Array.from({ length: m + 1 }, (_, j): Vec2 => {
        const t = j / m
        return [b + (a - b) * t, spring + 0.22 * (1 - (2 * t - 1) ** 2)]
      })
    plate(k, [...curve.slice().reverse(), [b, top], [a, top]], [], paint, z + 0.035)
    k.box((a + b) / 2, sill + (spring - sill) * 0.62, z - 0.03, each - 0.09, 0.03, 0.05, paint)
  }
}

/** Plain sheets of glass in slim frames, with a few shapes of a display behind them. */
export function squareLights(
  k: Kit,
  l: number,
  r: number,
  n: number,
  {
    foot,
    sill,
    head,
    z,
    paint,
    riser,
    glow,
  }: {
    foot: number
    sill: number
    head: number
    z: number
    paint: string
    riser: string
    glow: string
  }
) {
  const x = (l + r) / 2,
    w = r - l
  k.box(x, (foot - 0.1 + sill) / 2, z - 0.02, w, sill - foot + 0.1, 0.1, riser)
  k.box(x, (sill + head) / 2, z - 0.07, w, head - sill, 0.02, glow)
  for (let i = 0; i <= n; i++)
    k.box(
      l + (i * w) / n + (i === 0 ? 0.035 : i === n ? -0.035 : 0),
      (sill + head) / 2,
      z,
      0.07,
      head - sill,
      0.1,
      paint
    )
  for (const y of [sill + 0.03, head - 0.03]) k.box(x, y, z, w, 0.06, 0.1, paint)
}

/** One glazed door in a painted frame. */
export function shopDoor(
  k: Kit,
  l: number,
  r: number,
  foot: number,
  head: number,
  z: number,
  paint: string,
  glow: string
) {
  const x = (l + r) / 2,
    w = r - l,
    y = foot + 2.05
  k.box(x, (foot + head) / 2, z - 0.09, w, head - foot, 0.02, glow)
  for (const s of sides) {
    k.box(x + s * (w / 2 - 0.05), (foot + head) / 2, z, 0.1, head - foot, 0.14, paint)
    k.box(x + s * (w / 2 - 0.16), (foot + y) / 2, z - 0.04, 0.1, y - foot, 0.05, paint)
  }
  k.box(x, y + 0.04, z, w - 0.2, 0.08, 0.12, paint)
  k.box(x, head - 0.05, z, w - 0.2, 0.1, 0.12, paint)
  k.box(x, foot + 0.2, z - 0.04, w - 0.42, 0.34, 0.05, paint)
  k.box(x, y - 0.06, z - 0.04, w - 0.42, 0.1, 0.05, paint)
  k.box(x + w / 2 - 0.2, foot + 1.05, z + 0.02, 0.025, 0.32, 0.05, 'metal:#b9a26b')
  k.box(x, foot + 0.01, z + 0.05, w, 0.06, 0.34, 'stone:#a39b8d')
}

/** Round lamps in the ceiling of the walk. */
export function lamps(k: Kit, l: number, r: number, n: number, z: number) {
  for (let i = 0; i < n; i++)
    k.cyl(l + ((i + 0.5) * (r - l)) / n, soffit - 0.005, z, 0.075, 0.075, 0.02, 'light:#fff0d2', 10)
}

/** A panel of fans combed into the plaster, inside a thin raised line. */
export function fans(k: Kit, l: number, low: number, r: number, high: number, tint: string, line: string) {
  for (const y of [low, high]) k.box((l + r) / 2, y, 0.002, r - l, 0.022, 0.02, line)
  for (const x of [l, r]) k.box(x, (low + high) / 2, 0.002, 0.022, high - low, 0.02, line)
  const w = 0.26,
    rise = 0.115,
    [a, b] = [l + 0.03, r - 0.03],
    rows = Math.floor((high - low - 0.18) / rise)
  const arc = (x: number, y: number, R: number, n: number) => {
    const t = 0.02
    for (let i = 0; i < n; i++) {
      const [p, q] = [i, i + 1].map((j) => Math.PI * (1 - j / n))
      const at = (angle: number, rad: number): Vec2 => [x + rad * Math.cos(angle), y + rad * Math.sin(angle)]
      const [c, d, e, f] = [at(p, R - t), at(q, R - t), at(q, R), at(p, R)]
      // Only whole pieces, so that nothing runs over the line.
      if (Math.min(c[0], f[0]) < a || Math.max(d[0], e[0]) > b) continue
      k.tri([...c, 0.007], [...d, 0.007], [...e, 0.013], tint)
      k.tri([...c, 0.007], [...e, 0.013], [...f, 0.013], tint)
    }
  }
  for (let j = 0; j < rows; j++) {
    const y = low + 0.03 + j * rise,
      shift = j % 2 ? w / 2 : 0
    for (let x = l + shift; x <= r + 0.001; x += w) {
      arc(x, y, w / 2, 4)
      arc(x, y, w * 0.31, 3)
    }
  }
}

/** Painted board, for walls behind the posts. */
export const board = (k: Kit, l: number, low: number, r: number, high: number, z: number, tint: string) =>
  plate(k, rect(l, low, r, high), [], tint, z)
