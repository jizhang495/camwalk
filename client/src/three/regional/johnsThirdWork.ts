import type { Feature, Vec2 } from '../../geo'
import { foundationLevel, wallProfile } from '../foundations'
import type { Kit } from '../kit'
import { length, yawOf } from '../streetPlan'
import { walkHeight } from '../walkHeight'
import { courtLevel, type Line } from './johnsThirdPlan'
import {
  block,
  hole,
  iron,
  lead,
  sheet,
  stoneLight,
  wall,
  weathered,
  type Hole,
  type Light,
  type Point,
} from './magdaleneCourt'

// Masonry shared by the three ranges of Third Court. The storeys stand on one
// court level. Openings are cut through the brick, so that the arches,
// architraves and mullions have real depth.
export const plum = 'stock:#bbaaa4',
  // Rebuilt parapets and the river side are redder than the court.
  rosy = 'stock:#dfb29e',
  river = 'stock:#d8aba6',
  mellow = 'stock:#e0c4b0',
  ketton = 'portland:#dfcaa8',
  honey = 'portland:#d2ba93',
  pale = 'portland:#e4dccb',
  stained = 'portland:#a99a80',
  slate = 'slate:#b9bdb4',
  sheen = 'metal:#7d868c',
  ink = 'enamel:#24262a'
const both = [-1, 1]

/** Raise one model from its own foundation to the level of the court. */
export function onCourt(k: Kit, site: Feature, paint: (base: number) => void) {
  const shift = courtLevel - foundationLevel(site)
  k.at(0, shift, 0, 0, () => paint(shift))
}
/**
 * Paint a wall from its left-hand end as seen from outdoors, at z = 0 with the
 * rooms behind it. The foot goes down to the lowest ground along it.
 */
export function face(
  k: Kit,
  site: Feature,
  { a, b }: Line,
  paint: (w: number, base: number, step: (x: number, out?: number) => number) => void,
  foot?: number
) {
  const floor = foundationLevel(site),
    shift = courtLevel - floor
  const w = length(a, b),
    yaw = yawOf(a, b)
  const inside = k.scope === 'building'
  const base = foot ?? (inside ? -0.12 : wallProfile(a, b, floor, -0.12).base) - shift
  // Thresholds meet the ground in front of each door.
  const step = (x: number, out = 0.35) => {
    if (inside) return 0.02 - shift
    const u = a[0] + ((b[0] - a[0]) * x) / w + out * Math.sin(yaw),
      v = a[1] + ((b[1] - a[1]) * x) / w + out * Math.cos(yaw)
    return walkHeight(u, v) - courtLevel + 0.02
  }
  k.at(a[0], 0, a[1], yaw, () => paint(w, base, step))
}

// Heads of openings. A crown weight of zero gives half an ellipse, 0.2 a
// four-centred and 0.5 a pointed arch.
export type Head = { rise: number; crown: number }
const curve = (t: number, crown: number) => (1 - crown) * Math.sin(t) + crown * (1 - Math.cos(t))
/** Outline of an opening from the left foot over the head, grown by a constant margin. */
export function opening(w: number, low: number, high: number, grow: number, head: Head, n = 8): Vec2[] {
  const r = w / 2 + grow,
    spring = high - head.rise
  const points: Vec2[] = [[-r, low]]
  for (let i = 0; i <= 2 * n; i++) {
    const t = (Math.PI * i) / (2 * n)
    const s = i <= n ? t : Math.PI - t
    points.push([-r * Math.cos(t), spring + (head.rise + grow) * curve(s, head.crown)])
  }
  points.push([r, low])
  return points
}
/** Sweep a moulding between outlines of equal length, each at its own depth. */
export function mould(k: Kit, x: number, lines: Vec2[][], z: number[], tint: string) {
  for (let j = 1; j < lines.length; j++) {
    const p = lines[j - 1],
      q = lines[j]
    const deep = Math.hypot(q[1][0] - p[1][0], q[1][1] - p[1][1], z[j] - z[j - 1])
    let run = 0
    for (let i = 1; i < p.length; i++) {
      const from = run
      run += Math.hypot(p[i][0] - p[i - 1][0], p[i][1] - p[i - 1][1])
      sheet(
        k,
        [x + p[i - 1][0], p[i - 1][1], z[j - 1]],
        [x + q[i - 1][0], q[i - 1][1], z[j]],
        [x + q[i][0], q[i][1], z[j]],
        [x + p[i][0], p[i][1], z[j - 1]],
        tint,
        [
          [from, 0],
          [from, deep],
          [run, deep],
          [run, 0],
        ]
      )
    }
  }
}
/** Fill the corners between an arched head and the square hole cut for it. */
export function spandrels(k: Kit, x: number, line: Vec2[], top: number, z: number, tint: string) {
  const r = line[line.length - 1][0]
  for (let i = 2; i < line.length - 1; i++) {
    const [a, b] = [line[i - 1], line[i]]
    const u = a[0] + b[0] < 0 ? -r : r
    k.tri([x + u, top, z], [x + a[0], a[1], z], [x + b[0], b[1], z], tint)
  }
  k.tri([x - r, top, z], [x, line[(line.length - 1) >> 1][1], z], [x + r, top, z], tint)
}

