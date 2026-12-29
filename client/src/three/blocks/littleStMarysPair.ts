import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { panel } from '../wallPanel'
import { collegeGlazing, type Curtain } from './collegeGlazing'
import { trim } from './littleStMarysLane'

// Nos. 10 and 11 share the same roof and eaves. The EA 1 m composite
// puts the crest near 18.6 m OD, about 3.3 m above the modelled gutter.
// The bend is estimated from the dormers and the exposed western verge.
export const rise = 3.3
export const mansard = { fraction: 0.21, height: 2.7, lowerPitch: tileCourses }
export const tiles = 'agedClay:#695744'
export const whitewash = 'paintedStock:#e4e0d8'
export const render = 'render:#e3ded4'

type Point = [number, number, number]

// Viewed from below, the thin clay laps make dark broken lines across
// the steep pitch. Replace its flat face with courses following the same
// four corners. The shared finish supplies the individual staggered joints.
function tileCourses(k: Kit, a: Point, b: Point, c: Point, d: Point, clay: string) {
  const width = Math.hypot(b[0] - a[0], b[2] - a[2])
  const rake = (p: Point, q: Point) => Math.hypot(q[0] - p[0], q[1] - p[1], q[2] - p[2])
  const rows = Math.round((rake(a, c) + rake(b, d)) / 0.2)
  const across = (p: Point, q: Point, t: number): Point => [
    p[0] + (q[0] - p[0]) * t,
    p[1] + (q[1] - p[1]) * t,
    p[2] + (q[2] - p[2]) * t,
  ]
  const lip = ([x, y, z]: Point): Point => [
    x + (0.011 * (a[2] - b[2])) / width,
    y,
    z + (0.011 * (b[0] - a[0])) / width,
  ]
  const runs = Math.round(width / 1.5)
  for (let i = 0; i < rows; i++) {
    const left = across(a, c, i / rows),
      right = across(b, d, i / rows)
    const foot = lip(left),
      end = lip(right)
    const head = across(a, c, (i + 1) / rows),
      far = across(b, d, (i + 1) / rows)
    k.tri(left, right, end, '#554437')
    k.tri(left, end, foot, '#554437')
    // Darker courses beside the gutter and a gradual variation across
    // each firing. Keep the UVs in continuous 100 mm rows at the dormers.
    const tone = (j: number) =>
      0.92 -
      0.33 * Math.exp(-i / 4) +
      0.2 * Math.sin(1.47 * j + i * 0.57 + a[0]) +
      0.12 * Math.cos(3.76 * i - j * 1.9)
    const uv = (j: number, row: number): Vec2 => [(width * j) / runs, row * 0.1]
    for (let j = 0; j < runs; j++) {
      const p = across(foot, end, j / runs),
        q = across(foot, end, (j + 1) / runs)
      const r = across(head, far, (j + 1) / runs),
        s = across(head, far, j / runs)
      const l = tone(j),
        t = tone(j + 1)
      k.tri(p, q, r, clay, [uv(j, i), uv(j + 1, i), uv(j + 1, i + 1)], [l, t, 0.88 * t])
      k.tri(p, r, s, clay, [uv(j, i), uv(j + 1, i + 1), uv(j, i + 1)], [l, 0.88 * t, 0.88 * l])
    }
  }
}

// Recess both sliding leaves within the lining. Keep the folds continuous
// through the two lights, with a slightly deeper bar on the attic casements.
export function pairLight(
  k: Kit,
  x: number,
  y: number,
  w: number,
  h: number,
  curtain: Curtain,
  seed: number,
  attic = false
) {
  const opening = w - 0.096,
    half = (h - 0.096) / 2
  k.box(x, y, 0.009, w + 0.061, h + 0.062, 0.049, '#8b8377')
  for (const s of [-1, 1]) {
    const mid = y + (s * half) / 2,
      z = attic ? 0.061 : 0.065 + s * 0.012
    const curtainTint = curtain === 'drawn' ? (attic ? 'glass:#758593' : 'glass:#b8b79f') : undefined
    collegeGlazing(k, x, mid, z, opening, half, {
      style: 'sash',
      curtain,
      seed,
      curtainTint,
      rail: s > 0 ? 0 : 1,
    })
    k.box(x + (s * (w - 0.048)) / 2, y, 0.066, 0.048, h, 0.087, trim)
    k.box(x, y + (s * (h - 0.048)) / 2, 0.063, opening, 0.048, 0.081, trim)
    k.box(x, mid, z + 0.012, attic ? 0.056 : 0.024, half, 0.029, trim)
  }
  k.box(x, y, 0.083, opening, attic ? 0.036 : 0.054, 0.054, trim)
  k.box(x, y - h / 2 - 0.048, 0.077, w + 0.174, 0.089, 0.194, 'render:#e2dfd6', 0.09)
}

export function pairDormer(k: Kit, x: number, h: number, west: boolean) {
  k.at(x, h, -0.38, 0, () => {
    k.box(0, 1.145, -0.56, 1.197, 1.59, 1.12, render)
    k.box(0, 1.964, -0.51, 1.328, 0.079, 1.261, 'metal:#73695b')
    k.box(0, 1.904, 0.043, 1.264, 0.054, 0.088, trim)
    pairLight(k, 0, 1.31, 1.047, 1.073, west ? 'parted' : 'drawn', west ? 10 : 3, true)
  })
}

