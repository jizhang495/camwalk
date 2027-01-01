import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { length, yawOf } from '../streetPlan'
import { triangles } from './stEdmundsChapelStone'

// Red brick with blue-black courses, stone bands and stone windows of the
// Cambridge Union. Everything is in wall space: X runs from the viewer's left,
// the face of the wall is at z = 0 and local +Z is outdoors.
export const red = 'brick:#c2bab1',
  soot = 'brick:#a08a7e',
  black = '#4d4d55',
  /** Weathered faces of the buttresses, in the same dark brick. */
  slope = 'brick:#5f6d7c',
  gault = 'stock:#d8cfb2',
  stone = 'portland:#d9ccb2',
  sooty = 'portland:#978b7a',
  worn = 'portland:#b5aa95',
  tile = 'slate:#bd8d74',
  newTile = 'slate:#cf8a6d',
  stoneTile = 'slate:#aba08a',
  white = '#ece8dc',
  glass = 'glass:#354153',
  iron = '#25282b',
  corbel = 'brick:#bca193'
export type Point = [number, number, number]
export const both = [-1, 1]
export const lift = ([x, z]: Vec2, y: number): Point => [x, y, z]

/** Flat face from four corners, anticlockwise for the viewer. */
export function quad(k: Kit, a: Point, b: Point, c: Point, d: Point, tint: string, uv?: Vec2[]) {
  k.tri(a, b, c, tint, uv && [uv[0], uv[1], uv[2]])
  k.tri(a, c, d, tint, uv && [uv[0], uv[2], uv[3]])
}
export const rect = (l: number, r: number, low: number, high: number): Vec2[] => [
  [l, low],
  [r, low],
  [r, high],
  [l, high],
]
export const flat = (k: Kit, l: number, r: number, low: number, high: number, z: number, tint: string) =>
  quad(k, [l, low, z], [r, low, z], [r, high, z], [l, high, z], tint)

export function face(k: Kit, ring: Vec2[], holes: Vec2[][], tint: string, z = 0) {
  for (const [a, b, c] of triangles(ring, holes)) k.tri([...a, z], [...b, z], [...c, z], tint)
}
/** Inner sides of an opening whose ring runs anticlockwise. */
export function reveal(k: Kit, ring: Vec2[], front: number, back: number, tint: string) {
  let run = 0
  ring.forEach((a, i) => {
    const b = ring[(i + 1) % ring.length],
      l = Math.hypot(b[0] - a[0], b[1] - a[1])
    if (l < 1e-6) return
    quad(k, [...a, front], [...b, front], [...b, back], [...a, back], tint, [
      [front, run],
      [front, run + l],
      [back, run + l],
      [back, run],
    ])
    run += l
  })
}

/** Two arcs that meet in a point, or a round head when the rise is half the width. */
export type Arch = { x: number; half: number; foot: number; spring: number; rise: number }
export function archLine({ x, half, foot, spring, rise }: Arch, grow = 0, n = 6): Vec2[] {
  const r = (half * half + rise * rise) / (2 * half),
    c = r - half,
    top = Math.acos(-c / (r + grow))
  const left = Array.from({ length: n + 1 }, (_, i): Vec2 => {
    const t = Math.PI + ((top - Math.PI) * i) / n
    return [c + (r + grow) * Math.cos(t), spring + (r + grow) * Math.sin(t)]
  })
  const line: Vec2[] = [
    ...left,
    ...left
      .slice(0, -1)
      .reverse()
      .map(([u, v]): Vec2 => [-u, v]),
  ]
  return [[-half - grow, foot] as Vec2, ...line, [half + grow, foot] as Vec2].map(([u, v]): Vec2 => [x + u, v])
}
export const hole = (line: Vec2[]): Vec2[] => line.slice().reverse()