/** A sheet of masonry with openings and nothing behind it. */
export function pierced(
  k: Kit,
  from: number,
  to: number,
  base: number,
  top: number,
  z: number,
  tint: string,
  holes: Hole[]
) {
  const cuts = [from, to, ...holes.flatMap((h) => [h.x - h.w / 2, h.x + h.w / 2])]
    .filter((x) => x >= from - 1e-6 && x <= to + 1e-6)
    .sort((a, b) => a - b)
  for (let i = 1; i < cuts.length; i++) {
    const [a, b] = [cuts[i - 1], cuts[i]]
    if (b - a < 1e-4) continue
    let y = base
    for (const o of holes.filter((o) => Math.abs(o.x - (a + b) / 2) < o.w / 2).sort((p, q) => p.low - q.low)) {
      if (o.low > y + 1e-4) sheet(k, [a, y, z], [b, y, z], [b, o.low, z], [a, o.low, z], tint)
      y = o.high
    }
    if (top > y) sheet(k, [a, y, z], [b, y, z], [b, top, z], [a, top, z], tint)
  }
}

/** A run of stone that steps forward over the windows below it. */
export function strings(
  k: Kit,
  from: number,
  to: number,
  bands: [y: number, h: number, out: number, tint: string][],
  breaks: [x: number, w: number][] = [],
  forward = 0.07
) {
  for (const [y, h, out, tint] of bands) {
    k.box((from + to) / 2, y + h / 2, out / 2 - 0.06, to - from, h, out + 0.12, tint)
    for (const [x, w] of breaks)
      k.box(x, y + h / 2, (out + forward) / 2 - 0.05, w + 2 * out, h, out + forward + 0.1, tint)
  }
}

