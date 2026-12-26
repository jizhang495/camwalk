import { ShapeUtils, Vector2 } from 'three'
import type { Feature } from '../../geo'
import type { Kit } from '../kit'
import {
  at,
  elevation,
  masonry,
  opening,
  panel,
  sheet,
  stroke,
  type Opening,
  type Point,
} from './botolphMasonry'

// Botany and the former School of Agriculture face opposite ways across
// the same service lane. Keep the horizontal courses common to both.
export const eaves = 15.6
export const plum = 'brick:#a4c4e3'
export const fired = 'brick:#ffb599'
export const clipsham = 'portland:#ead2aa'
export const ancaster = 'portland:#d9c09c'
export const lead = 'metal:#746f70'
export const clay = 'slate:#bc8b71'
export const steel = 'metal:#393736'

export type Wall = {
  k: Kit
  w: number
  base: number
  grade: (x: number) => number
  holes: Opening[]
  stone: string
}

// Corner indices retain the measured recesses, but a door node or join
// in the middle of a straight wall shouldn't interrupt a sill course.
export function downingRange(k: Kit, site: Feature, stone: string, height = eaves) {
  const ring = site.points.map((p) => new Vector2(...p))
  for (const [a, b, c] of ShapeUtils.triangulateShape(ring, []))
    k.tri(at(site.points[a], height), at(site.points[c], height), at(site.points[b], height), lead)
  return (i: number, j: number, draw: (wall: Wall) => void, brick = plum, ashlar = false) => {
    elevation(k, site, site.points[i], site.points[j], (w, base, grade) => {
      const holes: Opening[] = []
      draw({ k, w, base, grade, holes, stone })
      if (ashlar) {
        masonry(
          k,
          w,
          base,
          5.95,
          stone,
          holes.filter((o) => o.head <= 5.95),
          '#b4a088'
        )
        masonry(
          k,
          w,
          5.95,
          height,
          brick,
          holes.filter((o) => o.sill >= 5.95),
          '#b4a088'
        )
      } else masonry(k, w, base, height, brick, holes, '#b4a088')
    })
  }
}

// The upper lights of Botany keep their small iron crosses above the
// transom. Below, the larger replacing panes have no vertical glazing bar.
export function lights(
  wall: Wall,
  x: number,
  w: number,
  sill: number,
  head: number,
  n: number,
  type: 'leaded' | 'hopper' | 'steel' = 'leaded'
) {
  const { k, holes, stone } = wall
  const metal = type === 'steel',
    hopper = type === 'hopper'
  const h = head - sill,
    y = sill + h / 2,
    split = sill + h * (metal ? 0.73 : hopper ? 0.63 : 0.54)
  const casing = metal ? 0.045 : 0.145
  holes.push(opening(x, w, sill, head))
  const glass = metal
    ? 'glass:#75808a'
    : sill > 10
      ? 'glass:#758390'
      : sill > 5
        ? 'glass:#647888'
        : 'glass:#4b5c66'
  panel(k, x, y, -0.16, w, h, glass, 0.98, 0.61)
  if (!metal) {
    const rows = hopper ? 1 : Math.round(h / 0.48)
    for (let i = 1; i < rows; i++) {
      const v = sill + (h * i) / rows
      if (Math.abs(v - split) > 0.14) panel(k, x, v, -0.13, w, 0.027, steel)
    }
    if (hopper) panel(k, x, (head + split) / 2, -0.13, w, 0.032, steel)
    for (let i = 0; i < n; i++) {
      const low = hopper ? split : sill
      panel(k, x - w / 2 + (w * (i + 0.5)) / n, (head + low) / 2, -0.127, 0.029, head - low, steel)
    }
  }
  for (let i = 0; i <= n; i++) {
    const u = x + w * (i / n - 0.5)
    if (i === 0 || i === n)
      panel(k, u + Math.sign(u - x) * casing * 0.36, y, 0.023, casing, h + 0.04, metal ? steel : stone)
    else if (sill > 10) panel(k, u, y, metal ? -0.014 : 0.061, metal ? 0.05 : 0.105, h, metal ? steel : stone)
    else k.box(u, y, -0.042, metal ? 0.05 : 0.105, h, metal ? 0.128 : 0.204, metal ? steel : stone)
  }
  panel(k, x, split, metal ? -0.046 : 0.04, w, metal ? 0.059 : 0.105, metal ? steel : stone)
  panel(k, x, head + casing / 2, 0.026, w + casing * 2.45, casing, metal ? steel : stone)
  k.box(x, sill - 0.066, 0.019, w + casing * 2.4, 0.137, 0.37, metal ? '#9f9181' : stone)
}

