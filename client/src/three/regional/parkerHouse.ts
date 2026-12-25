import type { Kit } from '../kit'
import { panel, sheet, type Point } from '../blocks/botolphMasonry'
import { brick, darkLead, glass, rim, type Hole, type UV } from './parkerBrick'

// Stonework of Emmanuel House: mullioned windows, moulded courses, the two
// round bows and the shaped gables. The street side is black with soot, the
// garden side is clean. Colours are estimates from photographs.
export type Stone = { cap: string; band: string; frame: string; quoin: string }
export const sooty: Stone = {
  cap: 'portland:#a79f92',
  band: 'portland:#6f665b',
  frame: 'portland:#968c7d',
  quoin: 'portland:#8f8576',
}
export const pale: Stone = {
  cap: 'portland:#efe5cf',
  band: 'portland:#b5a48c',
  frame: 'portland:#ebdfc4',
  quoin: 'portland:#e2d4b4',
}
/** The attics on the street side stay lighter than the storeys below. */
export const weathered: Stone = { ...sooty, frame: 'portland:#d6cbb2', quoin: 'portland:#dccfb2' }
const both = [-1, 1]
const came = '#23272c'

/** Leads and frame of one light, flat on its glass. */
function leads(k: Kit, x: number, a: number, b: number, w: number, z: number) {
  const across = Math.max(2, Math.round(w / 0.17)),
    up = Math.max(2, Math.round((b - a) / 0.24))
  for (let i = 1; i < across; i++) panel(k, x + w * (i / across - 0.5), (a + b) / 2, z, 0.012, b - a, came)
  for (let i = 1; i < up; i++) panel(k, x, a + ((b - a) * i) / up, z, w, 0.012, came)
}

/** Stone window with square-headed lights. Its jambs are toothed into the brick. */
export function mullioned(
  k: Kit,
  { x, w, sill, head, depth }: Hole,
  lights: number,
  transoms: number[],
  { frame, quoin }: Stone,
  lintel = 0.2
) {
  const y = (sill + head) / 2,
    h = head - sill,
    z = -depth,
    pitch = w / lights
  panel(k, x, y, z, w, h, glass, 0.92, 0.6)
  for (const s of both) k.box(x + s * (w / 2 - 0.03), y, z + 0.08, 0.06, h, 0.16, frame)
  k.box(x, head - 0.03, z + 0.08, w, 0.06, 0.16, frame)
  for (let i = 1; i < lights; i++) k.box(x + (i - lights / 2) * pitch, y, z + 0.075, 0.105, h, 0.13, frame)
  for (const t of transoms) k.box(x, t, z + 0.07, w, 0.1, 0.13, frame)
  const rows = [sill, ...transoms, head]
  for (let i = 0; i < lights; i++)
    for (let j = 1; j < rows.length; j++)
      leads(k, x + (i + 0.5 - lights / 2) * pitch, rows[j - 1] + 0.05, rows[j] - 0.05, pitch - 0.1, z + 0.006)
  // Sloping sill, then the flush surround with long and short quoins.
  k.box(x, sill - 0.02, z + 0.12, w + 0.1, 0.09, 0.3, frame, 0.16)
  k.box(x, sill - 0.13, -0.09, w + 0.34, 0.16, 0.22, quoin)
  k.box(x, head + lintel / 2, -0.09, w + 0.36, lintel, 0.21, quoin)
  const n = Math.round((h + 0.1) / 0.27),
    q = h / n
  for (const s of both)
    for (let i = 0; i < n; i++) {
      const wide = i % 2 ? 0.17 : 0.31
      k.box(x + s * (w / 2 + wide / 2), sill + (i + 0.5) * q, -0.09, wide, q, 0.206, quoin)
    }
}