/** Two flush lights in a moulded architrave on a sill. */
export type Sash = {
  x: number
  sill: number
  h: number
  w?: number
  lights?: number
  transom?: number
  /** A frieze and cornice of its own. */
  crown?: boolean
  /** Flat arch of rubbed brick over a plain window. */
  flat?: boolean
  tone?: string
}
export const lightOf = (o: Sash): Light => ({
  x: o.x,
  sill: o.sill,
  w: o.w ?? 1.24,
  h: o.h,
  lights: o.lights ?? 2,
  jamb: 0.155,
  splay: 0.13,
  plain: true,
  bare: true,
  transoms: o.transom ? [o.transom] : [],
  tone: o.tone ?? ketton,
})
export function architrave(k: Kit, o: Sash, brick: string) {
  const w = o.w ?? 1.24,
    tone = o.tone ?? ketton,
    r = w / 2 + 0.155,
    top = o.sill + o.h + 0.155
  stoneLight(k, lightOf(o), brick)
  // The outer bead and the inner fillet of the architrave.
  for (const s of both) {
    k.box(o.x + s * (r - 0.02), (o.sill + top) / 2, 0.018, 0.05, top - o.sill, 0.055, tone)
    // The pale windows over the river are too far off to show the fillet.
    if (tone !== pale)
      k.box(
        o.x + s * (w / 2 + 0.025),
        (o.sill + top) / 2 - 0.07,
        0.008,
        0.03,
        top - o.sill - 0.13,
        0.03,
        stained
      )
  }
  k.box(o.x, top - 0.02, 0.018, 2 * r + 0.01, 0.05, 0.055, tone)
  k.box(o.x, o.sill - 0.075, 0.04, 2 * r + 0.2, 0.1, 0.17, tone)
  k.box(o.x, o.sill - 0.14, 0.02, 2 * r + 0.12, 0.05, 0.1, stained)
  if (o.crown) {
    k.box(o.x, top + 0.17, 0.0, 2 * r, 0.34, 0.06, honey)
    k.box(o.x, top + 0.36, 0.03, 2 * r + 0.1, 0.06, 0.12, tone)
    k.box(o.x, top + 0.43, 0.06, 2 * r + 0.24, 0.09, 0.2, tone)
    k.box(o.x, top + 0.49, 0.055, 2 * r + 0.2, 0.035, 0.19, weathered)
  }
  if (o.flat) {
    const y = top + 0.012,
      z = 0.006
    sheet(
      k,
      [o.x - r - 0.02, y, z],
      [o.x + r + 0.02, y, z],
      [o.x + r + 0.12, y + 0.32, z],
      [o.x - r - 0.12, y + 0.32, z],
      'stock:#e3a08c',
      [
        [0, 0],
        [0, 2 * r],
        [0.32, 2 * r + 0.1],
        [0.32, -0.1],
      ]
    )
  }
}
// The west and south ranges share their storeys, windows and upper string.
export const storeys = { string: 10.36, embrasure: 10.92, gutter: 10.62 }
export const tallLight = (x: number): Sash => ({ x, sill: 5.33, h: 1.55, transom: 1.03, crown: true })
export const topLight = (x: number): Sash => ({ x, sill: 8.46, h: 1.1 })
/** The string below the parapet, stepped forward over each window. */
export const upperString: [number, number, number, string][] = [
  [9.76, 0.11, 0.04, ketton],
  [9.87, 0.12, 0.06, honey],
  [9.99, 0.13, 0.04, honey],
  [10.12, 0.06, 0.09, ketton],
  [10.18, 0.1, 0.17, ketton],
  [10.28, 0.06, 0.22, stained],
  [10.34, 0.03, 0.2, weathered],
]
/** Cut and fill every window of a brick wall. */
export function sashWall(
  k: Kit,
  w: number,
  base: number,
  top: Vec2[],
  brick: string,
  set: Sash[],
  more: Hole[] = []
) {
  const holes = [...set.map((o) => hole(lightOf(o))), ...more]
  // People look right through a wall with a passage. It has no leaf of brick behind.
  if (more.length) pierced(k, 0, w, base, top[0][1], 0, brick, holes)
  else wall(k, w, base, top, brick, holes)
  for (const o of set) architrave(k, o, brick)
}

// Parapets follow one outline. The brick has two faces and a stone coping.
const arcPoints = (x: number, y: number, r: number, from: number, to: number, n: number): Vec2[] =>
  Array.from({ length: n + 1 }, (_, i): Vec2 => {
    const t = from + ((to - from) * i) / n
    return [x - r * Math.cos(t), y + r * Math.sin(t)]
  })