export function course(wall: Wall, x = 0, w = wall.w, dentils = true) {
  const { k, stone } = wall
  k.box(x, 5.98, 0.075, w + 0.03, 0.32, 0.197, stone)
  k.box(x, 15.22, 0.084, w + 0.05, 0.19, 0.28, '#88755e')
  k.box(x, 15.53, 0.12, w + 0.27, 0.19, 0.54, lead)
  if (dentils) {
    const count = Math.round(w / 0.77)
    for (let i = 0; i < count; i++) {
      const u = x + w * ((i + 0.5) / count - 0.5)
      panel(k, u, 15.342, 0.34, 0.255, 0.2, stone, 0.84, 0.55)
      sheet(
        k,
        [u - 0.127, 15.242, 0.2],
        [u + 0.127, 15.242, 0.2],
        [u + 0.127, 15.242, 0.34],
        [u - 0.127, 15.242, 0.34],
        '#8a7966'
      )
    }
  }
}

export function pilaster({ k, stone }: Wall, x: number, w: number) {
  k.box(x, 10.6, 0.092, w, 8.91, 0.23, stone)
  for (const [v, dh] of [
    [6.29, 0.36],
    [6.58, 0.14],
    [14.55, 0.13],
    [15.01, 0.23],
  ])
    k.box(x, v, 0.122, w + 0.139, dh, 0.301, stone)
  for (const s of [-1, 1]) {
    const u = x + s * w * 0.38
    stroke(k, x + s * w * 0.17, 14.58, u, 14.89, 0.244, 0.095, '#ac987e')
    k.cyl(u, 14.83, 0.249, 0.12, 0.12, 0.15, stone, 8, Math.PI / 2)
  }
}

// Segmental pediment with a lead-lined crown and a projecting drip.
export function pediment(
  { k, stone }: Wall,
  x: number,
  span: number,
  rise: number,
  field: string,
  depth = 2.8
) {
  const w = span / 2
  const height = (u: number) => 15.58 + rise * (1 - (u / w) ** 2)
  const n = 18
  for (let i = 0; i < n; i++) {
    const a = (span * i) / n - w,
      b = (span * (i + 1)) / n - w,
      A = height(a),
      B = height(b)
    const p: Point = [x + a, A, 0.08],
      q: Point = [x + b, B, 0.08]
    k.tri([x, 15.56, 0.08], q, p, field)
    sheet(k, [x + a, A, 0.31], [x + b, B, 0.31], [x + b, B, -depth], [x + a, A, -depth], lead)
    stroke(k, x + a, A - 0.22, x + b, B - 0.22, 0.164, 0.21, '#a38c73')
    stroke(k, x + a, A - 0.1, x + b, B - 0.1, 0.32, 0.197, stone)
    if (i > 0 && i < n - 1) panel(k, x + (a + b) / 2, (A + B) / 2 - 0.354, 0.218, 0.177, 0.166, stone)
  }
}

