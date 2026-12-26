import { ShapeUtils, Vector2 } from 'three'
import type { Feature, Vec2 } from '../../geo'
import { foundationLevel } from '../foundations'
import type { Kit } from '../kit'
import { length, yawOf } from '../streetPlan'
import { walkHeight } from '../walkHeight'
import { coat } from './homeFinish'
import type { Port } from './honeyMewsPlan'
import { both, slope, type Hole, type P2, type V3, type Wall } from './laneStage'

// Brick, roofs, windows and boxed oriels of Honey Hill Mews and its garages. Each building
// is drawn from one mapped wall: x runs left to right along it as seen from outside, z
// points out of it and y is metres above one level shared by the linked blocks.
const facing = coat('brick:#b4956c')
export const buff = facing.tint,
  soldier = coat('brick:#a6875f').tint,
  roofTile = coat('concrete:#55483f').tint,
  crest = coat('concrete:#4b3f38').tint,
  dark = '#34383d',
  board = '#4b5057',
  under = '#2f3236',
  slab = 'portland:#b3aea2',
  pale = '#d9d8d0'

export type Mews = {
  k: Kit
  foot: number
  local: (p: Vec2) => P2
  /** Ground beside a place in the frame. */
  ground: (x: number, z: number) => number
  wall: (o: Omit<Wall, 'tint'> & { tint?: string }, paint?: (w: number, grade: (x: number) => number) => void) => void
}
export function mews(k: Kit, site: Feature, edge: number, sea: number, paint: (s: Mews) => void) {
  const a = site.points[edge],
    b = site.points[(edge + 1) % site.points.length]
  const yaw = yawOf(a, b),
    c = Math.cos(yaw),
    s = Math.sin(yaw),
    street = k.scope === 'district'
  const datum = street ? sea - foundationLevel(site) : 0
  const ground = (x: number, z: number) => (street ? walkHeight(a[0] + x * c + z * s, a[1] - x * s + z * c) - sea : 0)
  const foot = street ? Math.min(...site.points.map(([x, z]) => walkHeight(x, z) - sea)) - 0.45 : -0.12
  k.at(a[0], datum, a[1], yaw, () =>
    paint({
      k,
      foot,
      ground,
      local: ([x, z]) => {
        const u = x - a[0],
          v = z - a[1]
        return [u * c - v * s, u * s + v * c]
      },
      wall: ({ a, b, top, tint = buff, from = foot, holes = [], lining = tint }, paint) => {
        const w = length(a, b),
          turn = yawOf(a, b)
        k.at(a[0], 0, a[1], turn, () => {
          const line: P2[] = typeof top === 'number' ? [[0, top], [w, top]] : top
          const gain = tint === buff ? facing.gain : 1
          brickwork(k, [[0, from], [w, from], ...line.slice().reverse()], tint, holes, gain)
          for (const o of holes) if (o.deep !== 0) returns(k, o, o.deep ?? 0.11, lining, gain)
          paint?.(w, (x) => ground(a[0] + x * Math.cos(turn) + 0.2 * Math.sin(turn), a[1] - x * Math.sin(turn) + 0.2 * Math.cos(turn)))
        })
      },
    })
  )
}