/** Merlons of the ranges of 1669: small shoulders under a three-quarter circle. */
export function roundMerlons(from: number, to: number, low: number, centres: number[]): Vec2[] {
  const line: Vec2[] = []
  const put = (x: number, y: number) => line.push([Math.max(from, Math.min(to, x)), y])
  if (centres[0] - 0.61 > from) put(from, low)
  for (const x of centres) {
    put(x - 0.6, low)
    put(x - 0.6, low + 0.36)
    put(x - 0.44, low + 0.36)
    for (const [u, v] of arcPoints(x, low + 0.47, 0.44, -0.12, Math.PI + 0.12, 8)) put(u, v)
    put(x + 0.44, low + 0.36)
    put(x + 0.6, low + 0.36)
    put(x + 0.6, low)
  }
  if (centres[centres.length - 1] + 0.61 < to) put(to, low)
  return line
}
/** Broad merlons of 1624 with an ogee rise in the middle. */
export function ogeeMerlons(from: number, to: number, low: number, centres: number[], half = 1.08): Vec2[] {
  const line: Vec2[] = []
  const put = (x: number, y: number) => line.push([Math.max(from, Math.min(to, x)), y])
  if (centres[0] - half > from) put(from, low)
  for (const x of centres) {
    put(x - half, low)
    put(x - half, low + 0.42)
    put(x - 0.58, low + 0.42)
    // The shoulders are convex and the crown comes to a blunt point.
    const crown: Vec2[] = [
      [0.58, 0.7],
      [0.52, 0.95],
      [0.4, 1.14],
      [0.22, 1.26],
      [0, 1.36],
    ]
    for (const [u, v] of crown) put(x - u, low + v)
    for (const [u, v] of crown.slice(0, -1).reverse()) put(x + u, low + v)
    put(x + 0.58, low + 0.42)
    put(x + half, low + 0.42)
    put(x + half, low)
  }
  if (centres[centres.length - 1] + half < to) put(to, low)
  return line
}
export function parapet(
  k: Kit,
  line: Vec2[],
  low: number,
  brick: string,
  { z = 0, thick = 0.36, stone = stained, cap = 0.09, out = 0.05 } = {}
) {
  for (let i = 1; i < line.length; i++) {
    const [x, y] = line[i - 1],
      [u, v] = line[i]
    if (u - x > 1e-3) {
      sheet(k, [x, low, z], [u, low, z], [u, v, z], [x, y, z], brick)
      sheet(k, [u, low, z - thick], [x, low, z - thick], [x, y, z - thick], [u, v, z - thick], brick)
    }
    const run = Math.hypot(u - x, v - y)
    if (run < 1e-3) continue
    k.box(
      (x + u) / 2,
      (y + v) / 2,
      z - thick / 2,
      run + cap * 0.75,
      cap,
      thick + 2 * out,
      stone,
      0,
      0,
      Math.atan2(v - y, u - x)
    )
  }
}

/** Ball finials on small moulded stems stand on every step of the gables. */
export function finial(k: Kit, x: number, y: number, z: number, h: number, tint = stained) {
  k.box(x, y + 0.06 * h, z, 0.32 * h, 0.12 * h, 0.32 * h, tint)
  k.cyl(x, y + 0.2 * h, z, 0.07 * h, 0.13 * h, 0.16 * h, tint, 8)
  k.cyl(x, y + 0.36 * h, z, 0.15 * h, 0.06 * h, 0.16 * h, tint, 8)
  k.cyl(x, y + 0.6 * h, z, 0.045 * h, 0.13 * h, 0.34 * h, tint, 8)
  k.ball(x, y + 0.86 * h, z, 0.12 * h, 0.12 * h, 0.12 * h, tint)
}

/**
 * Outline of a shaped gable: a low block at each end, a sweep up to a small
 * step and a round head.
 */