/** Moulding between lines from left to right over an arch, each at its own depth. */
export function moulding(k: Kit, lines: Vec2[][], z: number[], tint: string | string[]) {
  for (let j = 1; j < lines.length; j++) {
    const p = lines[j - 1],
      q = lines[j]
    let run = 0
    for (let i = 1; i < p.length; i++) {
      const l = Math.hypot(p[i][0] - p[i - 1][0], p[i][1] - p[i - 1][1])
      if (l + Math.hypot(q[i][0] - q[i - 1][0], q[i][1] - q[i - 1][1]) > 1e-6)
        quad(
          k,
          [...p[i - 1], z[j - 1]],
          [...q[i - 1], z[j]],
          [...q[i], z[j]],
          [...p[i], z[j - 1]],
          typeof tint === 'string' ? tint : tint[j - 1],
          [
            [0, run],
            [0.2, run],
            [0.2, run + l],
            [0, run + l],
          ]
        )
      run += l
    }
  }
}
/** Wedges of brick and stone over an arch, with a dark course round the outside. */
export function voussoirs(
  k: Kit,
  arch: Arch,
  from: number,
  to: number,
  each: string[],
  keep: (x: number) => boolean = () => true
) {
  const n = each.length,
    line = (grow: number) => archLine(arch, grow, n).slice(1, -1),
    [inner, outer, rim] = [from, to, to + 0.075].map(line),
    z = 0.016,
    mix = (a: Vec2, b: Vec2, f: number): Point => [
      a[0] + (b[0] - a[0]) * f,
      a[1] + (b[1] - a[1]) * f,
      z + 0.006,
    ]
  for (let i = 1; i < inner.length; i++) {
    const [a, b, c, d] = [inner[i - 1], inner[i], outer[i], outer[i - 1]]
    if (!keep((c[0] + d[0]) / 2)) continue
    quad(k, [...d, z], [...a, z], [...b, z], [...c, z], black)
    quad(k, [...rim[i - 1], z], [...d, z], [...c, z], [...rim[i], z], black)
    const e = 0.12,
      tint = each[i <= n ? i - 1 : 2 * n - i]
    quad(k, mix(d, c, e), mix(a, b, e), mix(a, b, 1 - e), mix(d, c, 1 - e), tint)
  }
}

const extent = (ring: Vec2[], y: number): Vec2 | undefined => {
  let l = Infinity,
    r = -Infinity
  ring.forEach((a, i) => {
    const b = ring[(i + 1) % ring.length]
    if (a[1] > y === b[1] > y) return
    const x = a[0] + ((y - a[1]) * (b[0] - a[0])) / (b[1] - a[1])
    l = Math.min(l, x)
    r = Math.max(r, x)
  })
  return r > l ? [l, r] : undefined
}
export type Band = [low: number, high: number, tint: string]
/** Courses that lie flush in a wall. They follow a sloping gable and stop at each opening. */
export function bands(k: Kit, ring: Vec2[], holes: Vec2[][], list: Band[], z = 0.012) {
  for (const [low, high, tint] of list) {
    const a = extent(ring, low + 0.001),
      b = extent(ring, high - 0.001)
    if (!a || !b) continue
    const cuts = holes
      .flatMap((h) => {
        const spans = [0.02, 0.5, 0.98].flatMap((f) => extent(h, low + (high - low) * f) ?? [])
        return spans.length ? [[Math.min(...spans), Math.max(...spans)] as Vec2] : []
      })
      .sort((p, q) => p[0] - q[0])
    let [l, m] = [a[0], b[0]]
    for (const [p, q] of cuts) {
      if (p > Math.max(l, m) + 0.01) quad(k, [l, low, z], [p, low, z], [p, high, z], [m, high, z], tint)
      if (q > l) l = m = q
    }
    if (a[1] > l + 0.01) quad(k, [l, low, z], [a[1], low, z], [b[1], high, z], [m, high, z], tint)
  }
}
/** A stone band between two dark courses. */
export const lined = (low: number, high: number, tint = stone): Band[] => [
  [low - 0.075, low, black],
  [low, high, tint],
  [high, high + 0.075, black],
]

/** White sash in an opening, with the middle rail where the photographs show it. */
export function sash(
  k: Kit,
  x: number,
  low: number,
  w: number,
  h: number,
  z = -0.2,
  rail = 0.5,
  blind = 0,
  clear = false
) {
  const [l, r, high] = [x - w / 2, x + w / 2, low + h],
    e = 0.055
  flat(k, l, r, low, high, z - 0.03, clear ? 'plateGlass:#8da1a3' : glass)
  if (blind) flat(k, l + e, r - e, high - h * blind, high, z - 0.026, '#bcb7a8')
  for (const s of both) k.box(x + s * (w / 2 - e / 2), low + h / 2, z, e, h, 0.06, white)
  k.box(x, high - e / 2, z, w, e, 0.06, white)
  k.box(x, low + 0.045, z, w, 0.09, 0.07, white)
  k.box(x, low + h * rail, z + 0.01, w - e, 0.05, 0.06, white)
}