/** Upright sheet with real openings. The pale brick is lighter than the scan and needs its gain. */
function brickwork(k: Kit, outline: P2[], tint: string, holes: Hole[], gain: number) {
  const ring = (points: P2[]) => points.map(([x, y]) => new Vector2(x, y))
  const contour = ring(outline)
  if (ShapeUtils.isClockWise(contour)) contour.reverse()
  const cuts = holes.map(({ x, y, w, h }) => ring([[x - w / 2, y], [x - w / 2, y + h], [x + w / 2, y + h], [x + w / 2, y]]))
  const all = [...contour, ...cuts.flat()]
  for (const f of ShapeUtils.triangulateShape(contour, cuts)) {
    const [a, b, c] = f.map((i): P2 => [all[i].x, all[i].y])
    k.tri([...a, 0], [...b, 0], [...c, 0], tint, [a, b, c], [gain, gain, gain])
  }
}
/** Sides, sill and head of an opening, with the courses running through. */
function returns(k: Kit, { x, y, w, h }: Hole, deep: number, tint: string, gain: number) {
  const [l, r, t] = [x - w / 2, x + w / 2, y + h],
    light = [0.94 * gain, 0.94 * gain, 0.94 * gain] as [number, number, number]
  const quad = (c: V3[], uv: P2[]) => {
    k.tri(c[0], c[1], c[2], tint, [uv[0], uv[1], uv[2]], light)
    k.tri(c[0], c[2], c[3], tint, [uv[0], uv[2], uv[3]], light)
  }
  quad([[l, y, -deep], [l, y, 0], [l, t, 0], [l, t, -deep]], [[0, y], [deep, y], [deep, t], [0, t]])
  quad([[r, y, 0], [r, y, -deep], [r, t, -deep], [r, t, 0]], [[0, y], [deep, y], [deep, t], [0, t]])
  quad([[l, y, 0], [l, y, -deep], [r, y, -deep], [r, y, 0]], [[0, l], [deep, l], [deep, r], [0, r]])
  quad([[l, t, -deep], [l, t, 0], [r, t, 0], [r, t, -deep]], [[0, l], [deep, l], [deep, r], [0, r]])
}

// Roofs. A range is a convex outline whose walls carry eaves or gables. Where ranges meet,
// the higher slope shows, so valleys and hips need no figures of their own.
type Plane = [a: number, b: number, c: number]
export type Side = 'gable' | 'open' | [eaves: number, pitch: number]
export type Range = { ring: P2[]; planes: Plane[]; sides: Side[] }
const at = ([a, b, c]: Plane, x: number, z: number) => a * x + b * z + c
const normal = (p: P2, q: P2): P2 => {
  const d = length(p, q)
  return [-(q[1] - p[1]) / d, (q[0] - p[0]) / d]
}
/** Walls in the order of the outline, one side each. */
export function range(walls: P2[], sides: Side[], over = 0.34, verge = 0.13): Range {
  const lines = walls.map((p, i): [P2, number] => {
    const n = normal(p, walls[(i + 1) % walls.length]),
      side = sides[i]
    return [n, n[0] * p[0] + n[1] * p[1] + (side === 'gable' ? verge : side === 'open' ? 0 : over)]
  })
  const ring = lines.map(([n, c], i): P2 => {
    const [m, d] = lines[(i + lines.length - 1) % lines.length],
      det = m[0] * n[1] - m[1] * n[0]
    return [(d * n[1] - c * m[1]) / det, (m[0] * c - n[0] * d) / det]
  })
  const planes = sides.flatMap((side, i): Plane[] => {
    if (typeof side === 'string') return []
    const [eaves, pitch] = side,
      p = walls[i],
      n = normal(p, walls[(i + 1) % walls.length])
    return [[-pitch * n[0], -pitch * n[1], eaves + pitch * (n[0] * p[0] + n[1] * p[1])]]
  })
  return { ring, planes, sides }
}
const holds = ({ ring }: Range, x: number, z: number, slack = 0.02) =>
  ring.every((p, i) => {
    const n = normal(p, ring[(i + 1) % ring.length])
    return n[0] * (x - p[0]) + n[1] * (z - p[1]) < slack
  })
export function roofLevel(ranges: Range[], x: number, z: number) {
  let top = -Infinity
  for (const r of ranges) if (holds(r, x, z)) top = Math.max(top, Math.min(...r.planes.map((p) => at(p, x, z))))
  return top
}
/** Top of a wall below these roofs, from left to right. */
export function crestOf(ranges: Range[], a: P2, b: P2, fallback = 0): P2[] {
  const w = length(a, b),
    n = Math.ceil(w / 0.12)
  const all = Array.from({ length: n + 1 }, (_, i): P2 => {
    const t = i / n,
      y = roofLevel(ranges, a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t)
    return [w * t, Number.isFinite(y) ? y - 0.03 : fallback]
  })
  return thin(all)
}
function thin(line: P2[]): P2[] {
  const [a, b] = [line[0], line[line.length - 1]]
  let far = 0,
    off = 0.015
  line.forEach(([x, y], i) => {
    const d = Math.abs(y - (a[1] + ((b[1] - a[1]) * (x - a[0])) / (b[0] - a[0] || 1)))
    if (i && i < line.length - 1 && d > off) [far, off] = [i, d]
  })
  return far ? [...thin(line.slice(0, far + 1)).slice(0, -1), ...thin(line.slice(far))] : [a, b]
}