export function shapedGable(
  from: number,
  to: number,
  {
    low,
    foot,
    shoulder,
    head,
    apex,
  }: { low: number; foot: number; shoulder: number; head: number; apex: number }
): Vec2[] {
  const x = (from + to) / 2
  const half: Vec2[] = [
    [from, low],
    [from, foot],
    [from + 0.42, foot],
  ]
  // Concave below, steepening towards the step.
  const l = from + 0.42,
    r = x - head - 0.3
  for (let i = 1; i <= 6; i++) {
    const t = i / 6
    half.push([
      l + (r - l) * Math.sin((t * Math.PI) / 2),
      foot + (shoulder - foot) * (1 - Math.cos((t * Math.PI) / 2)),
    ])
  }
  half.push([x - head, shoulder])
  const rise = apex - shoulder
  for (let i = 1; i <= 7; i++) {
    const t = (i / 7) * (Math.PI / 2)
    half.push([x - head * Math.cos(t), shoulder + rise * Math.sin(t)])
  }
  return [
    ...half,
    ...half
      .slice(0, -1)
      .reverse()
      .map(([u, y]): Vec2 => [2 * x - u, y]),
  ]
}
/** Front and back of a gable with a hole for its round window, and the coping with finials. */
export function gable(
  k: Kit,
  line: Vec2[],
  low: number,
  brick: string,
  { eye, r = 0.7, thick = 0.4 }: { eye?: Vec2; r?: number; thick?: number } = {}
) {
  const from = line[0][0],
    to = line[line.length - 1][0]
  const x = (from + to) / 2
  const top = line.slice(1, -1)
  k.at(from, 0, 0, 0, () =>
    wall(
      k,
      to - from,
      low,
      top.map(([u, y]): Vec2 => [u - from, y]),
      brick,
      eye ? [{ x: eye[0] - from, w: 2 * r, low: eye[1] - r, high: eye[1] + r }] : []
    )
  )
  for (let i = 1; i < top.length; i++) {
    const [a, y] = top[i - 1],
      [b, v] = top[i]
    if (b - a > 1e-3) sheet(k, [b, low, -thick], [a, low, -thick], [a, y, -thick], [b, v, -thick], brick)
    const run = Math.hypot(b - a, v - y)
    k.box(
      (a + b) / 2,
      (y + v) / 2 + 0.02,
      -thick / 2,
      run + 0.07,
      0.11,
      thick + 0.12,
      stained,
      0,
      0,
      Math.atan2(v - y, b - a)
    )
  }
  for (const u of [from, to]) {
    const y = top[0][1]
    k.at(u, 0, u === from ? -thick : 0, (u === from ? -1 : 1) * (Math.PI / 2), () =>
      sheet(k, [0, low, 0], [thick, low, 0], [thick, y, 0], [0, y, 0], brick)
    )
  }
  const crown = Math.max(...top.map((p) => p[1]))
  const shoulder = top.find(([u], i) => i > 3 && top[i + 1][1] - top[i][1] === 0 && u > from + 0.5)
  finial(k, x, crown + 0.06, -thick / 2, 0.95)
  for (const s of both) {
    finial(k, x + s * ((to - from) / 2 - 0.2), top[0][1] + 0.06, -thick / 2, 0.8)
    if (shoulder) finial(k, x + s * (x - shoulder[0] - 0.13), shoulder[1] + 0.06, -thick / 2, 0.74)
  }
  if (eye) roundLight(k, eye[0], eye[1], r, brick)
}
const round = (r: number, n = 24): Vec2[] =>
  Array.from({ length: n + 1 }, (_, i): Vec2 => {
    const t = (2 * Math.PI * i) / n
    return [-r * Math.sin(t), r * Math.cos(t)]
  })
/** A round window in a square hole, with rubbed brick around its stone ring. */
export function roundLight(k: Kit, x: number, y: number, r: number, brick: string) {
  k.at(x, y, 0, 0, () => {
    const outer = round(r)
    for (let i = 1; i < outer.length; i++) {
      const [a, b] = [outer[i - 1], outer[i]]
      const u = a[0] + b[0] < 0 ? -r : r,
        v = a[1] + b[1] < 0 ? -r : r
      k.tri([u, v, 0], [...a, 0], [...b, 0], brick)
    }
    mould(k, 0, [round(r + 0.2), round(r)], [0.006, 0.006], 'stock:#e3a08c')
    mould(k, 0, [round(r), round(r), round(r - 0.09), round(r - 0.2)], [0, 0.05, 0.04, -0.12], ketton)
    k.cyl(0, 0, -0.15, r - 0.18, r - 0.18, 0.03, 'glass:#354153', 24, Math.PI / 2)
    const inner = r - 0.21
    for (const s of both) k.box(s * inner * 0.36, 0, -0.12, 0.045, 1.86 * inner, 0.05, '#3b3d3b')
    for (const v of [-0.66, -0.33, 0, 0.33, 0.66])
      k.box(0, v * inner, -0.125, 2 * inner * Math.sqrt(1 - v * v), 0.016, 0.03, '#3b3d3b')
  })
}