export type Lights = {
  x: number
  low: number
  high: number
  /** Width and number of the lights, and the stone between them. */
  w: number
  n?: number
  gap?: number
  /** Stone round the lights. */
  jamb?: number
  head?: number
  tint?: string
  /** Attached column in front of the mullion. */
  column?: boolean
  rail?: number
  /** Height of a stone or timber transom above the sill. */
  transom?: number
  blind?: number
  /** Use only where a room closes the view behind the sash. */
  clear?: boolean
}
const wide = (o: Lights) => o.w * (o.n ?? 2) + (o.gap ?? 0.28) * ((o.n ?? 2) - 1)
export const lightHole = (o: Lights): Vec2[] => {
  const j = o.jamb ?? 0.16
  return rect(o.x - wide(o) / 2 - j, o.x + wide(o) / 2 + j, o.low - 0.16, o.high + (o.head ?? 0.3))
}
/** Stone window of one to three upright lights with sashes. */
export function lights(k: Kit, o: Lights) {
  const n = o.n ?? 2,
    gap = o.gap ?? 0.28,
    tint = o.tint ?? stone,
    outer = lightHole(o),
    pitch = o.w + gap,
    centres = Array.from({ length: n }, (_, i) => o.x + (i - (n - 1) / 2) * pitch)
  // The lintel has small brackets in its corners.
  const rings = centres.map((c): Vec2[] => {
    const [l, r] = [c - o.w / 2, c + o.w / 2]
    return [
      [l, o.low],
      [r, o.low],
      [r, o.high - 0.2],
      [r - 0.07, o.high],
      [l + 0.07, o.high],
      [l, o.high - 0.2],
    ]
  })
  face(k, outer, rings, tint, 0.014)
  for (const ring of rings) reveal(k, ring, 0.014, -0.2, tint)
  for (const c of centres) {
    sash(k, c, o.low, o.w, o.high - o.low, -0.19, o.rail ?? 0.5, o.blind, o.clear)
    if (o.transom) k.box(c, o.low + o.transom, -0.13, o.w, 0.12, 0.14, white)
  }
  // Sloping sill.
  k.box(o.x, o.low - 0.09, 0.03, wide(o) + 0.3, 0.12, 0.2, stone, 0.35)
  if (o.column)
    for (let i = 1; i < n; i++)
      shaft(k, o.x + (i - n / 2) * pitch, 0.06, o.low - 0.02, o.high + 0.06, 0.075, tint)
}

/** Column with a base, a ring at half height and a leafy capital. */
export function shaft(
  k: Kit,
  x: number,
  z: number,
  low: number,
  high: number,
  r: number,
  tint = stone,
  ring = true
) {
  const h = high - low
  k.box(x, low + 0.12, z, r * 3, 0.24, r * 3, tint)
  k.cyl(x, low + 0.28, z, r * 1.05, r * 1.5, 0.09, tint, 8)
  k.cyl(x, low + h / 2, z, r, r, h - 0.3, tint, 8)
  if (ring) k.cyl(x, low + h * 0.52, z, r * 1.35, r * 1.35, 0.05, tint, 8)
  k.cyl(x, high - 0.17, z, r * 1.7, r, 0.16, tint, 8)
  k.box(x, high - 0.05, z, r * 3.6, 0.09, r * 3.4, tint)
}

/** Brick corbels under an eave, with the gutter above. */
export function cornice(k: Kit, l: number, r: number, y: number, gutter = true, z = 0) {
  const w = r - l,
    x = (l + r) / 2,
    n = Math.max(2, Math.round(w / 0.23))
  k.box(x, y - 0.06, z + 0.09, w, 0.12, 0.2, corbel)
  for (let i = 0; i < n; i++) k.box(l + (w * (i + 0.5)) / n, y - 0.2, z + 0.06, 0.115, 0.17, 0.13, corbel)
  k.box(x, y - 0.33, z + 0.02, w, 0.07, 0.05, corbel)
  if (gutter) k.box(x, y + 0.07, z + 0.23, w, 0.13, 0.14, iron)
}
export function downpipe(k: Kit, x: number, low: number, high: number, z = 0.1) {
  k.box(x, high - 0.12, z, 0.2, 0.24, 0.18, iron)
  k.cyl(x, (low + high) / 2, z, 0.05, 0.05, high - low, iron, 6)
  for (let y = low + 0.6; y < high - 0.5; y += 1.7) k.box(x, y, z - 0.03, 0.24, 0.05, 0.09, iron)
}