/** The part of a convex outline where a plane is at least zero. */
function clip(ring: P2[], h: Plane): P2[] {
  return ring.flatMap((p, i) => {
    const q = ring[(i + 1) % ring.length],
      [s, t] = [at(h, ...p), at(h, ...q)]
    const cut: P2[] = s * t < 0 ? [[p[0] + ((q[0] - p[0]) * s) / (s - t), p[1] + ((q[1] - p[1]) * s) / (s - t)]] : []
    return s >= 0 ? [p, ...cut] : cut
  })
}
const size = (ring: P2[]) => Math.abs(ring.reduce((s, p, i) => s + p[0] * ring[(i + 1) % ring.length][1] - ring[(i + 1) % ring.length][0] * p[1], 0)) / 2
const less = (p: Plane, q: Plane, by = 0): Plane => [p[0] - q[0], p[1] - q[1], p[2] - q[2] - by]

/** `lay` covers one slope, for tiles that need a scale of their own. */
export function roofs(k: Kit, ranges: Range[], tint = roofTile, iron = dark, lay = slope) {
  ranges.forEach((r, i) => {
    r.planes.forEach((plane, j) => {
      let shown = [r.planes.reduce((ring, other, m) => (m === j ? ring : clip(ring, less(other, plane))), r.ring)]
      ranges.forEach((over, m) => {
        if (m === i) return
        // Half planes that hold the ground where the other range stands higher
        const higher = [
          ...over.ring.map((p, e): Plane => {
            const n = normal(p, over.ring[(e + 1) % over.ring.length])
            return [-n[0], -n[1], n[0] * p[0] + n[1] * p[1]]
          }),
          ...over.planes.map((p) => less(p, plane, m < i ? -1e-5 : 1e-5)),
        ]
        shown = shown.flatMap((piece) => {
          const out: P2[][] = []
          let rest = piece
          for (const h of higher) {
            if (rest.length < 3) break
            out.push(clip(rest, [-h[0], -h[1], -h[2]]))
            rest = clip(rest, h)
          }
          return out
        })
      })
      for (const ring of shown)
        if (ring.length > 2 && size(ring) > 1e-3)
          lay(
            k,
            ring.map(([x, z]): V3 => [x, at(plane, x, z), z]),
            tint,
            under
          )
    })
    // Gutters along the eaves and boards along the gables, as far as this range shows
    r.ring.forEach((p, e) => {
      const side = r.sides[e]
      if (side === 'open') return
      const q = r.ring[(e + 1) % r.ring.length],
        n = normal(p, q),
        w = length(p, q),
        count = Math.ceil(w / 0.1)
      const place = (s: number, out = 0): P2 => [p[0] + ((q[0] - p[0]) * s) / w + n[0] * out, p[1] + ((q[1] - p[1]) * s) / w + n[1] * out]
      const level = (s: number) => {
        const [x, z] = place(s, -0.03)
        return Math.min(...r.planes.map((o) => at(o, x, z)))
      }
      let from = -1
      for (let c = 0; c <= count; c++) {
        const s = (w * c) / count,
          [x, z] = place(s, -0.03)
        // Two ranges can share one slope. The first of them carries its edges.
        const free = c < count && !ranges.some((o, m) => m !== i && holds(o, x, z, 0) && Math.min(...o.planes.map((t) => at(t, x, z))) > level(s) + (m < i ? -0.01 : 0.01))
        if (free && from < 0) from = s
        if (!free && from >= 0) {
          trim(from, s)
          from = -1
        }
      }
      function trim(a: number, b: number) {
        if (b - a < 0.15) return
        const stops = thin(Array.from({ length: 41 }, (_, t): P2 => [a + ((b - a) * t) / 40, level(a + ((b - a) * t) / 40)]))
        stops.slice(1).forEach(([s, y], t) => {
          const [s0, y0] = stops[t],
            [u, v] = [place(s0), place(s)]
          if (side === 'gable') {
            const face = (d: number, y: number): V3[] => [
              [place(s0, d)[0], y0 + y, place(s0, d)[1]],
              [place(s, d)[0], stops[t + 1][1] + y, place(s, d)[1]],
            ]
            const [lo, hi, li] = [face(0.02, -0.2), face(0.02, 0.03), face(-0.14, -0.2)]
            const top = face(-0.1, 0.03)
            for (const [m, o] of [
              [lo, hi],
              [li, lo],
              [hi, top],
            ]) {
              k.tri(m[0], m[1], o[1], iron)
              k.tri(m[0], o[1], o[0], iron)
            }
          } else {
            const mid = place((s0 + s) / 2, 0.012)
            k.at(mid[0], (y0 + y) / 2, mid[1], yawOf(u, v), () => {
              k.box(0, -0.085, 0, s - s0, 0.17, 0.024, iron)
              k.rod((s0 - s) / 2, -0.03, 0.06, (s - s0) / 2, -0.03, 0.06, 0.055, iron, 6)
            })
          }
        })
      }
    })
  })
}
/** Ridge and hip tiles between two places on the roof. */
export function ridges(k: Kit, ranges: Range[], lines: [P2, P2][], tint = crest) {
  for (const [a, b] of lines) k.rod(a[0], roofLevel(ranges, ...a) - 0.02, a[1], b[0], roofLevel(ranges, ...b) - 0.02, b[1], 0.09, tint, 6)
}