// A cut in the wall takes the stair flight, keeping the front riser
// inside the mapped edge tolerance, even at the two high entrances.
export function boards(
  wall: Wall,
  x: number,
  w: number,
  steps: number,
  top: number,
  style: 'oak' | 'glazed' | 'oval' = 'oak'
) {
  const { k, holes, grade, base, stone } = wall
  const depth = 0.18 * steps + 0.1,
    rise = steps * 0.164,
    start = grade(x),
    sill = start + rise,
    h = top - sill
  holes.push(opening(x, w, base, top, depth))
  panel(k, x, (base + top) / 2, -depth, w, top - base, '#39302a', 0.72, 0.43)
  for (let i = 0; i < steps; i++) {
    const v = start + (i + 1) * 0.164
    if (style === 'oval' && i < 3) {
      // Fan out the first three risers of the Genetics entrance. The
      // convex leading edge stays within the usual 24 cm threshold.
      const run = 2.25 - 0.421 * i
      const z = (u: number) => 0.011 + (1 - u * u) * (0.224 - 0.091 * i)
      for (let j = -4; j < 4; j++) {
        const a = j / 4,
          b = (j + 1) / 4
        const p: Point = [x + run * a, v, z(a)],
          q: Point = [x + run * b, v, z(b)]
        sheet(k, [p[0], v - 0.167, p[2]], [q[0], v - 0.167, q[2]], q, p, 'stone:#c9bfae')
        sheet(k, p, q, [q[0], v, -0.18 * i - 0.085], [p[0], v, -0.18 * i - 0.085], 'stone:#cfbfad')
      }
    } else k.box(x, v - 0.105, 0.089 - 0.18 * i, w - 0.006, 0.21, 0.294, 'stone:#c9bfae')
  }
  // The rear of the last tread is 222 mm in front of the door.
  k.box(x, sill - 0.08, -depth + 0.111, w - 0.006, 0.16, 0.222, stone)
  k.box(x, top + 0.09, 0.059, w + 0.42, 0.186, 0.2, stone)
  for (const s of [-1, 1]) {
    const edge = x + s * (w / 2 + 0.073)
    k.box(edge, (base + top) / 2, 0.05, 0.18, top - base, 0.144, stone)
    if (steps >= 4) {
      const u = x + s * (w / 2 - 0.132)
      k.rod(u, start + 0.97, 0.19, u, sill + 0.93, 0.16 - 0.18 * steps, 0.026, steel)
      k.rod(u, start, 0.19, u, start + 0.98, 0.19, 0.026, steel)
      k.rod(u, sill, 0.16 - 0.18 * steps, u, sill + 0.94, 0.16 - 0.18 * steps, 0.026, steel)
    }
    const u = x + s * w * 0.208
    panel(k, u, sill + h * 0.488, -depth + 0.022, w * 0.404, h * 0.982, '#8a5937', 0.9, 0.63)
    const glazed = style === 'glazed'
    for (let j = 0; j < (glazed ? 2 : 3); j++) {
      const v = sill + h * (j === 0 ? 0.172 : j === 1 ? (glazed ? 0.63 : 0.489) : 0.806)
      const height = h * (j === 1 && glazed ? 0.55 : 0.23)
      panel(k, u, v, -depth + 0.036, w * 0.277, height + 0.05, '#472d22')
      panel(
        k,
        u,
        v,
        -depth + 0.049,
        w * 0.247,
        height,
        j === 1 && glazed ? 'glass:#7d8586' : '#895739',
        0.94,
        0.6
      )
    }
    if (style === 'oval') {
      k.ball(u, sill + h * 0.77, -depth + 0.045, w * 0.132, 0.398, 0.048, '#c89c6a')
      k.ball(u, sill + h * 0.77, -depth + 0.071, w * 0.112, 0.355, 0.048, 'glass:#72818a')
    }
    k.box(x + s * 0.088, sill + 0.983, -depth + 0.074, 0.057, 0.253, 0.058, 'metal:#c0944c')
  }
}

// Two long, abutting hips on the main ranges. Local origin is the
// centre of one roof at gutter height. UVs follow the true slope.
export function hip(k: Kit, width: number, depth: number, rise: number, tint = clay) {
  const w = width / 2,
    d = depth / 2,
    end = Math.min(d, w * 0.94),
    r = w - end
  const slope = Math.hypot(d, rise),
    hipSlope = Math.hypot(end, rise)
  for (const s of [-1, 1]) {
    const a: Point = [-s * w, 0, s * d],
      b: Point = [s * w, 0, s * d],
      c: Point = [s * r, rise, 0],
      e: Point = [-s * r, rise, 0]
    k.tri(a, b, c, tint, [
      [-w, 0],
      [w, 0],
      [r, slope],
    ])
    k.tri(a, c, e, tint, [
      [-w, 0],
      [r, slope],
      [-r, slope],
    ])
    k.tri(b, [s * w, 0, -s * d], c, tint, [
      [-d, 0],
      [d, 0],
      [0, hipSlope],
    ])
    k.rod(...b, ...c, 0.083, '#9c6551')
    k.rod(...a, ...e, 0.083, '#9c6551')
  }
  k.rod(-r, rise, 0, r, rise, 0, 0.096, '#a06d55')
}

// Open helical stair. The lower flight stops at the wall-mounted
// landing above head height so the walk around the end stays clear.
export function stair(k: Kit, x: number) {
  const r = 1.01,
    z = 1.14
  k.box(x, 2.454, 1.08, 2.14, 0.17, 2.22, steel)
  k.cyl(x, 8.99, z, 0.091, 0.091, 13.12, steel)
  for (const v of [6.27, 10.81, 15.6]) k.box(x + 1.04, v, 0.539, 2.06, 0.122, 1.118, steel)
  const point = (i: number, dy: number, offset = 0): Point => {
    const a = (i * Math.PI) / 10
    return [x + r * Math.cos(a), 2.54 + 0.178 * i + dy, z + r * Math.sin(a) + offset]
  }
  for (let i = 0; i < 73; i++) {
    const y = 2.54 + 0.178 * i
    k.tri([x, y, z], point(i + 1, -0.178), point(i, 0), '#4a4540')
    sheet(k, point(i, 0.956), point(i + 1, 0.956), point(i + 1, 1.007), point(i, 1.007), '#322f2e')
    if (i % 2 === 0)
      sheet(k, point(i, 0), point(i + 0.13, -0.023), point(i + 0.13, 0.98), point(i, 1.003), '#3d3936')
  }
}