/** Splayed foot of the walls: brick, a stone slope and dark courses. */
export function plinth(k: Kit, l: number, r: number, base: number, z = 0) {
  const x = (l + r) / 2,
    w = r - l
  k.box(x, (base + 0.4) / 2, z + 0.05, w + 0.1, 0.4 - base, 0.1, soot)
  flat(k, l - 0.05, r + 0.05, 0.3, 0.375, z + 0.112, black)
  k.box(x, 0.46, z + 0.035, w + 0.1, 0.13, 0.11, stone, 0.4)
  flat(k, l, r, 0.56, 0.635, z + 0.014, black)
}

/** Sloping brick buttress in two stages, dark on its weathered faces. */
export function buttress(k: Kit, x: number, w: number, list: [low: number, out: number][], top: number) {
  // Each stage rises upright from `low`, then slopes back to the next one.
  list.forEach(([low, out], i) => {
    const [next, back] = list[i + 1] ?? [top, 0.02],
      knee = low + (next - low) * 0.45,
      [l, r] = [x - w / 2, x + w / 2]
    flat(k, l, r, low, knee, out, red)
    quad(k, [l, knee, out], [r, knee, out], [r, next, back], [l, next, back], slope)
    for (const s of both) {
      const u = x + (s * w) / 2,
        ring: Vec2[] = [
          [0, low],
          [out, low],
          [out, knee],
          [back, next],
          [0, next],
        ]
      const p = ring.map(([z, y]): Point => [u, y, z])
      for (let j = 2; j < p.length; j++) {
        const t: Point[] = s > 0 ? [p[0], p[j], p[j - 1]] : [p[0], p[j - 1], p[j]]
        k.tri(
          t[0],
          t[1],
          t[2],
          red,
          t.map(([, y, z]): Vec2 => [z, y])
        )
      }
    }
    // Stone courses where one stage stands on the other.
    if (i) k.box(x, low + 0.08, out / 2, w + 0.04, 0.16, out + 0.04, stone)
  })
}