/** Plain brick stacks with round-headed panels, rebuilt in 1841. */
export function stack(
  k: Kit,
  x: number,
  z: number,
  {
    w = 1.5,
    d = 1.3,
    base,
    top,
    tint = 'stock:#cf9c8c',
  }: { w?: number; d?: number; base: number; top: number; tint?: string }
) {
  block(k, x - w / 2, x + w / 2, z - d / 2, z + d / 2, base, top - 0.3, tint)
  const neck = top - 2.35
  if (neck > base) k.box(x, neck, z, w + 0.1, 0.1, d + 0.1, tint)
  const panel = (half: number, count: number) => {
    const pitch = (2 * half - 0.24) / count
    for (let i = 0; i < count; i++) {
      const u = -half + 0.12 + pitch * (i + 0.5),
        r = pitch / 2 - 0.11
      // Shadowed recesses between slim piers of the same brick.
      k.box(u, neck + 0.78, 0.006, 2 * r, 1.05, 0.014, 'stock:#70524a')
      k.cyl(u, neck + 1.305, 0.006, r, r, 0.014, 'stock:#70524a', 14, Math.PI / 2)
      mould(
        k,
        u,
        [
          opening(2 * r, neck + 0.25, neck + 1.305 + r, 0.07, { rise: r, crown: 0 }, 4),
          opening(2 * r, neck + 0.25, neck + 1.305 + r, 0, { rise: r, crown: 0 }, 4),
        ],
        [0.026, 0.026],
        tint
      )
    }
  }
  for (const [turn, half, deep] of [
    [0, w / 2, d / 2],
    [Math.PI, w / 2, d / 2],
    [Math.PI / 2, d / 2, w / 2],
    [-Math.PI / 2, d / 2, w / 2],
  ])
    k.at(x + Math.sin(turn) * deep, 0, z + Math.cos(turn) * deep, turn, () => panel(half, half > 0.7 ? 2 : 1))
  k.box(x, top - 0.36, z, w + 0.1, 0.09, d + 0.1, tint)
  k.box(x, top - 0.24, z, w + 0.2, 0.15, d + 0.2, tint)
  k.box(x, top - 0.1, z, w + 0.3, 0.14, d + 0.3, stained)
  k.box(x, top - 0.01, z, w + 0.1, 0.06, d + 0.1, weathered)
}

/** Lead pipes with a square head and the bands that hold them. */
export function leadPipe(k: Kit, x: number, base: number, top: number, z = 0.1) {
  k.cyl(x, (base + top) / 2 - 0.2, z, 0.055, 0.055, top - base - 0.4, ink, 8)
  k.box(x, top - 0.12, z + 0.01, 0.42, 0.14, 0.24, ink)
  k.box(x, top - 0.28, z + 0.01, 0.32, 0.2, 0.21, ink)
  k.box(x, top - 0.45, z, 0.18, 0.16, 0.15, ink)
  for (let y = base + 1.2; y < top - 0.8; y += 2.1) k.box(x, y, z - 0.03, 0.2, 0.09, 0.13, ink)
}

/** Lead roofs of the square dormers, with two small-paned lights. */
export function squareDormer(k: Kit, x: number, y: number, z: number, { w = 1.3, h = 0.95, deep = 1.2 } = {}) {
  const frame = 'enamel:#3c444c'
  k.at(x, y, z, 0, () => {
    k.box(0, h / 2, -deep / 2 - 0.02, w - 0.06, h, deep, sheen)
    k.box(0, h / 2, 0.004, w - 0.1, h - 0.1, 0.03, 'glass:#6d7a86')
    for (const s of both) {
      k.box(s * (w / 2 - 0.04), h / 2, 0.012, 0.08, h, 0.09, frame)
      k.box(0, h / 2 + s * (h / 2 - 0.04), 0.012, w, 0.08, 0.09, frame)
      k.box(s * w * 0.23, h / 2, 0.024, 0.016, h - 0.12, 0.016, frame)
    }
    k.box(0, h / 2, 0.014, 0.075, h, 0.08, frame)
    for (const v of [0.3, 0.52, 0.74]) k.box(0, h * v, 0.024, w - 0.12, 0.016, 0.016, frame)
    k.box(0, h + 0.04, 0.02 - deep / 2, w + 0.2, 0.09, deep + 0.3, lead)
    k.box(0, h + 0.09, 0.02 - deep / 2, w + 0.12, 0.03, deep + 0.22, sheen)
  })
}