/** Two moulded courses with a plain band between them, 0.5 m in all. `deep` is the bedding behind the face. */
export function entablature(k: Kit, x0: number, x1: number, top: number, { cap, band }: Stone, deep = 0.12) {
  const x = (x0 + x1) / 2,
    w = x1 - x0
  const block = (y: number, h: number, out: number, tint: string) =>
    k.box(x, top - y - h / 2, (out - deep) / 2, w, h, out + deep, tint)
  block(-0.015, 0.03, 0.2, darkLead)
  block(0.015, 0.07, 0.21, cap)
  block(0.085, 0.06, 0.15, band)
  block(0.145, 0.05, 0.09, band)
  block(0.195, 0.16, 0.035, band)
  block(0.355, 0.05, 0.12, cap)
  block(0.405, 0.06, 0.07, band)
}
/** The same courses round a bow with its centre at (x, z). */
export function roundCourses(
  k: Kit,
  x: number,
  z: number,
  r: number,
  top: number,
  { cap, band }: Stone,
  n = 32
) {
  const ring = (y: number, h: number, a: number, b: number, tint: string) =>
    k.cyl(x, top - y - h / 2, z, r + a, r + b, h, tint, n)
  ring(-0.015, 0.03, 0.16, 0.2, darkLead)
  ring(0.015, 0.07, 0.21, 0.2, cap)
  ring(0.085, 0.06, 0.15, 0.1, band)
  ring(0.145, 0.05, 0.09, 0.05, band)
  ring(0.195, 0.16, 0.035, 0.035, band)
  ring(0.355, 0.05, 0.12, 0.11, cap)
  ring(0.405, 0.06, 0.07, 0.02, band)
}

/** Curved face between two angles, measured from the front of the bow. Courses run on round the curve. */
export function drum(
  k: Kit,
  x: number,
  z: number,
  r: number,
  [low, high]: UV,
  half: number,
  tint: string,
  n = 14,
  foot = r
) {
  const at = (i: number, q: number, y: number): Point => {
    const t = half * ((2 * i) / n - 1)
    return [x + q * Math.sin(t), y, z + q * Math.cos(t)]
  }
  for (let i = 0; i < n; i++) {
    const [s, t] = [i, i + 1].map((j) => (r * half * 2 * j) / n)
    const p = [at(i, foot, low), at(i + 1, foot, low), at(i + 1, r, high), at(i, r, high)]
    k.tri(p[0], p[1], p[2], tint, [
      [s, low],
      [t, low],
      [t, high],
    ])
    k.tri(p[0], p[2], p[3], tint, [
      [s, low],
      [t, high],
      [s, high],
    ])
  }
}

/** Curved window. Each light is a flat pane between two stone mullions. */
export function bowLights(
  k: Kit,
  x: number,
  z: number,
  r: number,
  half: number,
  lights: number,
  [sill, head]: UV,
  transoms: number[],
  { frame }: Stone,
  king: number[] = []
) {
  const pitch = (2 * half) / lights,
    q = r - 0.13,
    chord = 2 * q * Math.sin(pitch / 2),
    y = (sill + head) / 2,
    h = head - sill,
    rows = [sill, ...transoms, head]
  const facing = (t: number, d: number, paint: () => void) =>
    k.at(x + d * Math.sin(t), 0, z + d * Math.cos(t), t, paint)
  for (let i = 0; i < lights; i++)
    facing((i + 0.5) * pitch - half, q * Math.cos(pitch / 2), () => {
      panel(k, 0, y, 0, chord, h, glass, 0.95, 0.65)
      for (let j = 1; j < rows.length; j++) leads(k, 0, rows[j - 1] + 0.05, rows[j] - 0.05, chord - 0.08, 0.006)
      for (const t of [...transoms, head - 0.03, sill + 0.02]) k.box(0, t, 0.06, chord + 0.04, 0.1, 0.13, frame)
    })
  for (let i = 0; i <= lights; i++)
    facing(i * pitch - half, q, () => k.box(0, y, 0.05, king.includes(i) ? 0.17 : 0.105, h, 0.17, frame))
}

/** Points of a shaped outline. `curve` bends from A to B, hollow when `bulge` is negative. */
export function curve([a, b]: UV, [c, d]: UV, bulge: number, n = 5): UV[] {
  const [dx, dy] = [c - a, d - b]
  return Array.from({ length: n }, (_, i): UV => {
    const t = (i + 1) / n,
      s = 4 * bulge * t * (1 - t)
    return [a + dx * t - dy * s, b + dy * t + dx * s]
  })
}
/** Both sides of an outline from its left half, which ends at the middle. */
export const mirrored = (left: UV[], x: number): UV[] => [
  ...left,
  ...left
    .slice()
    .reverse()
    .filter(([u]) => Math.abs(u - x) > 0.001)
    .map(([u, y]): UV => [2 * x - u, y]),
]
export const arc = (x: number, spring: number, a: number, b: number, n = 14): UV[] =>
  Array.from({ length: n + 1 }, (_, i): UV => {
    const t = Math.PI * (1 - i / n)
    return [x + a * Math.cos(t), spring + b * Math.sin(t)]
  })