// The nearest stack has pale louvred terminals of uneven height. The
// three red pots behind No. 10 have simple open collars.
export function pairStack(k: Kit, x: number, h: number, west: boolean) {
  k.at(x, h + (west ? 4.58 : 4.19), west ? -2.57 : -2.72, 0, () => {
    const brick = west ? 'mixedStock:#d4be97' : 'stock:#9a846b'
    k.box(0, -1.28, 0, 0.918, 2.53, 0.676, brick)
    k.box(0, -0.145, 0, 1.012, 0.082, 0.769, brick)
    k.box(0, -0.044, 0, 0.989, 0.117, 0.738, 'castConcrete:#897b69')
    for (const i of [-1, 0, 1]) {
      const u = i * 0.289,
        top = west ? [0.34, 0.624, 0.481][i + 1] : i ? 0.352 : 0.455,
        clay = west ? '#d8b375' : '#ac5c43'
      if (west && i !== -1) {
        k.cyl(u, (top - 0.244) / 2, 0, 0.112, 0.13, top - 0.244, clay, 8)
        k.cyl(u, top - 0.122, 0, 0.104, 0.104, 0.244, '#493d31', 8)
        for (let j = 1; j <= 3; j++) k.cyl(u, top - j * 0.071, 0, 0.128, 0.128, 0.035, clay, 8)
      } else k.cyl(u, top / 2, 0, 0.108, 0.13, top, clay, 8)
      k.cyl(u, top, 0, 0.126, 0.126, 0.048, clay, 8)
      k.cyl(u, top + 0.022, 0, 0.089, 0.089, 0.017, '#40322c', 8)
    }
  })
}

const brass = 'metal:#f0ce83'

// The weathered stone tread and the timber threshold stay within the
// previous 236 mm projection from the wall on this very narrow lane.
export function pairDoor(k: Kit, x: number, w: number, step: number, west: boolean) {
  const paint = west ? 'enamel:#374d7c' : 'enamel:#203254'
  k.at(x, step, 0, 0, () => {
    k.box(0, -0.16 - step / 2, 0.096, w + 0.248, step, 0.28, 'castConcrete:#918269')
    k.box(0, -0.086, 0.064, w + 0.184, 0.158, 0.202, 'castConcrete:#bcb299')
    k.box(0, -0.013, 0.08, w + 0.169, 0.039, 0.205, 'stone:#ded9cc')
    k.box(0, 1.047, 0.019, w + 0.067, 2.078, 0.047, '#342f30')
    k.box(0, 1.019, 0.052, w, 2.02, 0.037, paint)
    for (const s of [-1, 1]) {
      k.box((s * (w + 0.106)) / 2, 1.053, 0.062, 0.083, 2.104, 0.136, trim)
      for (const [y, height] of [
        [0.462, 0.677],
        [1.477, 0.925],
      ]) {
        const u = s * w * 0.222
        k.box(u, y, 0.074, w * 0.348, height, 0.019, west ? '#213661' : '#142037')
        k.box(u, y, 0.081, w * 0.315, height - 0.027, 0.026, paint)
        k.box(u, y - height / 2 + 0.011, 0.094, w * 0.341, 0.017, 0.027, paint, 0.35)
      }
    }
    k.box(0, 2.079, 0.061, w + 0.047, 0.076, 0.138, trim)
    k.box(0, 0.899, 0.081, 0.288, 0.113, 0.028, '#44322b')
    k.box(0, 0.899, 0.094, 0.272, 0.1, 0.018, brass)
    panel(k, 0, 0.9, 0.107, 0.239, 0.063, '#433425')
    k.box(0, 0.896, 0.117, 0.232, 0.046, 0.012, brass, -0.28)
    const pull = (west ? 1 : -1) * (w / 2 - 0.061)
    k.cyl(pull, 0.899, 0.086, 0.039, 0.039, 0.028, brass, 10, Math.PI / 2)
    k.cyl(pull, 0.899, 0.112, 0.017, 0.017, 0.037, brass, 8, Math.PI / 2)
    k.ball(pull, 0.899, 0.149, 0.034, 0.034, 0.037, brass)
    if (west) eleven(k)
  })
}

function eleven(k: Kit) {
  for (const x of [-0.021, 0.021]) {
    k.box(x, 1.832, 0.076, 0.011, 0.064, 0.014, trim)
    k.box(x, 1.8, 0.075, 0.031, 0.009, 0.014, trim)
    k.box(x - 0.007, 1.856, 0.075, 0.021, 0.011, 0.014, trim, 0, 0, 0.58)
  }
  k.box(0, 1.609, 0.079, 0.043, 0.18, 0.024, brass)
  k.ball(0, 1.648, 0.099, 0.027, 0.026, 0.031, brass)
  for (let i = 0; i < 8; i++) {
    const a = (i * Math.PI) / 4,
      b = a + Math.PI / 4
    k.rod(
      0.049 * Math.cos(a),
      1.605 + 0.054 * Math.sin(a),
      0.115,
      0.049 * Math.cos(b),
      1.605 + 0.054 * Math.sin(b),
      0.115,
      0.009,
      brass,
      6
    )
  }
  k.cyl(0.375, 1.277, 0.087, 0.023, 0.023, 0.024, brass, 8, Math.PI / 2)
  panel(k, 0.375, 1.277, 0.104, 0.005, 0.018, '#403422')
}