/** Dark casement of one or more lights. `rail` is a transom at that share of the height. */
export function pane(k: Kit, { x, y, w, h }: Hole, { lights = 2, rail = 0, net = 0, z = -0.055, sill = true }: { lights?: number; rail?: number; net?: number; z?: number; sill?: boolean } = {}) {
  const edge = 0.055,
    iw = w - 2 * edge
  k.box(x, y + h / 2, z - 0.03, w, h, 0.012, 'glass:#59666f')
  for (const s of both) {
    k.box(x + s * (w / 2 - edge / 2), y + h / 2, z, edge, h, 0.07, dark)
    k.box(x, y + h / 2 + s * (h / 2 - edge / 2), z, iw, edge, 0.07, dark)
  }
  for (let i = 1; i < lights; i++) k.box(x + iw * (i / lights - 0.5), y + h / 2, z + 0.002, 0.075, h - 2 * edge, 0.07, dark)
  if (rail) k.box(x, y + h * rail, z + 0.004, iw, 0.07, 0.066, dark)
  if (net === 1) for (const s of both) k.box(x + s * iw * 0.36, y + h / 2, z - 0.021, iw * 0.24, h - 0.1, 0.004, '#aeaba0')
  if (net === 2) k.box(x, y + h / 2, z - 0.021, iw - 0.02, h - 0.1, 0.004, '#9fa5a6')
  if (net === 3) k.box(x - iw * 0.27, y + h / 2, z - 0.021, iw * 0.42, h - 0.1, 0.004, '#b5b0a2')
  if (sill) k.box(x, y - 0.018, z + 0.075, w + 0.05, 0.036, 0.15, dark)
}
/** Upright bricks over an opening or along a floor. */
export function course(k: Kit, x0: number, x1: number, y: number, h = 0.215, z = 0.004) {
  const c: V3[] = [
      [x0, y, z],
      [x1, y, z],
      [x1, y + h, z],
      [x0, y + h, z],
    ],
    uv = c.map(([x, y]): P2 => [y, x])
  const g = 1.25
  k.tri(c[0], c[1], c[2], soldier, [uv[0], uv[1], uv[2]], [g, g, g])
  k.tri(c[0], c[2], c[3], soldier, [uv[0], uv[2], uv[3]], [g, g, g])
}
/**
 * Boxed oriel in front of the wall. `glass` lists the lights from the bottom up, by foot and
 * head. Boards fill the box between, below and above them.
 */