/** Brick gable above `floor`, finished with a stone coping along its outline. It may hold one window. */
export function gable(k: Kit, line: UV[], floor: number, cap: string, thick = 0.36, o?: Hole) {
  const [l, r] = o ? [o.x - o.w / 2, o.x + o.w / 2] : [0, 0]
  const part = (a: number, y: number, b: number, Y: number, low: UV) => {
    sheet(k, [a, low[0], 0], [b, low[1], 0], [b, Y, 0], [a, y, 0], brick)
  }
  for (let i = 1; i < line.length; i++) {
    const [a, y] = line[i - 1],
      [b, Y] = line[i]
    if (b - a < 0.001) continue
    const top = (x: number) => y + ((Y - y) * (x - a)) / (b - a)
    const cuts = [a, ...(o ? [l, r].filter((x) => x > a && x < b) : []), b]
    for (let j = 1; j < cuts.length; j++) {
      const [u, v] = [cuts[j - 1], cuts[j]]
      if (o && (u + v) / 2 > l && (u + v) / 2 < r) {
        if (o.sill > floor) part(u, o.sill, v, o.sill, [floor, floor])
        part(u, top(u), v, top(v), [o.head, o.head])
      } else part(u, top(u), v, top(v), [floor, floor])
    }
    sheet(k, [b, floor, -thick], [a, floor, -thick], [a, y, -thick], [b, Y, -thick], brick)
  }
  const ends: [UV, number][] = [
    [line[0], -1],
    [line[line.length - 1], 1],
  ]
  for (const [[x, y], s] of ends) {
    const [f, b] = s < 0 ? [-thick, 0] : [0, -thick]
    sheet(k, [x, floor, f], [x, floor, b], [x, y, b], [x, y, f], brick)
  }
  rim(k, 0, line, 0.13, 0.08, thick + 0.16, cap)
}

/** Turned stone finial with a ball, standing on a small block. */
export function ballFinial(k: Kit, x: number, y: number, z: number, tint: string, s = 1) {
  k.box(x, y + 0.05 * s, z, 0.3 * s, 0.1 * s, 0.3 * s, tint)
  k.cyl(x, y + 0.16 * s, z, 0.055 * s, 0.13 * s, 0.14 * s, tint, 10)
  k.ball(x, y + 0.34 * s, z, 0.14 * s, 0.15 * s, 0.14 * s, tint)
  k.cyl(x, y + 0.51 * s, z, 0.02 * s, 0.05 * s, 0.1 * s, tint, 8)
}
/** Tapering stone spike on a splayed foot. */
export function spike(k: Kit, x: number, y: number, z: number, h: number, tint: string) {
  const s = h / 1.1
  k.cyl(x, y + 0.13 * s, z, 0.13 * s, 0.3 * s, 0.34 * s, tint, 4, 0, Math.PI / 4)
  k.cyl(x, y + 0.33 * s, z, 0.17 * s, 0.17 * s, 0.07 * s, tint, 4, 0, Math.PI / 4)
  k.cyl(x, y + 0.7 * s, z, 0.03 * s, 0.13 * s, 0.68 * s, tint, 4, 0, Math.PI / 4)
  k.ball(x, y + 1.05 * s, z, 0.055 * s, 0.07 * s, 0.055 * s, tint)
}

/** Half-round lobe of the parapet over the garden bow. */
export function lobe(k: Kit, w: number, y: number, h: number, cap: string, thick = 0.24) {
  const line = arc(0, y, w / 2, h, 8)
  gable(k, line, y - 0.02, cap, thick)
}

/** Openwork parapet of stone and brick strapwork between two courses. */
export function openwork(k: Kit, x0: number, x1: number, low: number, high: number, { cap }: Stone) {
  const w = x1 - x0,
    x = (x0 + x1) / 2,
    n = Math.round(w / 0.62),
    p = w / n,
    y = (low + high) / 2 - 0.02,
    h = high - low - 0.18
  k.box(x, low + 0.05, -0.12, w, 0.1, 0.3, cap)
  k.box(x, high - 0.05, -0.12, w + 0.1, 0.1, 0.36, cap)
  for (let i = 0; i < n; i++) {
    const u = x0 + (i + 0.5) * p
    for (const s of both) k.box(u, y, -0.12, Math.hypot(p, h), 0.085, 0.16, cap, 0, 0, s * Math.atan2(h, p))
    k.box(u, y, -0.12, 0.2, 0.2, 0.18, cap, 0, 0, Math.PI / 4)
  }
  for (let i = 0; i <= n; i++) k.box(x0 + i * p, y, -0.12, 0.09, h, 0.18, cap)
}