/** Long and short blocks up the corner of a wall. */
export function cornerStones(
  k: Kit,
  x: number,
  side: number,
  base: number,
  top: number,
  tone = pale,
  out = 0.018
) {
  const n = Math.max(2, Math.round((top - base) / 0.52)),
    h = (top - base) / n
  for (let i = 0; i < n; i++) {
    const w = i % 2 ? 0.3 : 0.56
    k.box(
      x + (side * w) / 2,
      base + h * (i + 0.5),
      out - 0.06,
      w,
      h - 0.014,
      0.12,
      i % 3 ? tone : 'portland:#d3c8b2'
    )
  }
}

/** Steep stone at the foot of a wall that stands in or beside the river. */
export function riverFoot(
  k: Kit,
  from: number,
  to: number,
  base: number,
  top: number,
  out: number,
  tint: string
) {
  sheet(k, [from, base, out], [to, base, out], [to, top - 0.16, out], [from, top - 0.16, out], tint)
  sheet(k, [from, top - 0.16, out], [to, top - 0.16, out], [to, top, 0], [from, top, 0], tint)
  for (const [x, turn] of [
    [from, -Math.PI / 2],
    [to, Math.PI / 2],
  ])
    k.at(x, 0, turn < 0 ? 0 : out, turn, () => {
      const l = 0,
        r = out
      sheet(k, [l, base, 0], [r, base, 0], [r, top - 0.16, 0], [l, top - 0.16, 0], tint)
      k.tri([l, top - 0.16, 0], [r, top - 0.16, 0], [turn < 0 ? l : r, top, 0], tint)
    })
}

/** A roof slope or flat from any four corners, tiled along its first edge. */
export function slope(k: Kit, a: Point, b: Point, c: Point, d: Point, tint: string) {
  const u = Math.hypot(b[0] - a[0], b[2] - a[2])
  const [x, z] = [(b[0] - a[0]) / u, (b[2] - a[2]) / u]
  const uv = (p: Point): Vec2 => {
    const s = (p[0] - a[0]) * x + (p[2] - a[2]) * z
    const [px, pz] = [a[0] + s * x, a[2] + s * z]
    return [s, Math.hypot(p[0] - px, p[1] - a[1], p[2] - pz)]
  }
  sheet(k, a, b, c, d, tint, [uv(a), uv(b), uv(c), uv(d)])
}
/** Lead rolls along a ridge. */
export const crest = (k: Kit, a: Point, b: Point) => k.rod(...a, ...b, 0.09, sheen, 6)

/** Boards or panels of a dark door set back in its opening. */
export function boarded(k: Kit, x: number, step: number, line: Vec2[], z: number, tint = 'enamel:#25262a') {
  // The leaf follows the head of the arch.
  const mid = line[(line.length - 1) >> 1][1]
  for (let i = 1; i < line.length; i++)
    k.tri(
      [x, (step + mid) / 2, z],
      [x + line[i][0], line[i][1], z],
      [x + line[i - 1][0], line[i - 1][1], z],
      tint
    )
  k.tri([x, (step + mid) / 2, z], [x + line[0][0], step, z], [x + line[line.length - 1][0], step, z], tint)
  const half = line[line.length - 1][0]
  const head = (u: number) => {
    for (let i = 2; i < line.length - 1; i++) {
      const [a, y] = line[i - 1],
        [b, v] = line[i]
      if (u >= a && u <= b && b > a) return y + ((v - y) * (u - a)) / (b - a)
    }
    return step
  }
  const n = Math.max(3, Math.round(half / 0.13))
  for (let i = 1; i < n; i++) {
    const u = -half + (2 * half * i) / n
    k.box(x + u, (step + head(u)) / 2, z + 0.012, 0.035, head(u) - step - 0.02, 0.02, '#3a3b3f')
  }
  k.ball(x + half - 0.16, step + 1.02, z + 0.05, 0.04, 0.04, 0.035, 'metal:#8c8166')
}
export { iron, lead }