export function oriel(k: Kit, x: number, w: number, from: number, to: number, glass: P2[], { lights = 2, out = 0.3, cap = false, net = 1 } = {}) {
  const post = 0.085
  for (const s of both) k.box(x + s * (w / 2 - post / 2), (from + to) / 2, out / 2, post, to - from, out, dark)
  let low = from
  for (const [y, top] of [...glass, [to, to] as P2]) {
    if (y > low + 0.01) {
      const h = y - low,
        n = Math.max(1, Math.round(h / 0.17))
      for (let i = 0; i < n; i++) k.box(x, low + ((i + 0.5) * h) / n, out / 2 - 0.012, w - 2 * post, h / n - 0.012, out, board)
      k.box(x, low + h / 2, out / 2 - 0.026, w - 2 * post, h, out, dark)
      // Drip mould along the foot and the head of the boards
      for (const e of [low, y]) if (e > from + 0.01 && e < to - 0.01) k.box(x, e, out / 2 + 0.02, w + 0.05, 0.05, out + 0.04, dark)
    }
    if (top > y) {
      const h = top - y
      pane(k, { x, y, w: w - 2 * post + 0.03, h }, { lights, rail: h > 1.7 ? 0.4 : 0, net, z: out - 0.05, sill: false })
    }
    low = top
  }
  k.box(x, from + 0.02, out / 2, w, 0.04, out + 0.01, dark)
  if (cap) {
    k.box(x, to + 0.03, out / 2 + 0.03, w + 0.1, 0.06, out + 0.1, dark)
    k.box(x, to + 0.1, out / 2, w, 0.12, out, 'metal:#565b60', 0.35)
  }
}
export function rainpipe(k: Kit, x: number, top: number, foot: number, out = 0.38) {
  if (out) k.rod(x, top, out, x, top - 0.34, 0.08, 0.034, dark, 6)
  k.rod(x, out ? top - 0.34 : top, 0.08, x, foot, 0.08, 0.036, dark, 7)
  for (let y = foot + 0.6; y < top - 0.6; y += 1.8) k.box(x, y, 0.04, 0.11, 0.05, 0.08, dark)
}
/** Round bulkhead lamp beside a door. */
export function lamp(k: Kit, x: number, y: number) {
  k.cyl(x, y, 0.05, 0.13, 0.15, 0.1, '#8e9090', 14, Math.PI / 2)
  k.ball(x, y, 0.1, 0.12, 0.12, 0.06, '#efead8')
}
/** Hole of an open car port, level with the ground of the mews. */
export const portHole = ({ from, to, ceiling }: Port, level: number, foot: number) => ({ x: (from + to) / 2, y: foot, w: to - from, h: level + ceiling - foot, deep: 0 })
/** Walls, ceiling and floor of a car port behind a wall, in the frame of that wall. */
export function portRoom(k: Kit, { from, to, deep, ceiling }: Port, foot: number, floor: (x: number, z: number) => number) {
  const top = floor((from + to) / 2, 0.2) + ceiling,
    mid = (from + to) / 2,
    face = (a: P2, b: P2) =>
      k.at(a[0], 0, a[1], yawOf(a, b), () => brickwork(k, [[0, foot], [length(a, b), foot], [length(a, b), top], [0, top]], buff, [], 1.05))
  face([from, 0], [from, -deep])
  face([from, -deep], [to, -deep])
  face([to, -deep], [to, 0])
  k.box(mid, top + 0.03, -deep / 2 - 0.02, to - from, 0.06, deep - 0.04, '#a9a79f')
  course(k, from - 0.1, to + 0.1, top)
  k.box(mid, top - 0.05, -deep / 2, 0.12, 0.05, 1.2, '#e8e6dc')
  const [a, b, c, d] = [
    [from, 0.22],
    [to, 0.22],
    [to, -deep],
    [from, -deep],
  ].map(([x, z]): V3 => [x, floor(x, z) + 0.012, z])
  k.tri(a, b, c, 'plaster:#a8a398')
  k.tri(a, c, d, 'plaster:#a8a398')
}
export { both, slope }
export type { Hole, P2, V3 }