/** Straight stone or trim between two points, with its own width across the line. */
export function beam(k: Kit, a: Point, b: Point, high: number, thick: number, tint: string) {
  const run = Math.hypot(b[0] - a[0], b[2] - a[2])
  k.at((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2, Math.atan2(a[2] - b[2], b[0] - a[0]), () =>
    k.box(0, 0, 0, Math.hypot(run, b[1] - a[1]), high, thick, tint, 0, 0, Math.atan2(b[1] - a[1], run))
  )
}
/** Stone coping up one side of a gable and down the other. */
export function coping(k: Kit, l: number, r: number, foot: number, apex: number, z = 0, tint = worn) {
  const m = (l + r) / 2
  beam(k, [l - 0.12, foot - 0.12, z], [m, apex + 0.05, z], 0.14, 0.42, tint)
  beam(k, [m, apex + 0.05, z], [r + 0.12, foot - 0.12, z], 0.14, 0.42, tint)
}
export function finial(k: Kit, x: number, y: number, z: number, h = 1.2, cross = false) {
  k.cyl(x, y + h * 0.2, z, 0.09, 0.2, h * 0.42, worn, 6)
  k.cyl(x, y + h * 0.6, z, 0.07, 0.09, h * 0.4, worn, 6)
  k.cyl(x, y + h * 0.48, z, 0.12, 0.12, 0.05, worn, 6)
  if (cross) {
    k.box(x, y + h * 0.92, z, 0.09, h * 0.36, 0.09, worn)
    k.box(x, y + h * 0.95, z, 0.32, 0.1, 0.09, worn)
  } else {
    k.cyl(x, y + h * 0.84, z, 0.17, 0.1, 0.12, worn, 8)
    k.cyl(x, y + h * 0.94, z, 0.1, 0.17, 0.1, worn, 8)
  }
}

/** Roof plane through its corners. The first two lie on the eaves. Always faces the sky. */
export function roof(k: Kit, corners: Point[], tint = tile) {
  const [a, b] = corners,
    l = Math.hypot(b[0] - a[0], b[2] - a[2]),
    ex: Vec2 = [(b[0] - a[0]) / l, (b[2] - a[2]) / l]
  const uv = corners.map(([x, y, z]): Vec2 => {
    const [p, q] = [x - a[0], z - a[2]]
    return [p * ex[0] + q * ex[1], Math.hypot(p * ex[1] - q * ex[0], y - a[1])]
  })
  for (let i = 2; i < corners.length; i++) {
    const [p, q, r] = [corners[0], corners[i - 1], corners[i]]
    const up = (q[2] - p[2]) * (r[0] - p[0]) - (q[0] - p[0]) * (r[2] - p[2])
    if (Math.abs(up) < 1e-6) continue
    if (up > 0) k.tri(p, q, r, tint, [uv[0], uv[i - 1], uv[i]])
    else k.tri(p, r, q, tint, [uv[0], uv[i], uv[i - 1]])
  }
}
/** Paint a wall between two map points, seen from outdoors. X starts at the left end. */
export function on(k: Kit, a: Vec2, b: Vec2, paint: (w: number) => void) {
  k.at(a[0], 0, a[1], yawOf(a, b), () => paint(length(a, b)))
}
/** Plain brick from the ground to the eaves with the usual bands. */
export function plain(k: Kit, a: Vec2, b: Vec2, base: number, top: number, list: Band[] = [], tint = red) {
  on(k, a, b, (w) => {
    const ring = rect(0, w, base, top)
    face(k, ring, [], tint)
    bands(k, ring, [], list)
  })
}

export type Canted = { l: number; r: number; a: number; b: number; out: number }
type Side = 'left' | 'front' | 'right'
/** Paint the three faces of a canted bay in turn. `grow` moves them outwards. */
export function canted(k: Kit, bay: Canted, paint: (w: number, side: Side) => void, grow = 0) {
  const p = cantedLine(bay, grow)
  ;(['left', 'front', 'right'] as const).forEach((side, i) => on(k, p[i], p[i + 1], (w) => paint(w, side)))
}
export function cantedLine({ l, r, a, b, out }: Canted, grow = 0): Vec2[] {
  const g = grow * 0.45
  return [
    [l - grow, 0],
    [a - g, out + grow],
    [b + g, out + grow],
    [r + grow, 0],
  ]
}
/** Sloping stones or tiles round a bay between two levels. */
export function skirt(k: Kit, low: Vec2[], y: number, high: Vec2[], top: number, tint: string) {
  for (let i = 1; i < low.length; i++) {
    const [a, b, c, d] = [lift(low[i - 1], y), lift(low[i], y), lift(high[i], top), lift(high[i - 1], top)]
    const w = Math.hypot(b[0] - a[0], b[2] - a[2]),
      h = Math.hypot(d[0] - a[0], d[1] - a[1], d[2] - a[2])
    quad(k, a, b, c, d, tint, [
      [0, 0],
      [w, 0],
      [w * 0.8, h],
      [w * 0.2, h],
    ])
  }
}
/** Level lid or soffit of a bay. */
export function lid(k: Kit, line: Vec2[], y: number, tint: string, down = false) {
  for (let i = 2; i < line.length; i++) {
    const [a, b, c] = [line[0], line[i - 1], line[i]].map((p) => lift(p, y))
    if (down) k.tri(a, c, b, tint)
    else k.tri(a, b, c, tint)
  }
}
/** Level moulding round a bay. */
export function belt(k: Kit, bay: Canted, y: number, h: number, out: number, tint: string) {
  canted(k, bay, (w) => k.box(w / 2, y + h / 2, out / 2 - 0.02, w + out * 0.7, h, out, tint))
}
/** Stone storey of a bay with a window in each face. */
export function stage(
  k: Kit,
  bay: Canted,
  [low, high]: Vec2,
  [sill, head]: Vec2,
  [front, side]: Vec2,
  tint: string,
  { n = 1, rail = 0.5, transom = 0, blind = 0, clear = false } = {}
) {
  canted(k, bay, (w, at) => {
    const o: Lights = {
      x: w / 2,
      low: sill,
      high: head,
      w: at === 'front' ? front : side,
      n: at === 'front' ? n : 1,
      gap: 0.24,
      jamb: 0.05,
      head: 0.12,
      tint,
      rail,
      transom,
      blind,
      clear,
    }
    face(k, rect(0, w, low, high), [lightHole(o)], tint)
    lights(k, o)
  })
}
/** Brick apron of a bay with stone brackets at its corners. */
export function apron(k: Kit, bay: Canted, low: number, high: number) {
  canted(k, bay, (w) => {
    flat(k, 0, w, low, high, 0, red)
    flat(k, 0, w, high - 0.09, high, 0.012, black)
    k.box(w / 2, low + 0.05, 0.03, w + 0.04, 0.1, 0.1, stone)
    for (const x of [0.12, w - 0.12]) {
      k.box(x, high - 0.16, 0.12, 0.11, 0.14, 0.26, stone)
      k.box(x, high - 0.32, 0.05, 0.1, 0.2, 0.14, stone)
    }
  })
}
